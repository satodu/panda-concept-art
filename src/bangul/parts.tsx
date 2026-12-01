import React from 'react';
import {interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {progress} from '../shared/motion';
import {F, T, Theme, gloss, mix} from './theme';

const pill = 999;
const at = (x: number, y: number, w: number, h: number): React.CSSProperties => ({position: 'absolute', left: x, top: y, width: w, height: h});
const center: React.CSSProperties = {display: 'flex', alignItems: 'center', justifyContent: 'center'};

/** Squash and stretch after a click at frame `since`. */
export const useJelly = (since: number): string => {
  const f = useCurrentFrame() - since;
  const k = [0, 3, 7, 11, 16];
  const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  return `${interpolate(f, k, [1, 0.86, 1.14, 0.96, 1], clamp)} ${interpolate(f, k, [1, 1.12, 0.9, 1.04, 1], clamp)}`;
};

/** A ring and little bubbles leaving a point, starting at frame `start`. */
export const Burst: React.FC<{theme: Theme; x: number; y: number; start: number; count?: number; reach?: number; size?: number}> = ({theme, x, y, start, count = 6, reach = 62, size = 20}) => {
  const f = useCurrentFrame() - start;
  if (f < 0 || f > 26) return null;
  const p = progress(f, 0, 24);
  return (
    <>
      {Array.from({length: count}, (_, i) => {
        const a = (i / count) * Math.PI * 2 + random(`a${start}-${i}`) * 0.5;
        const d = reach * (0.7 + random(`d${start}-${i}`) * 0.7) * p;
        const s = size * (0.45 + random(`s${start}-${i}`)) * (0.3 + p);
        return <div key={i} style={{...at(x + Math.cos(a) * d - s / 2, y + Math.sin(a) * d - s / 2 - p * p * 30, s, s), borderRadius: '50%', background: gloss(theme.primary), opacity: interpolate(f, [14, 26], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}} />;
      })}
    </>
  );
};

/** The quiet answer to an ordinary click: one thin ring. */
export const Ring: React.FC<{theme: Theme; x: number; y: number; start: number}> = ({theme, x, y, start}) => {
  const f = useCurrentFrame() - start;
  if (f < 0 || f > 14) return null;
  const p = progress(f, 0, 14);
  return <div style={{...at(x - 32, y - 32, 64, 64), borderRadius: pill, border: `3px solid ${theme.primary}`, scale: String(0.4 + p * 1.2), opacity: 0.8 * (1 - p)}} />;
};

/** A card that is blown up like a bubble. */
export const Card: React.FC<{theme: Theme; x: number; y: number; label: string; inAt: number; outAt: number; children: React.ReactNode}> = ({theme, x, y, label, inAt, outAt, children}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame: frame - inAt, fps, config: {damping: 11, stiffness: 120, mass: 0.8}});
  const leave = progress(frame, outAt, outAt + 14);
  if (frame < inAt) return null;
  const bob = Math.sin(frame / 22 + x / 300 + y / 200) * 5;
  return (
    <div
      style={{
        ...at(x, y + bob, 520, 330),
        background: theme.card,
        borderRadius: interpolate(enter, [0, 1], [200, 62], {extrapolateRight: 'clamp'}),
        scale: String(Math.max(0, enter * (1 - leave))),
        boxShadow: [
          `inset 18px 16px 44px -30px ${T.color.candyPink}`,
          `inset -22px -20px 52px -30px ${theme.primary}`,
          `inset -12px 18px 46px -32px ${T.color.candySoda}`,
          theme.dark ? '0 34px 60px -36px rgba(3,12,8,.8)' : `0 34px 60px -40px ${mix(T.color.black, 55)}`,
        ].join(', '),
      }}
    >
      <div style={{position: 'absolute', left: 48, top: 34, fontSize: 19, fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase', color: theme.inkSoft}}>{label}</div>
      {children}
    </div>
  );
};

export const Button: React.FC<{theme: Theme; x: number; y: number; w: number; h?: number; on?: boolean; click?: number; size?: number; children: React.ReactNode}> = ({theme, x, y, w, h = 76, on, click = -99, size = 26, children}) => {
  const jelly = useJelly(click);
  return (
    <div style={{...at(x, y, w, h), ...center, borderRadius: pill, scale: jelly, fontWeight: 700, fontSize: size, color: on ? T.color.onPrimary : theme.ink, background: on ? gloss(theme.primary) : 'transparent', border: on ? 'none' : `3px solid ${theme.line}`, boxShadow: on ? `0 14px 28px -14px ${theme.primary}` : 'none'}}>
      {children}
    </div>
  );
};

export const Mark: React.FC<{theme: Theme; x: number; y: number; on: number | boolean; radio?: boolean; label: string}> = ({theme, x, y, on, radio, label}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const click = typeof on === 'number' ? on : -99;
  const checked = typeof on === 'number' ? frame >= on : on;
  const grow = typeof on === 'number' ? spring({frame: frame - on, fps, config: {damping: 9}}) : 1;
  const jelly = useJelly(click);
  return (
    <>
      <div style={{...at(x, y, 70, 68), ...center, borderRadius: pill, scale: jelly, background: checked ? gloss(theme.primary) : 'transparent', border: checked ? 'none' : `3px solid ${theme.line}`, boxShadow: checked ? `0 12px 26px -12px ${theme.primary}` : 'none'}}>
        {checked &&
          (radio ? (
            <div style={{width: 22, height: 22, borderRadius: pill, background: T.color.onPrimary, scale: String(grow)}} />
          ) : (
            <svg width={34} height={34} viewBox="0 0 24 24" fill="none" stroke={T.color.onPrimary} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" style={{scale: String(grow)}}>
              <path d="M5 13l4 4L19 7" />
            </svg>
          ))}
      </div>
      <div style={{...at(x + 86, y + 18, 130, 40), fontSize: 25, color: theme.ink}}>{label}</div>
    </>
  );
};

export const Toggle: React.FC<{theme: Theme; x: number; y: number; flip: number}> = ({theme, x, y, flip}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: frame - flip, fps, config: {damping: 11}});
  const on = frame >= flip;
  const jelly = useJelly(flip);
  return (
    <div style={{...at(x, y, 120, 66), borderRadius: pill, scale: jelly, background: on ? gloss(theme.primary) : 'transparent', boxShadow: on ? `0 12px 26px -12px ${theme.primary}` : `inset 0 0 0 3px ${theme.line}`}}>
      <div style={{...at(9 + p * 54, 9, 48, 48), borderRadius: pill, background: on ? T.color.onPrimary : theme.ink}} />
    </div>
  );
};

