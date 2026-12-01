import {loadFont as loadBagel} from '@remotion/google-fonts/BagelFatOne';
import {loadFont as loadComfortaa} from '@remotion/google-fonts/Comfortaa';
import tokens from '../../bangul/tokens/tokens.json';

const bagel = loadBagel('normal', {weights: ['400'], subsets: ['korean', 'latin']});
const comfortaa = loadComfortaa('normal', {weights: ['500', '700'], subsets: ['latin']});

export const F = {deco: bagel.fontFamily, ui: comfortaa.fontFamily};
export const fontsReady = () => Promise.all([bagel.waitUntilDone(), comfortaa.waitUntilDone()]);
export const T = tokens;

export type Theme = {dark: boolean; primary: string; canvas: string; card: string; ink: string; inkSoft: string; line: string};

export const theme = (dark: boolean, primary: string): Theme => {
  const c = dark ? tokens.colorDark : tokens.color;
  return {dark, primary, canvas: c.canvas, card: c.card, ink: c.ink, inkSoft: c.inkSoft, line: c.line};
};

export const mix = (color: string, pct: number) => `color-mix(in srgb, ${color} ${pct}%, transparent)`;

/** The glossy fill of anything marked: a bubble seen from above. */
export const gloss = (primary: string) =>
  [
    `radial-gradient(ellipse 22% 14% at 28% 20%, ${tokens.color.white} 55%, transparent 78%)`,
    `radial-gradient(circle at 80% 84%, ${mix(tokens.color.candySoda, 85)}, transparent 44%)`,
    `radial-gradient(circle at 14% 82%, ${mix(tokens.color.candyPink, 55)}, transparent 38%)`,
    primary,
  ].join(', ');
