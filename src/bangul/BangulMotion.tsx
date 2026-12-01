import React from 'react';
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {progress} from '../shared/motion';
import {BangulProps, Bub, Inflate, Pane, Stage, clamp, useTheme} from './kit';
import {F, T, Theme, mix} from './theme';

const LOOP = 60;
type Demo = React.FC<{theme: Theme; f: number}>;
const W = 560;
const H = 400;
const cx = W / 2;
const cy = 165;

const Blow: Demo = ({theme, f}) => {
  const {fps} = useVideoConfig();
  const p = spring({frame: f - 4, fps, config: {damping: 8}});
  return <Bub theme={theme} x={cx} y={cy} size={180} scale={p * (1 - progress(f, 50, 58))} />;
};
const Jelly: Demo = ({theme, f}) => {
  const sx = interpolate(f, [8, 12, 18, 24, 32], [1, 0.78, 1.24, 0.92, 1], clamp);
  return (
    <div style={{position: 'absolute', left: cx - 130, top: cy - 50, width: 260, height: 100, borderRadius: 999, background: theme.primary, color: T.color.onPrimary, fontWeight: 700, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: `${sx} ${2 - sx}`}}>press</div>
  );
};
const Pop: Demo = ({theme, f}) => {
  const p = interpolate(f, [24, 50], [0, 1], clamp);
  return (
    <>
      {f < 24 && <Bub theme={theme} x={cx} y={cy} size={150 + f} />}
      {f >= 24 &&
        Array.from({length: 8}, (_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return <Bub key={i} theme={theme} x={cx + Math.cos(a) * 160 * Math.sqrt(p)} y={cy + Math.sin(a) * 130 * Math.sqrt(p)} size={46} scale={1 - p * p} />;
        })}
    </>
  );
};
const Merge: Demo = ({theme, f}) => {
  const d = interpolate(f, [0, 30, 38, 60], [150, 20, 0, 150], {...clamp, easing: Easing.inOut(Easing.cubic)});
  return (
    <div style={{position: 'absolute', inset: 0, filter: 'url(#bangul-goo)'}}>
      {[-1, 1].map((s) => (
        <div key={s} style={{position: 'absolute', left: cx + s * d - 65, top: cy - 65, width: 130, height: 130, borderRadius: '50%', background: theme.primary}} />
      ))}
    </div>
  );
};
const Float: Demo = ({theme, f}) => (
  <>
    {[0, 1, 2].map((i) => {
      const t = ((f + i * 20) % LOOP) / LOOP;
      return <Bub key={i} theme={theme} x={cx - 110 + i * 110 + Math.sin(t * Math.PI * 4 + i) * 18} y={300 - t * 300} size={50 + i * 22} style={{opacity: interpolate(t, [0, 0.15, 0.85, 1], [0, 1, 1, 0])}} />;
    })}
  </>
);
const Ring: Demo = ({theme, f}) => (
  <>
    {[0, 12].map((d) => {
      const p = progress(f - d, 8, 38);
      return <div key={d} style={{position: 'absolute', left: cx - 70, top: cy - 70, width: 140, height: 140, borderRadius: '50%', border: `4px solid ${theme.primary}`, scale: String(0.3 + p * 1.6), opacity: f - d < 8 ? 0 : 1 - p}} />;
    })}
    <Bub theme={theme} x={cx} y={cy} size={44} />
  </>
);

const verbs: [string, string, string, Demo][] = [
  ['inflate', '불다', 'appear · spring, damping 8', Blow],
  ['jelly', '말랑', 'press · 0.86 → 1.14 → 1', Jelly],
  ['pop', '톡', 'dismiss · 8 droplets', Pop],
  ['merge', '꼭', 'join · goo, ease in-out', Merge],
  ['float', '둥실', 'wait · rise and sway', Float],
  ['ring', '동동', 'click · one quiet ring', Ring],
];

export const BangulMotion: React.FC<BangulProps> = (props) => {
  const theme = useTheme(props);
  const frame = useCurrentFrame();
  return (
    <Stage theme={theme} caustics={props.caustics} count={8} seed="motion">
      <svg width="0" height="0" style={{position: 'absolute'}}>
        <filter id="bangul-goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="14" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10" />
        </filter>
      </svg>
      <Inflate text="six ways to move." size={64} step={2} color={theme.ink} style={{position: 'absolute', left: 0, right: 0, top: 50, justifyContent: 'center'}} />
      {verbs.map(([name, ko, note, Part], i) => (
        <Pane key={name} theme={theme} x={90 + (i % 3) * 590} y={180 + Math.floor(i / 3) * 440} w={W} h={H} delay={10 + i * 5}>
          <div style={{position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 56}}>
            <Part theme={theme} f={Math.max(0, frame - 24) % LOOP} />
          </div>
          <div style={{position: 'absolute', left: 48, bottom: 34, fontSize: 40, fontWeight: 700}}>{name}</div>
          <div style={{position: 'absolute', left: 48, bottom: 10, fontSize: 21, color: theme.inkSoft}}>{note}</div>
          <div style={{position: 'absolute', right: 44, top: 22, fontFamily: F.deco, fontSize: 46, color: mix(theme.ink, 45)}}>{ko}</div>
        </Pane>
      ))}
    </Stage>
  );
};
