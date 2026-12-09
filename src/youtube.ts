// YouTube uploads for finished Shorts (YouTube Data API v3, OAuth "Desktop app" client).
//
// Setup: secrets/youtube-client.json is the downloaded OAuth client (git-ignored). The first
// `npm run short -- youtube-login` opens a browser, the owner signs in and picks the Movie Idiots
// channel, and the refresh token is saved to secrets/youtube-token.json. Keep the Cloud project's
// consent screen "In production": in "Testing", Google expires refresh tokens after 7 days.
//
// Scheduling: a video uploaded as `private` with `status.publishAt` goes public at that time.
// Quota (Oct 2026): uploads use their own bucket of 100 calls a day; other calls share 10,000 units.
import http from 'node:http';
import path from 'node:path';
import {createReadStream, existsSync, statSync} from 'node:fs';
import {open, readFile, writeFile} from 'node:fs/promises';
import {spawn} from 'node:child_process';
import {OAuth2Client, type Credentials} from 'google-auth-library';
import {youtube, type youtube_v3} from '@googleapis/youtube';
import {ROOT} from './paths';

const SECRETS = path.join(ROOT, 'secrets');
const CLIENT_FILE = path.join(SECRETS, 'youtube-client.json');
const TOKEN_FILE = path.join(SECRETS, 'youtube-token.json');
// upload: videos.insert. readonly: confirm which channel the token belongs to before uploading.
// force-ssl lets the scripts edit existing videos (reschedule, metadata); upload and readonly cover the rest.
const SCOPES = ['https://www.googleapis.com/auth/youtube.upload', 'https://www.googleapis.com/auth/youtube.readonly', 'https://www.googleapis.com/auth/youtube.force-ssl'];

type ClientFile = {installed?: {client_id: string; client_secret: string}; web?: {client_id: string; client_secret: string}};

async function oauthClient(redirectUri?: string) {
  if (!existsSync(CLIENT_FILE)) throw new Error(`Missing ${CLIENT_FILE}. Download the OAuth client (type "Desktop app") from Google Cloud and save it there.`);
  const file = JSON.parse(await readFile(CLIENT_FILE, 'utf8')) as ClientFile;
  const c = file.installed ?? file.web;
  if (!c) throw new Error(`${CLIENT_FILE} is not an OAuth client file`);
  return new OAuth2Client({clientId: c.client_id, clientSecret: c.client_secret, redirectUri});
}

const saveToken = (token: Credentials) => writeFile(TOKEN_FILE, JSON.stringify(token, null, 2), {mode: 0o600});

/** Browser sign-in through a loopback redirect; saves the refresh token. */
export async function login() {
  const server = http.createServer();
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = (server.address() as {port: number}).port;
  const client = await oauthClient(`http://localhost:${port}`);
  const url = client.generateAuthUrl({access_type: 'offline', prompt: 'consent', scope: SCOPES});
  console.log(`Sign in and choose the Movie Idiots channel:\n${url}\n`);
  if (process.platform === 'win32') spawn('cmd', ['/c', 'start', '', url.replace(/&/g, '^&')], {detached: true, stdio: 'ignore'}).unref();
  const code = await new Promise<string>((resolve, reject) => {
    server.on('request', (req, res) => {
      const params = new URL(req.url ?? '/', `http://localhost:${port}`).searchParams;
      const error = params.get('error');
      res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
      res.end(error ? `<p>Sign-in failed: ${error}. You can close this tab.</p>` : '<p>Signed in. You can close this tab and go back to the terminal.</p>');
      if (error) reject(new Error(`Google sign-in failed: ${error}`));
      else if (params.get('code')) resolve(params.get('code')!);
    });
  });
  server.close();
  const {tokens} = await client.getToken(code);
  if (!tokens.refresh_token) throw new Error('Google returned no refresh token; run youtube-login again.');
  await saveToken(tokens);
  const api = youtube({version: 'v3', auth: client});
  client.setCredentials(tokens);
  return channelOf(api);
}