export const Slider: React.FC<{theme: Theme; x: number; y: number; w: number; value: number; thumb?: number; track?: number; bubble?: number}> = ({theme, x, y, w, value, thumb = 46, track = 22, bubble = 0}) => {
  const frame = useCurrentFrame();
  const stop = thumb / 2 + (w - thumb) * value;
  return (
    <div style={at(x, y, w, thumb)}>
      <div style={{...at(0, (thumb - track) / 2, w, track), borderRadius: pill, background: mix(theme.ink, 10)}} />
      <div style={{...at(0, (thumb - track) / 2, stop, track), borderRadius: pill, backgroundColor: theme.primary, backgroundImage: `radial-gradient(circle at 25% 62%, ${T.color.white} 0 11%, transparent 15%), radial-gradient(circle at 70% 34%, ${T.color.white} 0 7%, transparent 11%)`, backgroundSize: `${track * 1.7}px 100%, ${track * 1.1}px 100%`, backgroundPosition: `${frame * 1.3}px 0, ${frame * 0.8}px 0`}} />
      <div style={{...at(stop - thumb / 2, 0, thumb, thumb), borderRadius: pill, background: gloss(theme.primary), boxShadow: `0 0 0 7px ${mix(theme.primary, 24)}, 0 8px 16px -6px rgba(3,12,8,.53)`}} />
      {bubble > 0 && (
        <div style={{...at(stop - 33, -76, 66, 62), ...center, borderRadius: pill, background: gloss(theme.primary), color: T.color.onPrimary, fontWeight: 700, fontSize: 22, scale: String(bubble), transformOrigin: 'bottom'}}>
          {Math.round(value * 100)}
        </div>
      )}
    </div>
  );
};

const flavors = [
  ['yuja', T.color.candyYuja],
  ['lime', '#C6FF1F'],
  ['peach', T.color.candyPink],
  ['soda', T.color.candySoda],
] as const;

