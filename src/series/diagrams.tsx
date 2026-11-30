// Diagrams for the evidence cards (evidence.tsx): timeline, compare, flow and table.
// Each item appears on its own frame. All motion comes from the current frame (see ./kit.ts).
import type {CSSProperties, ReactElement, ReactNode} from 'react';
import {Img, interpolate, useCurrentFrame} from 'remotion';
import {K, KF, clamp, itemFrames, kitImage, useAppear} from './kit';
import type {Words} from './shots';
import type {Diagram} from './types';

/** Box size of every diagram (1400 x 520 inside the panel). */
const W = 1400;
const H = 520;
/** Height of the timeline line, measured from the top of the box. */
const LINE_Y = 200;
/** Width of the label column in a table. */
const LABEL_W = 400;

type Common = {slug: string; words?: Words; duration: number};
type TimelineItem = Extract<Diagram, {type: 'timeline'}>['items'][number];
type CompareRow = Extract<Diagram, {type: 'compare'}>['rows'][number];
type FlowStep = Extract<Diagram, {type: 'flow'}>['steps'][number];
type TableRow = Extract<Diagram, {type: 'table'}>['rows'][number];

/** KF.title is always upper case, so every title style sets it. */
function title(size: number): CSSProperties {
  return {fontFamily: KF.title, fontSize: size, textTransform: 'uppercase', lineHeight: 1.15};
}

function body(size: number, weight: number): CSSProperties {
  return {fontFamily: KF.body, fontSize: size, fontWeight: weight, lineHeight: 1.3};
}

/** One item: fades in and rises at its start frame. */
function Appear({at, style, children}: {at: number; style?: CSSProperties; children: ReactNode}): ReactElement {
  const p = useAppear(at, 10);
  return <div style={{opacity: p, transform: `translateY(${(1 - p) * 20}px)`, ...style}}>{children}</div>;
}

/** A 16:9 image, cover-fitted, rounded. `dim` fades it for a "no" item. */
function Pic({
  slug,
  image,
  width,
  dim = false,
  children,
}: {
  slug: string;
  image: string;
  width: number;
  dim?: boolean;
  children?: ReactNode;
}): ReactElement {
  return (
    <div style={{position: 'relative', width, aspectRatio: '16 / 9', borderRadius: 8, overflow: 'hidden', flexShrink: 0}}>
      <Img
        src={kitImage(slug, image)}
        style={{display: 'block', width: '100%', height: '100%', objectFit: 'cover', opacity: dim ? 0.35 : 1}}
      />
      {children}
    </div>
  );
}