async function authClient() {
  if (!existsSync(TOKEN_FILE)) throw new Error('Not signed in. Run: npm run short -- youtube-login');
  const client = await oauthClient();
  const stored = JSON.parse(await readFile(TOKEN_FILE, 'utf8')) as Credentials;
  client.setCredentials(stored);
  // Access tokens refresh automatically; keep the refresh token when Google omits it from a refresh.
  client.on('tokens', (t) => void saveToken({...stored, ...t, refresh_token: t.refresh_token ?? stored.refresh_token}));
  return client;
}

async function api() {
  return youtube({version: 'v3', auth: await authClient()});
}

async function channelOf(yt: youtube_v3.Youtube) {
  const res = await yt.channels.list({part: ['snippet'], mine: true});
  const ch = res.data.items?.[0];
  if (!ch) throw new Error('This Google account has no YouTube channel');
  return {id: ch.id!, title: ch.snippet?.title ?? '?'};
}

export async function channel() {
  return channelOf(await api());
}

/** The channel's latest uploads with privacy, schedule and public counts (newest first). */
export async function recentUploads(count = 50) {
  const yt = await api();
  const ch = await yt.channels.list({part: ['contentDetails'], mine: true});
  const playlistId = ch.data.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
  if (!playlistId) throw new Error('This channel has no uploads playlist');
  const list = await yt.playlistItems.list({part: ['contentDetails'], playlistId, maxResults: Math.min(count, 50)});
  const ids = (list.data.items ?? []).map((i) => i.contentDetails!.videoId!);
  if (!ids.length) return [];
  const res = await yt.videos.list({part: ['snippet', 'status', 'statistics'], id: ids});
  return (res.data.items ?? []).map((v) => ({
    id: v.id!,
    title: v.snippet?.title ?? '',
    publishedAt: v.snippet?.publishedAt ?? '',
    privacy: v.status?.privacyStatus ?? '',
    publishAt: v.status?.publishAt ?? undefined,
    uploadStatus: v.status?.uploadStatus ?? '',
    rejection: v.status?.rejectionReason ?? undefined,
    views: Number(v.statistics?.viewCount ?? 0),
    likes: Number(v.statistics?.likeCount ?? 0),
    comments: Number(v.statistics?.commentCount ?? 0),
  }));
}

export type Upload = {
  file: string;
  title: string;
  description: string;
  tags: string[];
  /** Go public at this time (scheduled). Without it the video uploads as private. */
  publishAt?: Date;
  categoryId?: string;
  language?: string;
  /** Translated title/description per language code, shown to viewers whose YouTube language matches. */
  localizations?: Record<string, {title: string; description: string}>;
};

/** One response header, whether gaxios returns a fetch Headers object or a plain record. */
function header(h: unknown, name: string): string {
  if (h && typeof (h as Headers).get === 'function') return (h as Headers).get(name) ?? '';
  return ((h ?? {}) as Record<string, string>)[name] ?? '';
}

/**
 * Resumable upload (videos.insert, uploadType=resumable): 16 MB chunks; after a dropped connection it asks
 * YouTube how many bytes arrived and continues from there, instead of restarting a single huge request.
 */
