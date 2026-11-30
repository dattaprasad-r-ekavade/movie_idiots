// SAMPLE, not an episode: two minutes of the Winter Soldier revisit re-cut in the evidence look
// (src/series/evidence.tsx): footage fills the frame, cards come in over it. Never package or upload it.
// It reuses the Winter Soldier narration (beats 4 to 13), clips and images; `scripts/series.ts sample` is not
// needed: public/series/cards-sample/timing.json is copied from that episode's timing (see docs/road-to-doomsday.md).
// Card text is copied exactly from the source named on the card. Three excerpts were checked against the
// original article (/Film twice, The Washington Post); the others are copied from Wikipedia, because the
// original pages could not be fetched, and say "Wikipedia" on the card.
import type {Episode} from '../types';
import {episode as tws} from './captain-america-winter-soldier';

/** First Winter Soldier beat of the sample ("A spy movie in disguise"). */
export const SAMPLE_FROM = 4;
const say = (i: number) => {
  const beat = tws.beats[SAMPLE_FROM + i];
  if (!('say' in beat)) throw new Error(`Winter Soldier beat ${SAMPLE_FROM + i} is not narration`);
  return beat.say;
};

const WIKI = {site: 'Wikipedia', headline: 'Captain America: The Winter Soldier'} as const;

