import React from 'react';
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {progress} from '../shared/motion';
import {BangulProps, Bub, Inflate, Pane, Rise, Stage, clamp, useTheme} from './kit';
import {F, T, Theme} from './theme';

const LEN = 105;
const centre: React.CSSProperties = {justifyContent: 'center', alignItems: 'center'};
/** Every section deflates in its last frames. */
const Section: React.FC<{children: React.ReactNode}> = ({children}) => {
  const p = progress(useCurrentFrame(), LEN - 12, LEN);
  return <AbsoluteFill style={{opacity: 1 - p, scale: String(1 - p * 0.12)}}>{children}</AbsoluteFill>;
};
const Caption: React.FC<{theme: Theme; children: string}> = ({theme, children}) => (
  <Rise delay={30} style={{position: 'absolute', left: 0, right: 0, bottom: 110, textAlign: 'center', fontSize: 36, color: theme.inkSoft}}>
    {children}
  </Rise>
);

/** 1. Each letter starts as a bubble and bursts into shape. */
const FromBubbles: React.FC<{theme: Theme}> = ({theme}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <>
      {[...'bangul.'].map((c, i) => {
        const x = 960 + (i - 3) * 205;
        const born = spring({frame: frame - i * 5, fps, config: {damping: 11}});
        const turn = 38 + i * 5;
        const letter = spring({frame: frame - turn, fps, config: {damping: 8, stiffness: 140}});
        return (
          <React.Fragment key={i}>
            {frame < turn && <Bub theme={theme} x={x} y={interpolate(born, [0, 1], [1200, 500])} size={170} scale={`${1 + Math.sin(frame / 4 + i) * 0.06} ${1 - Math.sin(frame / 4 + i) * 0.06}`} />}
            {frame >= turn && frame < turn + 14 && (
              <div style={{position: 'absolute', left: x - 90, top: 410, width: 180, height: 180, borderRadius: '50%', border: `5px solid ${theme.primary}`, scale: String(0.6 + progress(frame, turn, turn + 14)), opacity: 1 - progress(frame, turn, turn + 14)}} />
            )}
            {frame >= turn && <div style={{position: 'absolute', left: x - 140, width: 280, top: 330, textAlign: 'center', fontSize: 280, fontWeight: 700, color: c === '.' ? theme.primary : theme.ink, scale: String(letter)}}>{c}</div>}
          </React.Fragment>
        );
      })}
      <Caption theme={theme}>a letter is born from a bubble</Caption>
    </>
  );
};

/** 2. Hangul syllables fall and squash on landing. */
const Drop: React.FC<{theme: Theme}> = ({theme}) => {
  const frame = useCurrentFrame();
  const colors = [theme.primary, T.color.candyPink, T.color.candySoda, T.color.candyYuja];
  return (
    <>
      {[...'새콤달콤'].map((c, i) => {
        const f = frame - 6 - i * 9;
        const y = interpolate(f, [0, 14, 20, 27, 34], [-500, 0, -90, 0, 0], clamp);
        const sx = interpolate(f, [12, 15, 20, 27, 30, 36], [0.85, 1.28, 0.92, 1.12, 0.98, 1], clamp);
        return (
          <div key={i} style={{position: 'absolute', left: 250 + i * 360, top: 300, width: 340, textAlign: 'center', fontFamily: F.deco, fontSize: 320, lineHeight: 1.2, color: colors[i], translate: `0 ${y}px`, scale: `${sx} ${2 - sx}`, transformOrigin: '50% 82%'}}>
            {c}
          </div>
        );
      })}
      <Caption theme={theme}>saekom-dalkom · sweet and sour · squash on landing</Caption>
    </>
  );
};

/** 3. Onomatopoeia: each word moves the way it sounds. */
const Sounds: React.FC<{theme: Theme}> = ({theme}) => {
  const frame = useCurrentFrame();
  const pop = spring({frame: frame - 42, fps: 30, config: {damping: 6, stiffness: 200}});
  const word: React.CSSProperties = {fontFamily: F.deco, lineHeight: 1.2};
  return (
    <>
      <Inflate text="보글보글" font={F.deco} weight={400} size={230} bob={26} step={4} color={theme.ink} style={{position: 'absolute', left: 0, right: 0, top: 110, justifyContent: 'center'}} />
      <div style={{...word, position: 'absolute', left: 280, top: 520, width: 500, textAlign: 'center', fontSize: 300, color: theme.primary, scale: String(Math.max(0, pop))}}>톡</div>
      {frame >= 62 && <div style={{...word, position: 'absolute', left: 1040, top: 520, width: 600, textAlign: 'center', fontSize: 300, color: T.color.candyPink, scale: String(interpolate(frame, [62, 70, 78], [0.2, 1.35, 1], clamp)), rotate: `${Math.sin(frame * 1.7) * interpolate(frame, [62, 90], [9, 0], clamp)}deg`}}>펑</div>}
      <Caption theme={theme}>bogeul bubbles · tok taps · peong bursts</Caption>
    </>
  );
};

/** 4. Specimen. */
const Specimen: React.FC<{theme: Theme}> = ({theme}) => (
  <>
    <Pane theme={theme} x={140} y={180} w={780} h={620}>
      <div style={{position: 'absolute', left: 70, top: 60}}>
        <Inflate text="Aa" delay={8} size={260} color={theme.ink} />
        <Rise delay={22} style={{fontSize: 52, fontWeight: 700}}>Comfortaa</Rise>
        <Rise delay={28} style={{fontSize: 30, color: theme.inkSoft, lineHeight: 1.8}}>
          interface · 500 and 700
          <br />
          abcdefghijklmnopqrstuvwxyz
          <br />
          0123456789
        </Rise>
      </div>
    </Pane>
    <Pane theme={theme} x={1000} y={180} w={780} h={620} delay={6}>
      <div style={{position: 'absolute', left: 70, top: 60}}>
        <Inflate text="방울" delay={16} font={F.deco} weight={400} size={250} color={theme.primary} />
        <Rise delay={30} style={{fontSize: 52, fontWeight: 700}}>Bagel Fat One</Rise>
        <Rise delay={36} style={{fontFamily: F.deco, fontSize: 46, color: theme.inkSoft, lineHeight: 1.6}}>
          Hangul decoration only
          <br />
          물 · 숨 · 빛 · 맛 · 탄산
        </Rise>
      </div>
    </Pane>
    <Caption theme={theme}>two voices: Latin works, Hangul decorates</Caption>
  </>
);

export const BangulType: React.FC<BangulProps> = (props) => {
  const theme = useTheme(props);
  return (
    <Stage theme={theme} caustics={props.caustics} count={9} seed="type">
      {[FromBubbles, Drop, Sounds, Specimen].map((Part, i) => (
        <Sequence key={i} from={i * LEN} durationInFrames={i === 3 ? LEN + 20 : LEN}>
          {i === 3 ? <Part theme={theme} /> : <Section><Part theme={theme} /></Section>}
        </Sequence>
      ))}
    </Stage>
  );
};