/** A red diagonal line across an image (drawn over the dimmed picture). */
function Slash(): ReactElement {
  return (
    <svg viewBox="0 0 100 56" preserveAspectRatio="none" style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%'}}>
      <line x1="0" y1="56" x2="100" y2="0" stroke={K.red} strokeWidth={3} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** The gold progress line. Its head moves to each dot as that item appears. */
function Track({ts, xs}: {ts: number[]; xs: number[]}): ReactElement {
  const frame = useCurrentFrame();
  const head = interpolate(frame, ts, xs, clamp);
  return <div style={{position: 'absolute', left: 0, top: LINE_Y - 2, width: head, height: 4, background: K.gold}} />;
}

function Timeline({items, slug, words, duration}: Common & {items: TimelineItem[]}): ReactElement {
  const colW = W / Math.max(1, items.length);
  const starts = itemFrames(items, words, duration);
  // Frames must strictly increase for interpolate: the head starts at frame 0 and reaches each dot in turn.
  const ts: number[] = [0];
  const xs: number[] = [0];
  let last = 0;
  items.forEach((_, i) => {
    last = Math.max(starts[i] ?? 0, last + 1);
    ts.push(last);
    xs.push((i + 0.5) * colW);
  });
  const lastIndex = items.length - 1;
  return (
    <div style={{position: 'relative', width: W, height: H}}>
      <div style={{position: 'absolute', left: 0, top: LINE_Y - 2, width: W, height: 4, background: K.line}} />
      <Track ts={ts} xs={xs} />
      {items.map((item, i) => {
        const hot = i === lastIndex;
        return (
          <Appear key={i} at={starts[i] ?? 0} style={{position: 'absolute', left: i * colW, top: 0, width: colW, height: H}}>
            <div
              style={{
                position: 'absolute',
                left: 8,
                top: 0,
                width: colW - 16,
                height: 180,
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                paddingBottom: 16,
              }}
            >
              <div style={{...title(40), color: hot ? K.gold : K.ink, textAlign: 'center'}}>{item.when}</div>
            </div>
            <div
              style={{
                position: 'absolute',
                left: colW / 2 - 11,
                top: LINE_Y - 11,
                width: 22,
                height: 22,
                borderRadius: '50%',
                boxSizing: 'border-box',
                background: hot ? K.gold : K.dim,
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 8,
                top: 240,
                width: colW - 16,
                height: 280,
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 14,
              }}
            >
              {item.image && <Pic slug={slug} image={item.image} width={Math.min(colW - 24, 260)} />}
              <div
                style={{
                  ...body(30, 500),
                  color: K.dim,
                  textAlign: 'center',
                  display: '-webkit-box',
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {item.text}
              </div>
            </div>
          </Appear>
        );
      })}
    </div>
  );
}

function Pill({tag, text}: {tag: 'yes' | 'no'; text?: string}): ReactElement {
  const yes = tag === 'yes';
  return (
    <div
      style={{
        ...title(24),
        padding: '2px 14px',
        borderRadius: 999,
        whiteSpace: 'nowrap',
        flexShrink: 0,
        boxSizing: 'border-box',
        border: `2px solid ${yes ? K.gold : K.red}`,
        background: yes ? 'transparent' : K.red,
        color: yes ? K.gold : K.ink,
      }}
    >
      {yes ? `✓ ${text ?? 'YES'}` : `✕ ${text ?? 'NO'}`}
    </div>
  );
}

function Compare({rows, slug, words, duration}: Common & {rows: CompareRow[]}): ReactElement {
  const flat = rows.flatMap((row) => row.items);
  const starts = itemFrames(flat, words, duration);
  // Index of each row's first item in the flat list, so each item keeps its own start frame.
  const bases = rows.map((_, r) => rows.slice(0, r).reduce((n, row) => n + row.items.length, 0));
  // Rows share the box height, so the picture gets smaller as rows are added.
  const imgW = rows.length <= 1 ? 300 : rows.length === 2 ? 170 : 110;
  return (
    <div style={{width: W, height: H, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 14}}>
      {rows.map((row, r) => (
        <div
          key={r}
          style={{
            flex: '1 1 0',
            minHeight: 0,
            boxSizing: 'border-box',
            background: K.panel2,
            borderRadius: 14,
            borderTop: `4px solid ${K.gold}`,
            padding: '12px 22px 10px',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          <div style={{...title(26), color: K.gold, letterSpacing: 3, marginBottom: 8}}>{row.label}</div>
          <div style={{display: 'flex', flex: '1 1 0', minHeight: 0, gap: 16}}>
            {row.items.map((item, j) => {
              const no = item.tag === 'no';
              return (
                <Appear
                  key={j}
                  at={starts[(bases[r] ?? 0) + j] ?? 0}
                  style={{flex: '1 1 0', minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6}}
                >
                  {item.image && (
                    <Pic slug={slug} image={item.image} width={imgW} dim={no}>
                      {no && <Slash />}
                    </Pic>
                  )}
                  <div style={{...title(24), color: K.ink, textAlign: 'center', lineHeight: 1.2}}>{item.text}</div>
                  {item.tag && <Pill tag={item.tag} text={item.tagText} />}
                </Appear>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function Flow({steps, slug, words, duration}: Common & {steps: FlowStep[]}): ReactElement {
  const starts = itemFrames(steps, words, duration);
  const ARROW = 60;
  const n = Math.max(1, steps.length);
  // Boxes and arrows share the width, so the row always fits the box.
  const boxW = (W - (n - 1) * ARROW) / n;
  return (
    <div style={{width: W, height: H, display: 'flex', alignItems: 'center'}}>
      {steps.map((step, i) => {
        const last = i === steps.length - 1;
        return (
          <Appear key={i} at={starts[i] ?? 0} style={{display: 'flex', alignItems: 'center', flexShrink: 0}}>
            {i > 0 && <div style={{width: ARROW, textAlign: 'center', fontSize: 48, lineHeight: 1, color: K.gold, fontFamily: KF.body}}>→</div>}
            <div
              style={{
                width: boxW,
                boxSizing: 'border-box',
                background: K.panel2,
                borderRadius: 14,
                border: `2px solid ${last ? K.gold : K.line}`,
                padding: 22,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 10,
              }}
            >
              {step.image && <Pic slug={slug} image={step.image} width={Math.min(boxW - 48, 300)} />}
              <div style={{...title(30), color: K.ink, textAlign: 'center'}}>{step.text}</div>
              {step.sub && <div style={{...body(26, 500), color: K.dim, textAlign: 'center'}}>{step.sub}</div>}
            </div>
          </Appear>
        );
      })}
    </div>
  );
}

function Cell({value}: {value: string}): ReactElement {
  const v = value.trim().toLowerCase();
  if (v === 'yes') return <span style={{color: K.green, fontSize: 44, lineHeight: 1, fontFamily: KF.body}}>✓</span>;
  if (v === 'no') return <span style={{color: K.red, fontSize: 44, lineHeight: 1, fontFamily: KF.body}}>✕</span>;
  return <span style={{...body(28, 800), color: K.ink, textAlign: 'center'}}>{value}</span>;
}

function Table({columns, rows, slug, words, duration}: Common & {columns: string[]; rows: TableRow[]}): ReactElement {
  const starts = itemFrames(rows, words, duration);
  const colW = (W - LABEL_W) / Math.max(1, columns.length);
  return (
    <div style={{width: W, height: H, display: 'flex', flexDirection: 'column'}}>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          height: 52,
          boxSizing: 'border-box',
          paddingBottom: 6,
          borderBottom: `2px solid ${K.line}`,
        }}
      >
        <div style={{width: LABEL_W, flexShrink: 0}} />
        {columns.map((name, c) => (
          <div key={c} style={{width: colW, flexShrink: 0, ...title(24), color: K.gold, textAlign: 'center'}}>
            {name}
          </div>
        ))}
      </div>
      {rows.map((row, r) => (
        <Appear
          key={r}
          at={starts[r] ?? 0}
          style={{flex: '1 1 0', minHeight: 0, display: 'flex', alignItems: 'center', borderTop: r > 0 ? `1px solid ${K.line}` : 'none'}}
        >
          <div style={{width: LABEL_W, flexShrink: 0, boxSizing: 'border-box', paddingRight: 16, ...title(28), color: K.ink, textAlign: 'left'}}>
            {row.label}
          </div>
          {columns.map((_, c) => (
            <div key={c} style={{width: colW, flexShrink: 0, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
              <Cell value={row.cells[c] ?? ''} />
            </div>
          ))}
        </Appear>
      ))}
    </div>
  );
}

/** One diagram in its box. `words` gives the item start frames; `duration` is the shot length in frames. */
export function DiagramView({
  diagram,
  slug,
  words,
  duration,
}: {
  diagram: Diagram;
  slug: string;
  words?: Words;
  duration: number;
}): ReactElement {
  const common = {slug, words, duration};
  switch (diagram.type) {
    case 'timeline':
      return <Timeline {...common} items={diagram.items} />;
    case 'compare':
      return <Compare {...common} rows={diagram.rows} />;
    case 'flow':
      return <Flow {...common} steps={diagram.steps} />;
    case 'table':
      return <Table {...common} columns={diagram.columns} rows={diagram.rows} />;
  }
}
