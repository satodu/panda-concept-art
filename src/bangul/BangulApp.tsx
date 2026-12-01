import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {progress} from '../shared/motion';
import {BangulProps, Bub, Stage, clamp, film, useInflate, useTheme} from './kit';
import {Button, Ring, Slider, Toggle, Burst} from './parts';
import {F, T, Theme, gloss, mix} from './theme';

const PW = 470;
const PH = 930;
const abs = (left: number, top: number, width?: number, height?: number): React.CSSProperties => ({position: 'absolute', left, top, width, height});

const Phone: React.FC<{theme: Theme; x: number; delay: number; title: string; tab: number; children: React.ReactNode}> = ({theme, x, delay, title, tab, children}) => {
  const p = useInflate(delay, 13);
  const frame = useCurrentFrame();
  return (
    <div style={{...abs(x, 75 + Math.sin(frame / 26 + x / 200) * 7, PW, PH), borderRadius: 84, background: theme.canvas, scale: String(p), boxShadow: `0 0 0 10px ${theme.card}, 0 0 0 11px ${theme.line}, ${film(theme)}`, overflow: 'hidden'}}>
      <div style={{...abs(170, 18, 130, 34), borderRadius: 99, background: T.color.black}} />
      <div style={{...abs(40, 80, 390), fontSize: 52, fontWeight: 700}}>{title}</div>
      {children}
      <div style={{...abs(40, 818, 390, 84), borderRadius: 99, background: theme.card, boxShadow: film(theme)}}>
        {['home', 'flavor', 'me'].map((n, i) => (
          <div key={n} style={{...abs(12 + i * 124, 12, 118, 60), borderRadius: 99, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 700, background: i === tab ? gloss(theme.primary) : 'transparent', color: i === tab ? T.color.onPrimary : theme.inkSoft}}>{n}</div>
        ))}
      </div>
    </div>
  );
};

