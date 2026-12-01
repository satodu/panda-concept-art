import React from 'react';
import {AbsoluteFill, Easing, Sequence, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {BangulProps, Bub, Inflate, Pane, Rise, Stage, clamp, drift, useTheme} from './kit';
import {Button, Mark, Slider} from './parts';
import {F, T, Theme, gloss, mix, theme as makeTheme} from './theme';

export const SLIDE = 105;
const WIPE = 18;
const abs = (left: number, top: number, width?: number, height?: number): React.CSSProperties => ({position: 'absolute', left, top, width, height});

const Head: React.FC<{theme: Theme; n: number; title: string; line: string}> = ({theme, n, title, line}) => (
  <>
    <Rise delay={8} style={{...abs(120, 76), fontSize: 24, letterSpacing: 6, color: theme.inkSoft}}>{`${String(n).padStart(2, '0')} / 10`}</Rise>
    <Inflate text={title} delay={10} step={2} size={96} color={theme.ink} style={abs(116, 118)} />
    <Rise delay={24} style={{...abs(122, 252, 1500), fontSize: 36, color: theme.inkSoft}}>{line}</Rise>
  </>
);

type Page = React.FC<{theme: Theme}>;

const Cover: Page = ({theme}) => (
  <>
    <Inflate text="bangul." delay={14} step={4} size={260} bob={5} color={theme.ink} style={abs(120, 560)} />
    <Rise delay={46} style={{...abs(132, 892), fontSize: 44, color: theme.inkSoft}}>a sweet-and-sour bubble interface · the concept in ten pages</Rise>
  </>
);

const Idea: Page = ({theme}) => (
  <>
    <Head theme={theme} n={1} title="one word." line="Bangul means a drop, a bubble and a little bell. Everything follows from it." />
    {[
      ['방울', 'bangul', 'the bubble: every shape', 0],
      ['새콤', 'saekom', 'sour: one acid flavor', 1],
      ['말랑', 'mallang', 'squishy: it reacts to touch', 2],
    ].map(([ko, latin, note, i]) => (
      <Pane key={ko} theme={theme} x={120 + (i as number) * 580} y={400} w={520} h={520} delay={30 + (i as number) * 8}>
        <div style={{...abs(0, 70, 520), textAlign: 'center', fontFamily: F.deco, fontSize: 190, lineHeight: 1.2, color: theme.primary}}>{ko}</div>
        <div style={{...abs(0, 330, 520), textAlign: 'center', fontSize: 52, fontWeight: 700}}>{latin}</div>
        <div style={{...abs(0, 410, 520), textAlign: 'center', fontSize: 28, color: theme.inkSoft}}>{note}</div>
      </Pane>
    ))}
  </>
);

const Rules: Page = ({theme}) => (
  <>
    <Head theme={theme} n={2} title="six rules." line="If a screen breaks one of these, it is not Bangul." />
    {['Everything is a bubble. No sharp corners.', 'One flavor at a time. Candy colors live in reflections.', 'Dark by default. Day is milk, never white.', 'Uniform by default. Wild shapes are for show pieces.', 'Quiet clicks. Bubbles fly only when you mark.', 'Hangul decorates. The interface speaks Latin.'].map((r, i) => (
      <Pane key={r} theme={theme} x={120 + (i % 2) * 850} y={360 + Math.floor(i / 2) * 200} w={820} h={170} delay={28 + i * 6} radius={85}>
        <Bub theme={theme} x={86} y={85} size={96} style={{fontSize: 38}}>{i + 1}</Bub>
        <div style={{...abs(170, 38, 590, 100), display: 'flex', alignItems: 'center', fontSize: 31, fontWeight: 700, lineHeight: 1.4}}>{r}</div>
      </Pane>
    ))}
  </>
);

const Color: Page = ({theme}) => {
  const list = [
    ['lime', '#C6FF1F', 'default'],
    ['pink', T.color.candyPink, 'peach'],
    ['soda', T.color.candySoda, 'cold'],
    ['yuja', T.color.candyYuja, 'warm'],
  ];
  return (
    <>
      <Head theme={theme} n={3} title="four flavors." line="Change one token and the whole art follows. Text on a flavor is always dark." />
      {list.map(([n, hex, note], i) => (
        <React.Fragment key={n}>
          <Bub theme={theme} color={hex} x={300 + i * 440} y={560} size={300} scale={interpolate(useCurrentFrame(), [28 + i * 7, 44 + i * 7], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.8))})} style={{fontSize: 40}}>Aa</Bub>
          <Rise delay={44 + i * 7} style={{...abs(100 + i * 440, 760, 400), textAlign: 'center'}}>
            <div style={{fontSize: 50, fontWeight: 700}}>{n}</div>
            <div style={{fontFamily: F.ui, fontSize: 30, color: theme.inkSoft}}>{`${hex.toUpperCase()} · ${note}`}</div>
          </Rise>
        </React.Fragment>
      ))}
    </>
  );
};

