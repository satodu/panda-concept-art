import React from 'react';
import {Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {progress} from '../shared/motion';
import {Bubble} from './BubbleField';
import {BangulProps, Inflate, Rise, Stage, clamp, drift, film, useTheme} from './kit';
import {F, T, gloss} from './theme';

/** Logo: drops merge into one bubble, the seal appears inside, the word follows. */
export const BangulLogo: React.FC<BangulProps> = (props) => {
  const theme = useTheme(props);
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const aspect = width / height;
  const join = interpolate(frame, [4, 52], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const seal = spring({frame: frame - 58, fps, config: {damping: 9}});
  const drops: Bubble[] =
    frame < 62
      ? Array.from({length: 9}, (_, i) => {
          const a = (i / 9) * Math.PI * 2 + frame / 40;
          const d = (0.42 + random(`l${i}`) * 0.25) * (1 - join);
          return {x: aspect / 2 + Math.cos(a) * d * 1.5, y: 0.6 + Math.sin(a) * d, r: 0.035 + join * 0.075 * (i ? 0.5 : 1.6), seed: i * 4.1, wobble: 0.1};
        })
      : [];
  return (
    <Stage theme={theme} caustics={props.caustics} bubbles={[...drops, ...drift(frame, fps, aspect, 10, 'logo', 0.7).slice(4)]}>
      {frame >= 58 && (
        <div style={{position: 'absolute', left: 960 - 190, top: 432 - 190, width: 380, height: 380, borderRadius: '50%', background: gloss(theme.primary), boxShadow: `0 40px 80px -40px ${theme.primary}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.deco, fontSize: 200, color: T.color.onPrimary, scale: String(seal)}}>
          방
        </div>
      )}
      <Inflate text="bangul." delay={72} step={3} size={150} color={theme.ink} style={{position: 'absolute', left: 0, right: 0, top: 690, justifyContent: 'center'}} />
      <Rise delay={102} style={{position: 'absolute', left: 0, right: 0, top: 890, textAlign: 'center', fontSize: 38, color: theme.inkSoft}}>
        sweet and sour.
      </Rise>
    </Stage>
  );
};

/** 1080x1350 post. */
export const BangulSocial: React.FC<BangulProps & {headline?: string; tag?: string}> = (props) => {
  const theme = useTheme(props);
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const p = spring({frame: frame - 18, fps, config: {damping: 11}});
  return (
    <Stage theme={theme} caustics={props.caustics} count={13} seed="social" word={progress(frame, 0, 20)} wordText="톡." textSize={0.4} textY={0.32}>
      <div style={{position: 'absolute', left: 70, right: 70, bottom: 70, height: 500, borderRadius: 80, background: theme.card, boxShadow: film(theme), scale: String(p), transformOrigin: 'bottom'}}>
        <div style={{position: 'absolute', left: 64, top: 54, padding: '12px 30px', borderRadius: 99, background: gloss(theme.primary), color: T.color.onPrimary, fontWeight: 700, fontSize: 28}}>{props.tag ?? 'new flavor'}</div>
        <Inflate text={props.headline ?? 'fizz first.'} delay={30} step={2} size={100} color={theme.ink} style={{position: 'absolute', left: 60, top: 170}} />
        <Rise delay={52} style={{position: 'absolute', left: 66, top: 340, fontSize: 38, color: theme.inkSoft}}>
          everything is better with bubbles.
        </Rise>
      </div>
    </Stage>
  );
};

/** 1500x500 header. */
export const BangulBanner: React.FC<BangulProps & {title?: string; subtitle?: string}> = (props) => {
  const theme = useTheme(props);
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const aspect = width / height;
  // the left half belongs to the words: only fizz may cross it
  const bubbles = drift(frame, fps, aspect, 13, 'banner').filter((d) => d.x > aspect * 0.55 || d.r < 0.022);
  return (
    <Stage theme={theme} caustics={props.caustics} bubbles={bubbles} word={progress(frame, 0, 30)} wordText="방울" textSize={0.58} textX={0.74} textY={0.5}>
      <Inflate text={props.title ?? 'bangul.'} delay={8} step={3} size={150} color={theme.ink} style={{position: 'absolute', left: 90, top: 108}} />
      <Rise delay={36} style={{position: 'absolute', left: 98, top: 316, fontSize: 36, color: theme.inkSoft}}>
        {props.subtitle ?? 'sweet and sour. a bubble interface.'}
      </Rise>
    </Stage>
  );
};