export async function upload(u: Upload) {
  const client = await authClient();
  const size = statSync(u.file).size;
  const part = ['snippet', 'status', ...(u.localizations ? ['localizations'] : [])];
  const body = {
    ...(u.localizations ? {localizations: u.localizations} : {}),
    snippet: {title: u.title, description: u.description, tags: u.tags, categoryId: u.categoryId ?? '1', defaultLanguage: u.language ?? 'hi', defaultAudioLanguage: u.language ?? 'hi'},
    status: {
      privacyStatus: 'private',
      ...(u.publishAt ? {publishAt: u.publishAt.toISOString()} : {}),
      selfDeclaredMadeForKids: false,
      containsSyntheticMedia: false,
    },
  };
  const init = await client.request({
    url: 'https://www.googleapis.com/upload/youtube/v3/videos',
    method: 'POST',
    params: {uploadType: 'resumable', part: part.join(','), notifySubscribers: true},
    headers: {'Content-Type': 'application/json; charset=UTF-8', 'X-Upload-Content-Length': String(size), 'X-Upload-Content-Type': 'video/mp4'},
    data: body,
  });
  const session = header(init.headers, 'location');
  if (!session) throw new Error('YouTube did not return an upload session URL');

  const CHUNK = 64 * 256 * 1024; // 16 MB, a multiple of 256 KB as YouTube requires
  const fh = await open(u.file, 'r');
  const ok = (s: number) => s === 308 || (s >= 200 && s < 300);
  const nextOffset = (h: unknown) => {
    const m = /bytes=0-(\d+)/.exec(header(h, 'range'));
    return m ? Number(m[1]) + 1 : 0;
  };
  let offset = 0;
  let failures = 0;
  try {
    for (;;) {
      try {
        if (offset >= size) {
          // Every byte arrived but the final response was lost: ask for the result.
          const r = await client.request<youtube_v3.Schema$Video>({url: session, method: 'PUT', headers: {'Content-Range': `bytes */${size}`}, validateStatus: ok});
          if (r.status !== 308) { process.stdout.write('\n'); return {id: r.data.id!, status: r.data.status}; }
          offset = nextOffset(r.headers);
          continue;
        }
        const end = Math.min(offset + CHUNK, size);
        const buf = Buffer.alloc(end - offset);
        await fh.read(buf, 0, buf.length, offset);
        const r = await client.request<youtube_v3.Schema$Video>({
          url: session,
          method: 'PUT',
          headers: {'Content-Range': `bytes ${offset}-${end - 1}/${size}`, 'Content-Type': 'video/mp4'},
          data: buf,
          validateStatus: ok,
        });
        if (r.status !== 308) { process.stdout.write('\n'); return {id: r.data.id!, status: r.data.status}; }
        offset = nextOffset(r.headers);
        failures = 0;
        process.stdout.write(`\r  uploading ${Math.round((offset / size) * 100)}%`);
      } catch (err) {
        if (++failures > 30) throw err;
        const wait = Math.min(60, 2 ** Math.min(failures, 6));
        process.stdout.write(`\n  chunk failed (${(err as Error).message.slice(0, 80)}); retry ${failures} in ${wait} s\n`);
        await new Promise((r) => setTimeout(r, wait * 1000));
        try {
          const q = await client.request({url: session, method: 'PUT', headers: {'Content-Range': `bytes */${size}`}, validateStatus: ok});
          if (q.status !== 308) { process.stdout.write('\n'); return {id: (q.data as youtube_v3.Schema$Video).id!, status: (q.data as youtube_v3.Schema$Video).status}; }
          offset = nextOffset(q.headers);
        } catch { /* keep the old offset; the next PUT will tell */ }
      }
    }
  } finally {
    await fh.close();
  }
}

/** Move a scheduled (private) video to a new go-public time. The status part is replaced, so every field is sent. */
export async function reschedule(videoId: string, publishAt: Date) {
  const yt = await api();
  const res = await yt.videos.update({
    part: ['status'],
    requestBody: {id: videoId, status: {privacyStatus: 'private', publishAt: publishAt.toISOString(), selfDeclaredMadeForKids: false, containsSyntheticMedia: false}},
  });
  return res.data.status;
}

/** Change only the privacy of an uploaded video (for example, hide a copy whose processing stalled). */
export async function setPrivacy(videoId: string, privacyStatus: 'private' | 'unlisted' | 'public') {
  const yt = await api();
  const cur = await yt.videos.list({part: ['status'], id: [videoId]});
  const status = cur.data.items?.[0]?.status;
  if (!status) throw new Error(`No video ${videoId} on this channel`);
  // publishAt must be null, not undefined: JSON drops undefined and YouTube then keeps the old schedule.
  const res = await yt.videos.update({part: ['status'], requestBody: {id: videoId, status: {...status, privacyStatus, publishAt: null}}});
  return res.data.status;
}