const Themes: Page = ({theme}) => {
  const day = makeTheme(false, theme.primary);
  return (
    <>
      <Head theme={theme} n={4} title="night and day." line="Night is bottle green and comes first. Day is milk with a green cast." />
      {[theme, day].map((t, i) => (
        <Pane key={i} theme={t} x={120 + i * 850} y={370} w={820} h={560} delay={28 + i * 10} style={{background: t.canvas}}>
          <div style={{...abs(60, 50), fontSize: 46, fontWeight: 700, color: t.ink}}>{i ? 'day' : 'night'}</div>
          {[
            ['canvas', t.canvas],
            ['card', t.card],
            ['ink', t.ink],
            ['soft', t.inkSoft],
          ].map(([n, hex], k) => (
            <div key={n} style={abs(60 + k * 180, 150)}>
              <div style={{width: 140, height: 140, borderRadius: '50%', background: hex, boxShadow: `inset 0 0 0 3px ${mix(t.ink, 25)}`}} />
              <div style={{marginTop: 14, textAlign: 'center', width: 140, fontSize: 24, color: t.ink}}>{n}</div>
              <div style={{textAlign: 'center', width: 140, fontSize: 20, color: t.inkSoft}}>{hex}</div>
            </div>
          ))}
          <Button theme={t} x={60} y={420} w={260} on>save</Button>
          <Button theme={t} x={350} y={420} w={260}>later</Button>
        </Pane>
      ))}
    </>
  );
};

const Type: Page = ({theme}) => (
  <>
    <Head theme={theme} n={5} title="two voices." line="Comfortaa does the work. Bagel Fat One writes Hangul as decoration." />
    <Pane theme={theme} x={120} y={370} w={820} h={580} delay={28}>
      <div style={{...abs(60, 40), fontSize: 150, fontWeight: 700}}>Display.</div>
      <div style={{...abs(66, 250), fontSize: 56, fontWeight: 700}}>Title 56 / 700</div>
      <div style={{...abs(66, 346), fontSize: 34}}>Body 34 / 500, lowercase and short.</div>
      <div style={{...abs(66, 424), fontSize: 24, letterSpacing: 6, color: theme.inkSoft}}>LABEL · 24 / 700 · TRACKED</div>
    </Pane>
    <Pane theme={theme} x={970} y={370} w={830} h={580} delay={36}>
      <div style={{...abs(0, 40, 830), textAlign: 'center', fontFamily: F.deco, fontSize: 250, lineHeight: 1.2, color: theme.primary}}>방울.</div>
      <div style={{...abs(60, 390, 710), textAlign: 'center', fontFamily: F.deco, fontSize: 54, lineHeight: 1.6, color: theme.inkSoft}}>새콤달콤 · 보글보글<br />real words, always large</div>
    </Pane>
  </>
);

