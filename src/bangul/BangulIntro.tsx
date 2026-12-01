import React from 'react';
import {AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {progress, lerp} from '../shared/motion';
import {PrimaryProps} from '../shared/Themed';
import {Bubble, BubbleField} from './BubbleField';
import {Burst, Button, Card, Cursor, Mark, Ring, Select, Slider, Title, Toggle} from './parts';
import {F, T, gloss, theme as makeTheme} from './theme';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const POP = 104;
// composed like the web hero: x (share of the width), y, radius
const hero = [[0.87, 0.27, 0.19], [0.89, 0.76, 0.09], [0.52, 0.17, 0.095], [0.2, 0.76, 0.08], [0.09, 0.34, 0.12], [0.68, 0.86, 0.06], [0.4, 0.85, 0.045]];

const field = (frame: number, aspect: number, fps: number): Bubble[] => {
  const t = frame / fps;
  // bubbles step back while the interface is on screen
  const back = progress(frame, 120, 150) - progress(frame, 436, 470);
  const list: Bubble[] = [];
  const all = [...hero, ...Array.from({length: 12}, (_, i) => [random(`x${i}`), random(`y${i}`), 0.012 + random(`r${i}`) * 0.028])];
  all.forEach(([x, y, r], i) => {
    const seed = 3 + i * 5.7;
    const rise = spring({frame: frame - i * 2, fps, config: {damping: 16, stiffness: 45, mass: 1.2}});
    const lift = i < hero.length ? 0.006 : 0.025;
    let py = (((y + lift * t + 0.15) % 1.3) - 0.15) - (1 - rise) * 1.3;
    let size = r * lerp(1, 0.6, back);
    if (i === 0) {
      if (frame >= POP && frame < 440) return;
      if (frame >= 440) {
        size = r * spring({frame: frame - 440, fps, config: {damping: 8}});
        py = y + (t - 440 / fps) * lift;
      }
    }
    list.push({x: x * aspect + Math.sin(t * 0.6 + seed) * 0.014, y: py, r: size, seed, vy: (1 - rise) * 0.5, wobble: 0.09 + (1 - rise) * 0.08});
  });
  const since = (frame - POP) / fps;
  if (since >= 0 && since < 1) {
    const [x, y, r] = hero[0];
    for (let k = 0; k < 9; k++) {
      const a = (k / 9) * Math.PI * 2 + random(`p${k}`);
      const v = 0.5 + random(`v${k}`) * 0.6;
      const d = r * 0.7 + (v * (1 - Math.exp(-2.6 * since))) / 2.6;
      const speed = v * Math.exp(-2.6 * since);
      list.push({x: x * aspect + Math.cos(a) * d, y: y + (POP / fps) * 0.006 + Math.sin(a) * d, r: r * (0.1 + random(`q${k}`) * 0.16) * (1 - since ** 3), seed: k * 3, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, wobble: 0.2});
    }
  }
  return list;
};

const X = [140, 700, 1260];
const Y = [220, 590];

export const BangulIntro: React.FC<PrimaryProps & {caustics?: boolean}> = ({primary = T.color.primary, caustics = true}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  // four flavors, then day and night
  const flavor = frame < 350 || frame >= 436 ? primary : frame < 372 ? T.color.candyPink : frame < 394 ? T.color.candySoda : frame < 416 ? T.color.candyYuja : primary;
  const dark = frame < 384 || frame >= 428;
  const th = makeTheme(dark, flavor);
  const word = 1 - progress(frame, 118, 138) + progress(frame, 442, 466);
  const intro = spring({frame: frame - 26, fps, config: {damping: 12}}) * (1 - progress(frame, 118, 132));
  const outro = spring({frame: frame - 462, fps, config: {damping: 12}});
  const ui = frame >= 128 && frame < 456;
  const slide = interpolate(frame, [246, 268, 300, 322], [0.2, 0.2, 0.82, 0.62], clamp);
  const sizes = interpolate(frame, [168, 215, 300, 345], [0.15, 0.55, 0.35, 0.75], clamp);
  const card = (i: number) => ({theme: th, x: X[i % 3], y: Y[Math.floor(i / 3)], inAt: 132 + i * 6, outAt: 434 + i * 2});

  return (
    <AbsoluteFill style={{background: th.canvas, fontFamily: F.ui, fontWeight: 500}}>
      <BubbleField theme={th} time={frame / fps} bubbles={field(frame, width / height, fps)} word={Math.min(1, word)} caustics={caustics} />

      {frame >= POP && frame < POP + 30 && (
        <div style={{position: 'absolute', left: width * 0.87 - 100, top: height * 0.72 - 90 - progress(frame, POP + 10, POP + 30) * 60, width: 200, textAlign: 'center', fontFamily: F.deco, fontSize: 150, color: th.primary, WebkitTextStroke: `16px ${T.color.black}`, paintOrder: 'stroke fill', scale: String(spring({frame: frame - POP, fps, config: {damping: 8}})), opacity: 1 - progress(frame, POP + 18, POP + 30)}}>펑</div>
      )}

      {frame < 134 && (
        <div style={{position: 'absolute', left: 100, bottom: 80, color: th.ink, scale: String(intro), transformOrigin: 'left bottom'}}>
          <div style={{fontSize: 120, fontWeight: 700, lineHeight: 1.1}}>bangul.</div>
          <div style={{fontSize: 36, color: th.inkSoft}}>sweet and sour.</div>
        </div>
      )}

      <Title theme={th} text="everything is a bubble." from={140} to={344} />
      <Title theme={th} text="four flavors. day and night." from={346} to={438} />

      {ui && (
        <>
          <Card {...card(0)} label="buttons">
            <Button theme={th} x={48} y={94} w={190} on click={172}>save</Button>
            <Button theme={th} x={260} y={94} w={190}>later</Button>
            <Button theme={th} x={48} y={216} w={130} h={62} size={21} on>lemon</Button>
            <Button theme={th} x={194} y={216} w={130} h={62} size={21}>yuja</Button>
            <Button theme={th} x={340} y={216} w={130} h={62} size={21} on={frame >= 186} click={186}>soda</Button>
          </Card>
          <Card {...card(1)} label="choices">
            <Mark theme={th} x={48} y={96} on={200} label="mint" />
            <Mark theme={th} x={278} y={96} on={214} label="lemon" />
            <Mark theme={th} x={48} y={206} on={frame < 228} radio label="still" />
            <Mark theme={th} x={278} y={206} on={228} radio label="soda" />
          </Card>
          <Card {...card(2)} label="controls">
            <div style={{position: 'absolute', left: 48, top: 108, fontSize: 28, color: th.ink}}>fizz</div>
            <Toggle theme={th} x={352} y={94} flip={242} />
            <Slider theme={th} x={48} y={232} w={424} value={slide} bubble={progress(frame, 250, 262) - progress(frame, 326, 336)} />
          </Card>
          <Card {...card(3)} label="slider sizes">
            <Slider theme={th} x={48} y={100} w={424} value={sizes} thumb={30} track={12} />
            <Slider theme={th} x={48} y={162} w={424} value={1 - sizes * 0.8} thumb={46} track={22} />
            <Slider theme={th} x={48} y={236} w={424} value={0.3 + sizes * 0.6} thumb={62} track={34} />
          </Card>
          <Card {...card(5)} label="people">
            {['ep', 'jm', 'sy', '+5'].map((n, i) => (
              <div key={n} style={{position: 'absolute', left: 48 + i * 88, top: 90 + Math.sin(frame / 12 + i * 1.7) * 7, width: 108, height: 108, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 700, color: T.color.onPrimary, background: gloss(th.primary)}}>{n}</div>
            ))}
            {[30, 1, 2, 3, 4].map((d, i) => (
              <Button key={d} theme={th} x={48 + i * 86} y={228} w={72} h={72} size={24} on={i === (frame < 330 ? 0 : 3)} click={i === 3 ? 330 : -99}>{d}</Button>
            ))}
          </Card>
          {/* drawn last: its menu opens over the neighbours */}
          <Card {...card(4)} label="select">
            <Select theme={th} x={60} y={96} open={266} pick={308} />
          </Card>

          <Cursor theme={th} path={[[156, 960, 1120], [170, 283, 352], [176, 283, 352], [186, 1545, 468], [192, 545, 468], [199, 783, 350], [205, 783, 350], [213, 1013, 350], [218, 1013, 350], [227, 1013, 460], [231, 1013, 460], [241, 1672, 347], [247, 1672, 347], [264, 960, 724], [270, 960, 724], [292, 900, 880], [296, 900, 920], [308, 900, 920], [316, 900, 920], [329, 1602, 855], [336, 1602, 855], [350, 1960, 1000]]} />
          {/* bubbles only when something is marked */}
          <Burst theme={th} x={783} y={351} start={200} />
          <Burst theme={th} x={1013} y={351} start={214} />
          <Burst theme={th} x={1013} y={460} start={228} />
          <Burst theme={th} x={1672} y={347} start={242} reach={78} />
          <Ring theme={th} x={283} y={352} start={172} />
          <Ring theme={th} x={1105} y={474} start={186} />
          <Ring theme={th} x={960} y={724} start={266} />
          <Ring theme={th} x={960} y={920} start={308} />
          <Ring theme={th} x={1602} y={854} start={330} />
        </>
      )}

      {frame >= 456 && (
        <div style={{position: 'absolute', left: 100, bottom: 80, color: th.ink, scale: String(outro), transformOrigin: 'left bottom'}}>
          <div style={{fontSize: 120, fontWeight: 700, lineHeight: 1.1}}>bangul.</div>
          <div style={{fontSize: 34, color: th.inkSoft}}>sweet and sour. an art concept by Panda.</div>
        </div>
      )}
    </AbsoluteFill>
  );
};