export const episode: Episode = {
  slug: 'cards-sample',
  film: tws.film,
  year: tws.year,
  title: 'Sample: evidence cards (not for upload)',
  source: tws.source,
  next: tws.next,
  assets: tws.slug,
  clips: tws.clips,
  sources: [
    {url: 'https://www.slashfilm.com/interview-stephen-mcfeely-christopher-markus-captain-america-winter-soldier/', note: '/Film, 6 Mar 2014, on-set interview: McFeely, "right around the time the first Cap was coming out we started noodling on in hopes that there would be a second one".'},
    {url: 'https://www.slashfilm.com/captain-america-the-winter-soldier-set-visit/', note: '/Film, Mar 2014, set visit: "it took them 6 months to convince themselves they could".'},
    {url: 'https://www.washingtonpost.com/blogs/style-blog/wp/2014/04/04/captain-america-2-directors-talk-filming-in-d-c-casting-robert-redford-and-the-movies-very-timely-politics/', note: 'The Washington Post, Emily Yahr, 4 Apr 2014: the Russos "caught the attention of a Marvel executive" with the Community paintball episode.'},
    {url: 'https://en.wikipedia.org/wiki/Captain_America:_The_Winter_Soldier', note: 'Markus on the 1940s man and conspiracy; the three 1970s thrillers; Hawkeye and the Red Skull; two months on the pitch; Redford as "an acting legend playing a villainous role"; the actresses considered; Mackie joined July 2012.'},
  ],
  beats: [
    // 0. The writers.
    {say: say(0), shots: [
      {footage: 'dawn'},
      {evidence: {kind: 'source', site: '/Film', date: 'Mar 2014', headline: 'On Set Interview: Stephen McFeely & Christopher Markus', text: 'We started in the middle of 2011, so right around the time the first Cap was coming out we started noodling on in hopes that there would be a second one and we did a lot of just throwing stuff at the wall and seeing what stuck', mark: {text: 'started noodling on in hopes that there would be a second one', at: 'hoping'}, image: 'portrait-markus-mcfeely'}, at: 'started'},
      {footage: 'mask', at: 'They'},
      {evidence: {kind: 'source', site: '/Film', date: 'Mar 2014', headline: '40 Things I Learned on the Winter Soldier Set', text: 'They always wanted to use the Winter Soldier story arc for the second film, but it took them 6 months to convince themselves they could.', mark: {text: 'it took them 6 months to convince themselves they could', at: 'six'}}, at: 'but'},
    ]},
    // 1. The 1970s recipe.
    {say: say(1), shots: [
      {footage: 'pierceOffice'},
      {evidence: {kind: 'claim', title: 'A 2014 superhero film built on 1970s thrillers', diagram: {type: 'timeline', items: [{when: '1974', text: 'The Parallax View'}, {when: '1975', text: 'Three Days of the Condor', at: 'Three'}, {when: '1976', text: 'Marathon Man'}, {when: '2014', text: 'The Winter Soldier'}]}}, at: 'Nineteen'},
      {evidence: {kind: 'quote', text: "If you put that 1940s man into present day geo-politics everything is going to seem like a conspiracy.", who: 'Christopher Markus', role: 'Co-writer', source: 'Quoted on Wikipedia', image: 'portrait-markus-mcfeely', mark: {text: 'everything is going to seem like a conspiracy', at: 'everything'}}, at: 'As'},
    ]},
    // 2. Feige's idea.
    {say: say(2), shots: [
      {footage: 'targets'},
      {evidence: {kind: 'person', image: 'portrait-kevin-feige', name: 'Kevin Feige', role: 'President, Marvel Studios', note: 'His idea for the third act: bring down S.H.I.E.L.D.'}, at: 'Kevin'},
      {footage: 'fall', at: 'Bring'},
    ]},
    // 3. What was cut.
    {say: say(3), shots: [
      {footage: 'mall'},
      {evidence: {kind: 'claim', title: 'Two characters did not make the cut', diagram: {type: 'table', columns: ['In the film', 'Why'], rows: [{label: 'Hawkeye', cells: ['no', 'Not enough to do'], at: 'Hawkeye'}, {label: 'Black Widow', cells: ['yes', "Took Hawkeye's part"], at: 'Black'}, {label: 'Red Skull', cells: ['no', 'Too fantastical'], at: 'Red'}]}}, at: 'Hawkeye'},
    ]},
    // 4. The directors.
    {say: say(4), shots: [
      {footage: 'bay'},
      {evidence: {kind: 'person', image: 'portrait-russo-brothers', name: 'Anthony & Joe Russo', role: 'Directors', note: 'Best known then for the TV comedy Community'}, at: 'Anthony'},
      {footage: 'elevatorFight', at: 'Marvel'},
      {evidence: {kind: 'source', site: 'The Washington Post', by: 'Emily Yahr', date: 'Apr 2014', headline: '‘Captain America 2’ directors talk filming in D.C., casting Robert Redford', text: 'The sibling directing duo (producers/directors for cult favorite TV comedies such as “Arrested Development” and “Happy Endings”) caught the attention of a Marvel executive with “Community’s” famous paintball episode.', mark: {text: 'caught the attention of a Marvel executive with “Community’s” famous paintball episode', at: 'paintball'}}, at: 'because'},
    ]},
    // 5. The pitch.
    {say: say(5), shots: [
      {footage: 'highway'},
      {evidence: {kind: 'claim', title: 'Two months of work for one pitch', diagram: {type: 'flow', steps: [{text: 'Storyboards', at: 'storyboards'}, {text: 'Rewrites', at: 'rewrites'}, {text: 'An animatic', sub: 'A rough cartoon of the film', at: 'animatic'}, {text: 'The job', sub: 'Signed June 2012', at: 'They'}]}}, at: 'two'},
    ]},
    // 6. One line, footage only.
    {say: say(6), shots: [{footage: 'pierceOffice'}]},
    // 7. Redford.
    {say: say(7), shots: [
      {evidence: {kind: 'person', image: 'portrait-robert-redford', name: 'Robert Redford', role: 'Alexander Pierce', note: 'The star of Three Days of the Condor (1975)'}, over: 'pierceOffice'},
      {evidence: {kind: 'source', ...WIKI, text: 'Redford was cast in part as an homage to his roles in 1970s thrillers such as Three Days of the Condor, and for what the directors described as "an acting legend playing a villainous role"', mark: {text: 'an acting legend playing a villainous role', at: 'acting'}}, at: 'directors'},
      {footage: 'pierceOffice', at: 'Redford'},
    ]},
    // 8. Falcon and Bucky.
    {say: say(8), shots: [
      {evidence: {kind: 'person', image: 'portrait-anthony-mackie', name: 'Anthony Mackie', role: 'Sam Wilson / Falcon', note: 'Joined the cast in July 2012'}, over: 'falconLands'},
      {footage: 'mask', at: 'And'},
      {evidence: {kind: 'person', image: 'portrait-sebastian-stan', name: 'Sebastian Stan', role: 'Bucky Barnes', note: 'The best friend everyone thought was dead'}, at: 'Bucky'},
    ]},
    // 9. The love interest.
    {say: say(9), shots: [
      {footage: 'smithsonian'},
      {evidence: {kind: 'source', ...WIKI, text: "By October, Emilia Clarke, Jessica Brown Findlay, Teresa Palmer, Imogen Poots, Alison Brie, and Mary Elizabeth Winstead were being considered for Rogers' love interest in the film", mark: {text: "were being considered for Rogers' love interest in the film", at: 'love'}, image: 'portrait-chris-evans'}, at: 'Marvel'},
      {footage: 'peggy', at: 'Instead'},
    ]},
  ],
};