const Shape: Page = ({theme}) => {
  const frame = useCurrentFrame();
  const w = (i: number) => `${50 + Math.sin(frame / 11 + i) * 11}% ${50 - Math.sin(frame / 11 + i) * 11}% ${50 + Math.cos(frame / 13 + i) * 12}% ${50 - Math.cos(frame / 13 + i) * 12}% / ${50 + Math.cos(frame / 9 + i) * 9}% ${50 + Math.sin(frame / 15 + i) * 10}% ${50 - Math.sin(frame / 15 + i) * 10}% ${50 - Math.cos(frame / 9 + i) * 9}%`;
  return (
    <>
      <Head theme={theme} n={6} title="uniform or wild." line="Product screens stay uniform. Posters, heroes and covers may go wild." />
      {[0, 1].map((k) => (
        <Pane key={k} theme={theme} x={120 + k * 850} y={370} w={820} h={580} delay={28 + k * 8}>
          {[
            [250, 210, 280],
            [570, 180, 200],
            [520, 390, 150],
          ].map(([x, y, s], i) => (
            <div key={i} style={{...abs(x - s / 2, y - s / 2, s, s), borderRadius: k ? w(i * 2) : '50%', background: gloss(theme.primary)}} />
          ))}
          <div style={{...abs(60, 486), fontSize: 46, fontWeight: 700}}>{k ? 'wild' : 'uniform'}</div>
          <div style={{...abs(300, 502), fontSize: 26, color: theme.inkSoft}}>{k ? 'wobbling radii, 4.6 to 9 s' : 'circles and pills'}</div>
        </Pane>
      ))}
    </>
  );
};

const Depth: Page = ({theme}) => (
  <>
    <Head theme={theme} n={7} title="soap film depth." line="No border and no frosted glass. The edge of a surface is colored light from inside." />
    {['pink · top left', 'flavor · bottom right', 'soda · bottom left'].map((label, i) => (
      <Pane key={label} theme={theme} x={120 + i * 430} y={390} w={390} h={390} delay={28 + i * 8} style={{boxShadow: [`inset 36px 32px 60px -34px ${T.color.candyPink}`, `inset -36px -32px 60px -30px ${theme.primary}`, `inset -30px 34px 60px -32px ${T.color.candySoda}`][i]}}>
        <div style={{...abs(0, 420, 390), textAlign: 'center', fontSize: 28, color: theme.inkSoft}}>{label}</div>
      </Pane>
    ))}
    <Pane theme={theme} x={1410} y={390} w={390} h={390} delay={56}>
      <div style={{...abs(0, 150, 390), textAlign: 'center', fontSize: 64, fontWeight: 700}}>=</div>
      <div style={{...abs(0, 420, 390), textAlign: 'center', fontSize: 28, fontWeight: 700}}>the card</div>
    </Pane>
  </>
);

const Components: Page = ({theme}) => {
  const frame = useCurrentFrame();
  return (
    <>
      <Head theme={theme} n={8} title="filled means bubble." line="Whatever is on or selected turns glossy: a highlight above, two candy reflections below." />
      <Pane theme={theme} x={120} y={380} w={540} h={540} delay={28}>
        <Button theme={theme} x={60} y={80} w={420} on>primary</Button>
        <Button theme={theme} x={60} y={200} w={420}>secondary</Button>
        <Button theme={theme} x={60} y={350} w={190} h={64} size={22} on>lemon</Button>
        <Button theme={theme} x={290} y={350} w={190} h={64} size={22}>yuja</Button>
      </Pane>
      <Pane theme={theme} x={690} y={380} w={540} h={540} delay={36}>
        <Mark theme={theme} x={80} y={100} on={52} label="checked" />
        <Mark theme={theme} x={80} y={220} on={false} label="empty" />
        <Mark theme={theme} x={80} y={340} on={true} radio label="selected" />
      </Pane>
      <Pane theme={theme} x={1260} y={380} w={540} h={540} delay={44}>
        <Slider theme={theme} x={60} y={120} w={420} value={interpolate(frame, [50, 90], [0.2, 0.75], clamp)} thumb={30} track={12} />
        <Slider theme={theme} x={60} y={230} w={420} value={0.55} thumb={46} track={22} />
        <Slider theme={theme} x={60} y={360} w={420} value={0.7} thumb={62} track={34} />
      </Pane>
    </>
  );
};

const Voice: Page = ({theme}) => (
  <>
    <Head theme={theme} n={9} title="it sounds like this." line="Short, lowercase, cheerful. A title ends in a full stop." />
    {[
      ['톡', 'saved. a light pop.', theme.primary],
      ['펑', 'it burst. try once more.', T.color.candyPink],
      ['텅', 'nothing here yet.', T.color.candySoda],
      ['보글보글', 'fizzing…', T.color.candyYuja],
    ].map(([ko, line, color], i) => (
      <Pane key={ko} theme={{...theme, primary: color}} x={120} y={360 + i * 160} w={1680} h={136} delay={28 + i * 7} radius={68}>
        <div style={{...abs(70, 10, 460), fontFamily: F.deco, fontSize: 84, lineHeight: 1.35, color}}>{ko}</div>
        <div style={{...abs(560, 42), fontSize: 42, fontWeight: 700}}>{line}</div>
      </Pane>
    ))}
  </>
);