const Dot: React.FC<{color: string; x: number; y: number}> = ({color, x, y}) => (
  <div style={{...at(x, y, 42, 41), borderRadius: pill, background: `radial-gradient(ellipse 26% 18% at 32% 26%, ${T.color.white} 55%, transparent 78%), radial-gradient(circle, ${mix(color, 45)} 20%, ${color} 80%)`}} />
);

/** Opens at `open`, hovers option 2, picks it at `pick`. */
export const Select: React.FC<{theme: Theme; x: number; y: number; open: number; pick: number}> = ({theme, x, y, open, pick}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const picked = frame >= pick ? 2 : 0;
  const menu = spring({frame: frame - open, fps, config: {damping: 12, stiffness: 140}}) * (1 - progress(frame, pick + 8, pick + 18));
  const hover = frame >= pick - 14 ? 2 : frame >= pick - 24 ? 1 : -1;
  const jelly = useJelly(open);
  return (
    <>
      <div style={{...at(x, y, 400, 76), borderRadius: pill, border: `3px solid ${theme.line}`, scale: jelly, boxShadow: menu > 0.1 ? `0 0 0 9px ${mix(theme.primary, 32)}` : 'none'}}>
        <Dot color={flavors[picked][1]} x={16} y={15} />
        <div style={{...at(76, 20, 220, 40), fontSize: 27, fontWeight: 700, color: theme.ink}}>{flavors[picked][0]}</div>
        <svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke={theme.ink} strokeWidth={2.6} strokeLinecap="round" style={{position: 'absolute', right: 28, top: 22, rotate: `${Math.min(1, menu) * 180}deg`}}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
      {menu > 0.01 && (
        <div style={{...at(x, y + 90, 400, 276), borderRadius: 42, background: theme.card, scale: `${0.5 + menu * 0.5} ${0.2 + menu * 0.8}`, transformOrigin: 'top center', opacity: Math.min(1, menu * 1.4), boxShadow: `inset 14px 12px 34px -24px ${T.color.candyPink}, inset -16px -14px 40px -24px ${theme.primary}, 0 34px 60px -26px rgba(3,12,8,.73)`}}>
          {flavors.map(([name, color], i) => {
            const rise = spring({frame: frame - open - 3 - i * 2, fps, config: {damping: 12}});
            const selected = i === picked && frame >= pick;
            return (
              <div key={name} style={{...at(12, 12 + i * 64 + (1 - rise) * 20, 376, 60), borderRadius: pill, background: selected ? gloss(theme.primary) : i === hover ? mix(color, 28) : 'transparent'}}>
                <Dot color={color} x={10} y={9} />
                <div style={{...at(66, 15, 220, 36), fontSize: 23, fontWeight: 700, color: selected ? T.color.onPrimary : theme.ink}}>{name}</div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
};

/** The bubble that plays the pointer: it travels between [frame, x, y] stops. */
export const Cursor: React.FC<{theme: Theme; path: [number, number, number][]}> = ({theme, path}) => {
  const frame = useCurrentFrame();
  const frames = path.map((p) => p[0]);
  if (frame < frames[0] || frame > frames[frames.length - 1]) return null;
  const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  const x = interpolate(frame, frames, path.map((p) => p[1]), clamp);
  const y = interpolate(frame, frames, path.map((p) => p[2]), clamp);
  return <div style={{...at(x - 22, y - 22, 44, 44), borderRadius: pill, border: `2px solid ${theme.ink}`, background: `radial-gradient(ellipse 24% 16% at 32% 26%, ${T.color.white} 60%, transparent 80%), ${mix(theme.primary, 30)}`, boxShadow: `0 0 16px ${mix(theme.primary, 70)}`}} />;
};

export const Title: React.FC<{theme: Theme; text: string; from: number; to: number}> = ({theme, text, from, to}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < from || frame > to) return null;
  const p = spring({frame: frame - from, fps, config: {damping: 12}});
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 74, textAlign: 'center', fontFamily: F.ui, fontWeight: 700, fontSize: 62, color: theme.ink, opacity: 1 - progress(frame, to - 10, to), translate: `0 ${(1 - p) * 40}px`, scale: String(0.8 + p * 0.2)}}>
      {text}
    </div>
  );
};
