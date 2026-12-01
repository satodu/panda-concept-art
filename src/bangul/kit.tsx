import React from 'react';
import {AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {progress} from '../shared/motion';
import {PrimaryProps} from '../shared/Themed';
import {Bubble, BubbleField} from './BubbleField';
import {F, T, Theme, gloss, mix, theme as makeTheme} from './theme';

/** Props of every Bangul composition. */
export type BangulProps = PrimaryProps & {dark?: boolean; caustics?: boolean};

export const useTheme = ({primary = T.color.primary, dark = true}: BangulProps) => makeTheme(dark, primary);

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const text = `${F.ui}, ${F.deco}`;

/** The overshooting spring used by everything that inflates. */
export const useInflate = (delay = 0, damping = 10) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: {damping, stiffness: 120, mass: 0.8}});
};

/** Ambient bubbles that rise and wrap. Pure function of the frame. */
export const drift = (frame: number, fps: number, aspect: number, count: number, seed: string, scale = 1): Bubble[] =>
  Array.from({length: count}, (_, i) => {
    const t = frame / fps;
    const r = (i < 4 ? 0.055 + random(`${seed}r${i}`) * 0.07 : 0.012 + random(`${seed}r${i}`) * 0.028) * scale;
    const y = ((random(`${seed}y${i}`) + (0.012 + 0.0012 / Math.max(r, 0.02)) * t + 0.2) % 1.4) - 0.2;
    // the big ones keep to the sides, so the middle stays readable
    const side = random(`${seed}x${i}`);
    const x = i < 4 ? (i % 2 ? 0.86 + side * 0.12 : 0.02 + side * 0.12) : side;
    return {x: x * aspect + Math.sin(t * 0.6 + i) * 0.014, y, r, seed: i * 5.7 + 3};
  });

/** Background (canvas, bubbles, optional Hangul word) plus the font. */
export const Stage: React.FC<{theme: Theme; caustics?: boolean; bubbles?: Bubble[]; count?: number; seed?: string; word?: number; wordText?: string; textSize?: number; textX?: number; textY?: number; children?: React.ReactNode}> = ({theme, caustics = false, bubbles, count = 12, seed = 'stage', word = 0, wordText, textSize, textX, textY, children}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: theme.canvas, fontFamily: text, fontWeight: 500, color: theme.ink}}>
      <BubbleField theme={theme} time={frame / fps} bubbles={bubbles ?? drift(frame, fps, width / height, count, seed)} word={word} text={wordText} textSize={textSize} textX={textX} textY={textY} caustics={caustics} />
      {children}
    </AbsoluteFill>
  );
};

/** A glossy bubble drawn in CSS, centred on (x, y). */
export const Bub: React.FC<{theme: Theme; x: number; y: number; size: number; color?: string; scale?: string | number; children?: React.ReactNode; style?: React.CSSProperties}> = ({theme, x, y, size, color, scale = 1, children, style}) => (
  <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: gloss(color ?? theme.primary), boxShadow: `0 ${size * 0.12}px ${size * 0.24}px -${size * 0.12}px ${color ?? theme.primary}`, color: T.color.onPrimary, fontWeight: 700, scale: String(scale), ...style}}>
    {children}
  </div>
);

/** The soap-film surface: no outline, colour only at the inner edge. */
export const film = (theme: Theme): string =>
  [
    `inset 18px 16px 44px -30px ${T.color.candyPink}`,
    `inset -22px -20px 52px -30px ${theme.primary}`,
    `inset -12px 18px 46px -32px ${T.color.candySoda}`,
    theme.dark ? '0 34px 60px -36px rgba(3,12,8,.8)' : `0 34px 60px -40px ${mix(T.color.black, 55)}`,
  ].join(', ');

export const Pane: React.FC<{theme: Theme; x: number; y: number; w: number; h: number; delay?: number; radius?: number; children?: React.ReactNode; style?: React.CSSProperties}> = ({theme, x, y, w, h, delay = 0, radius = 56, children, style}) => {
  const p = useInflate(delay);
  const frame = useCurrentFrame();
  if (frame < delay) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: theme.card, borderRadius: interpolate(p, [0, 1], [Math.min(w, h) / 2, radius], clamp), scale: String(p), boxShadow: film(theme), ...style}}>
      {children}
    </div>
  );
};

/** Text whose characters inflate one after another, then keep bobbing. */
export const Inflate: React.FC<{text: string; delay?: number; step?: number; size: number; color?: string; font?: string; weight?: number; bob?: number; style?: React.CSSProperties}> = ({text: value, delay = 0, step = 3, size, color, font = F.ui, weight = 700, bob = 0, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <div style={{display: 'flex', fontFamily: `${font}, ${F.deco}`, fontWeight: weight, fontSize: size, lineHeight: 1.15, color, whiteSpace: 'pre', ...style}}>
      {[...value].map((c, i) => {
        const p = spring({frame: frame - delay - i * step, fps, config: {damping: 9, stiffness: 130, mass: 0.7}});
        return (
          <span key={i} style={{display: 'inline-block', scale: String(Math.max(0, p)), transformOrigin: '50% 85%', translate: `0 ${(1 - p) * size * 0.5 + Math.sin(frame / 9 + i * 0.8) * bob}px`}}>
            {c}
          </span>
        );
      })}
    </div>
  );
};

/** Soft fade and rise for body copy. */
export const Rise: React.FC<{delay: number; children: React.ReactNode; style?: React.CSSProperties}> = ({delay, children, style}) => {
  const p = progress(useCurrentFrame(), delay, delay + 16);
  return <div style={{...style, opacity: p, translate: `0 ${(1 - p) * 26}px`}}>{children}</div>;
};