const Dos: Page = ({theme}) => (
  <>
    <Head theme={theme} n={10} title="keep it fizzy." line="The short list to check before publishing." />
    {[
      ['do', theme.primary, ['one hero bubble per view', 'dark text on a flavor', 'room around the bubbles', 'real Hangul, large', 'respect reduced motion']],
      ['avoid', T.color.candyPink, ['flavor as text on milk', 'frosted glass and chrome', 'bubbles on every click', 'Hangul as body text', 'two flavors at once']],
    ].map(([name, color, items], k) => (
      <Pane key={name as string} theme={{...theme, primary: color as string}} x={120 + k * 850} y={370} w={820} h={580} delay={28 + k * 10}>
        <div style={{...abs(70, 50), fontSize: 60, fontWeight: 700, color: color as string}}>{name as string}</div>
        {(items as string[]).map((t, i) => (
          <Rise key={t} delay={44 + k * 10 + i * 5} style={{...abs(70, 170 + i * 76, 700), display: 'flex', alignItems: 'center', gap: 24, fontSize: 34}}>
            <span style={{width: 24, height: 24, borderRadius: '50%', background: color as string}} />
            {t}
          </Rise>
        ))}
      </Pane>
    ))}
  </>
);

const End: Page = ({theme}) => (
  <>
    <Inflate text="톡." delay={14} step={6} font={F.deco} weight={400} size={380} color={theme.primary} style={{...abs(0, 250, 1920), justifyContent: 'center'}} />
    <Rise delay={32} style={{...abs(0, 790, 1920), textAlign: 'center', fontSize: 48, fontWeight: 700}}>that is bangul. read BANGUL.md for every value.</Rise>
    <Rise delay={42} style={{...abs(0, 866, 1920), textAlign: 'center', fontSize: 30, color: theme.inkSoft}}>an art concept by Panda</Rise>
  </>
);

export const PAGES: Page[] = [Cover, Idea, Rules, Color, Themes, Type, Shape, Depth, Components, Voice, Dos, End];

/** One page, revealed by a circle that blows up from a corner. */
const Slide: React.FC<{props: BangulProps; i: number}> = ({props, i}) => {
  const theme = useTheme(props);
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const Page = PAGES[i];
  const r = i === 0 ? 150 : interpolate(frame, [0, WIPE], [0, 150], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const from = i % 2 ? '100% 100%' : '0% 100%';
  const hero = i === 0 || i === PAGES.length - 1;
  // words come first: only fizz may cross the headline (top left) or the cover title (bottom left)
  const bubbles = drift(frame + i * 200, fps, 16 / 9, hero ? 18 : 9, 'guide', hero ? 1.4 : 0.8).filter((b) => {
    if (b.r < 0.02) return true;
    const x = b.x / (16 / 9);
    if (i === 0) return !(x < 0.82 && b.y < 0.55 + b.r);
    if (i === PAGES.length - 1) return x < 0.2 || x > 0.8;
    return !(x < 0.7 && b.y > 0.72 - b.r);
  });
  return (
    <AbsoluteFill style={{clipPath: `circle(${r}% at ${from})`}}>
      <Stage theme={theme} caustics={props.caustics} bubbles={bubbles}>
        <Page theme={theme} />
      </Stage>
      {r < 149 && <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at ${from}, transparent ${r * 0.9}%, ${theme.primary} ${r}%, transparent ${r}%)`, opacity: 0.5}} />}
    </AbsoluteFill>
  );
};

export const BangulGuide: React.FC<BangulProps> = (props) => (
  <AbsoluteFill>
    {PAGES.map((_, i) => (
      <Sequence key={i} from={i * SLIDE} durationInFrames={i === PAGES.length - 1 ? SLIDE : SLIDE + WIPE}>
        <Slide props={props} i={i} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