/** Delete an uploaded video for good. Refuses unless it is private and unscheduled, so a live or queued video is safe. */
export async function deleteVideo(videoId: string) {
  const yt = await api();
  const cur = await yt.videos.list({part: ['status', 'snippet'], id: [videoId]});
  const v = cur.data.items?.[0];
  if (!v) throw new Error(`No video ${videoId} on this channel`);
  if (v.status?.privacyStatus !== 'private' || v.status?.publishAt) throw new Error(`${videoId} is ${v.status?.privacyStatus}${v.status?.publishAt ? `, scheduled ${v.status.publishAt}` : ''}; make it private and unscheduled first`);
  await yt.videos.delete({id: videoId});
  return v.snippet?.title ?? videoId;
}

/**
 * Add or replace one translated title/description on an uploaded video. The snippet is sent back unchanged
 * (videos.update replaces the whole part); localizations need snippet.defaultLanguage, so it must already be set.
 */
export async function localize(videoId: string, lang: string, text: {title: string; description: string}) {
  const yt = await api();
  const v = (await yt.videos.list({part: ['snippet', 'localizations'], id: [videoId]})).data.items?.[0];
  if (!v?.snippet) throw new Error(`Video ${videoId} not found on this channel`);
  const s = v.snippet;
  if (!s.defaultLanguage) throw new Error(`Video ${videoId} has no default language; set it in Studio first`);
  if (s.defaultLanguage === lang) throw new Error(`Video ${videoId} default language is already ${lang}`);
  await yt.videos.update({
    part: ['snippet', 'localizations'],
    requestBody: {
      id: videoId,
      snippet: {title: s.title, description: s.description, tags: s.tags, categoryId: s.categoryId, defaultLanguage: s.defaultLanguage, defaultAudioLanguage: s.defaultAudioLanguage},
      localizations: {...(v.localizations ?? {}), [lang]: text},
    },
  });
  return {title: s.title, defaultLanguage: s.defaultLanguage};
}

/** Custom thumbnail (JPEG/PNG, 2 MB max). Needs a phone-verified channel. */
export async function setThumbnail(videoId: string, file: string) {
  const yt = await api();
  await yt.thumbnails.set({videoId, media: {body: createReadStream(file)}});
}

/** YouTube Analytics API v2 reports.query for this channel (read-only; needs the API enabled in the Cloud project). */
export async function analyticsReport(params: Record<string, string>) {
  const client = await authClient();
  const url = new URL('https://youtubeanalytics.googleapis.com/v2/reports');
  for (const [k, v] of Object.entries({ids: 'channel==MINE', ...params})) url.searchParams.set(k, v);
  const res = await client.request<{columnHeaders: {name: string}[]; rows?: (string | number)[][]}>({url: url.toString()});
  const cols = res.data.columnHeaders.map((c) => c.name);
  return (res.data.rows ?? []).map((r) => Object.fromEntries(r.map((v, i) => [cols[i], v])));
}

/** Public counts and duration for any number of this channel's videos (Data API, 1 unit per 50). */
export async function videoStats(ids: string[]) {
  const yt = await api();
  const out: {id: string; title: string; publishedAt: string; duration: string; views: number; likes: number; comments: number}[] = [];
  for (let i = 0; i < ids.length; i += 50) {
    const res = await yt.videos.list({part: ['snippet', 'statistics', 'contentDetails'], id: ids.slice(i, i + 50)});
    for (const v of res.data.items ?? []) out.push({id: v.id!, title: v.snippet?.title ?? '', publishedAt: v.snippet?.publishedAt ?? '', duration: v.contentDetails?.duration ?? '', views: Number(v.statistics?.viewCount ?? 0), likes: Number(v.statistics?.likeCount ?? 0), comments: Number(v.statistics?.commentCount ?? 0)});
  }
  return out;
}