/** Screen 1: a bubble that fills with water. */
const Home: React.FC<{theme: Theme}> = ({theme}) => {
  const frame = useCurrentFrame();
  const level = interpolate(frame, [30, 60, 72, 100, 112, 140], [0.18, 0.34, 0.34, 0.56, 0.56, 0.78], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const D = 340;
  // the surface is a wave that travels while the level rises
  const wave = Array.from({length: 21}, (_, i) => `${i * 5}% ${(1 - level) * 100 + Math.sin(i * 0.8 + frame / 5) * 2.4}%`).join(', ');
  return (
    <>
      <div style={{...abs(40, 150), fontSize: 24, color: theme.inkSoft}}>tuesday, december 1</div>
      <div style={{...abs(65, 205, D, D), borderRadius: '50%', overflow: 'hidden', boxShadow: `inset 0 0 0 3px ${mix(theme.primary, 55)}, ${film(theme)}`}}>
        <div style={{position: 'absolute', inset: 0, background: gloss(theme.primary), clipPath: `polygon(${wave}, 100% 100%, 0% 100%)`}} />
        {[0, 1, 2, 3, 4].map((i) => {
          const t = ((frame + i * 17) % 70) / 70;
          return <div key={i} style={{...abs(60 + i * 52, D - t * D * level, 10 + i * 3, 10 + i * 3), borderRadius: '50%', background: mix(T.color.white, 80), opacity: 1 - t}} />;
        })}
        <div style={{...abs(46, 34, 90, 42), borderRadius: '50%', background: mix(T.color.white, 80), rotate: '-28deg'}} />
      </div>
      <div style={{...abs(0, 568, PW), textAlign: 'center', fontSize: 82, fontWeight: 700}}>{Math.round(level * 100)}%</div>
      <div style={{...abs(0, 668, PW), textAlign: 'center', fontSize: 24, color: theme.inkSoft}}>{(level * 2).toFixed(1)} of 2 L of water</div>
      <Button theme={theme} x={110} y={720} w={250} h={72} on click={frame < 70 ? 28 : frame < 108 ? 70 : 108}>+ 250 ml</Button>
      <Ring theme={theme} x={235} y={756} start={28} />
      <Ring theme={theme} x={235} y={756} start={70} />
      <Ring theme={theme} x={235} y={756} start={108} />
    </>
  );
};

const flavors = [
  ['yuja', 'warm and bright', T.color.candyYuja],
  ['lime', 'sharp and clean', '#C6FF1F'],
  ['peach', 'soft and sweet', T.color.candyPink],
  ['soda', 'cold and fizzy', T.color.candySoda],
] as const;

/** Screen 2: choosing a flavor repaints the whole screen. */
const Flavor: React.FC<{theme: Theme}> = ({theme}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pick = frame < 160 ? 1 : frame < 196 ? 2 : frame < 232 ? 3 : 0;
  const t = {...theme, primary: flavors[pick][2]};
  return (
    <>
      <div style={{...abs(40, 150), fontSize: 24, color: theme.inkSoft}}>pick today&apos;s taste</div>
      {flavors.map(([name, note, color], i) => {
        const p = spring({frame: frame - 24 - i * 5, fps, config: {damping: 11}});
        const on = i === pick;
        return (
          <div key={name} style={{...abs(40, 200 + i * 132, 390, 114), borderRadius: 99, background: on ? gloss(color) : theme.card, boxShadow: on ? `0 18px 30px -18px ${color}` : film({...theme, primary: color}), scale: String(p * (on ? 1.04 : 1)), color: on ? T.color.onPrimary : theme.ink}}>
            <Bub theme={t} color={color} x={58} y={57} size={78} />
            <div style={{...abs(120, 22), fontSize: 36, fontWeight: 700}}>{name}</div>
            <div style={{...abs(120, 68), fontSize: 21, opacity: 0.75}}>{note}</div>
          </div>
        );
      })}
      <Button theme={t} x={70} y={730} w={330} h={68} on>add to fizz</Button>
      {[160, 196, 232].map((at, i) => (
        <Ring key={at} theme={t} x={235} y={257 + [2, 3, 0][i] * 132} start={at} />
      ))}
    </>
  );
};

/** Screen 3: settings. Only marking releases bubbles. */
const Me: React.FC<{theme: Theme}> = ({theme}) => {
  const frame = useCurrentFrame();
  const sweet = interpolate(frame, [270, 300, 320], [0.3, 0.85, 0.65], clamp);
  return (
    <>
      <Bub theme={theme} x={108} y={220} size={132} style={{fontSize: 40}}>ep</Bub>
      <div style={{...abs(200, 178), fontSize: 34, fontWeight: 700}}>Panda</div>
      <div style={{...abs(200, 228), fontSize: 22, color: theme.inkSoft}}>12 days in a row</div>
      {[
        ['reminders', 256],
        ['sounds', 288],
      ].map(([n, at], i) => (
        <div key={n} style={{...abs(40, 320 + i * 106, 390, 90), borderRadius: 99, background: theme.card, boxShadow: film(theme)}}>
          <div style={{...abs(36, 28), fontSize: 26, fontWeight: 700}}>{n}</div>
          <Toggle theme={theme} x={246} y={12} flip={at as number} />
        </div>
      ))}
      <div style={{...abs(40, 548), fontSize: 26, fontWeight: 700}}>sourness</div>
      <Slider theme={theme} x={40} y={612} w={390} value={sweet} thumb={44} track={20} bubble={progress(frame, 266, 278) - progress(frame, 326, 336)} />
      <Button theme={theme} x={40} y={710} w={390} h={72}>log out</Button>
      <Burst theme={theme} x={346} y={365} start={256} reach={80} />
      <Burst theme={theme} x={346} y={471} start={288} reach={80} />
    </>
  );
};

export const BangulApp: React.FC<BangulProps> = (props) => {
  const theme = useTheme(props);
  const frame = useCurrentFrame();
  // the camera visits one phone after the other, then steps back
  const focus = interpolate(frame, [20, 45, 125, 150, 235, 260, 330, 355], [0, 1, 1, 1, 1, 1, 1, 0], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const pan = interpolate(frame, [125, 150, 235, 260], [400, 0, 0, -400], {...clamp, easing: Easing.inOut(Easing.cubic)});
  return (
    <Stage theme={theme} caustics={props.caustics} count={14} seed="app">
      <div style={{position: 'absolute', inset: 0, scale: String(1 + focus * 0.07), translate: `${pan * focus * 0.55}px 0`}}>
        <Phone theme={theme} x={150} delay={0} title="today." tab={0}>
          <Home theme={theme} />
        </Phone>
        <Phone theme={theme} x={725} delay={7} title="flavor." tab={1}>
          <Flavor theme={theme} />
        </Phone>
        <Phone theme={theme} x={1300} delay={14} title="me." tab={2}>
          <Me theme={theme} />
        </Phone>
      </div>
    </Stage>
  );
};
