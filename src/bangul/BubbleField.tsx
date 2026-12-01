import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {continueRender, delayRender, useVideoConfig} from 'remotion';
import '../../bangul/examples/bubbles.js';
import {F, T, Theme, fontsReady} from './theme';

declare global {
  interface Window {
    bangulShaders: {MAX: number; VS: string; FS: string};
  }
}

/** x and y in units of the frame height, y grows upwards. */
export type Bubble = {x: number; y: number; r: number; seed: number; vx?: number; vy?: number; wobble?: number};

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number];
const alpha = (a: number) => Math.round(a * 255).toString(16).padStart(2, '0');

const setup = (canvas: HTMLCanvasElement) => {
  const gl = canvas.getContext('webgl', {antialias: false, preserveDrawingBuffer: true});
  if (!gl) throw new Error('WebGL is not available. Render with --gl=angle (or --gl=swangle).');
  const {VS, FS} = window.bangulShaders;
  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? 'link');
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  return {gl, U: (n: string) => gl.getUniformLocation(prog, n), bg: document.createElement('canvas'), painted: ''};
};

/** The Bangul engine drawn frame by frame: same shader as the web showcase. */
type FieldProps = {
  theme: Theme;
  time: number;
  bubbles: Bubble[];
  /** opacity of the big Hangul word behind the bubbles */
  word?: number;
  text?: string;
  /** word height as a share of the frame, and its centre */
  textSize?: number;
  textX?: number;
  textY?: number;
  caustics?: boolean;
};
export const BubbleField: React.FC<FieldProps> = ({theme, time, bubbles, word = 0, text = '방울.', textSize = 0.52, textX = 0.5, textY = 0.48, caustics = true}) => {
  const {width, height} = useVideoConfig();
  const ref = useRef<HTMLCanvasElement>(null);
  const state = useRef<ReturnType<typeof setup> | null>(null);
  const [ready, setReady] = useState(false);
  const [handle] = useState(() => delayRender('bangul fonts'));

  useEffect(() => {
    fontsReady().then(() => setReady(true));
  }, []);

  useLayoutEffect(() => {
    const canvas = ref.current!;
    const s = (state.current ??= setup(canvas));
    const {gl, U, bg} = s;
    const key = [theme.dark, theme.primary, word.toFixed(2), text, textSize, textX, textY, ready].join();
    if (s.painted !== key) {
      s.painted = key;
      bg.width = width;
      bg.height = height;
      const ctx = bg.getContext('2d')!;
      ctx.fillStyle = theme.canvas;
      ctx.fillRect(0, 0, width, height);
      const blobs: [string, number, number, number, number][] = [
        [theme.primary, 0.12, 0.9, 0.55, theme.dark ? 0.17 : 0.53],
        [T.color.candyPink, 0.92, 0.08, 0.42, theme.dark ? 0.18 : 0.24],
        [T.color.candySoda, 0.55, 1, 0.38, theme.dark ? 0.14 : 0.22],
      ];
      blobs.forEach(([color, x, y, r, a]) => {
        const g = ctx.createRadialGradient(x * width, y * height, 0, x * width, y * height, r * width);
        g.addColorStop(0, color + alpha(a));
        g.addColorStop(1, color + '00');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      });
      if (word > 0) {
        ctx.globalAlpha = word;
        ctx.fillStyle = theme.ink;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `${height * textSize}px "${F.deco}"`;
        ctx.fillText(text, width * textX, height * textY);
        ctx.globalAlpha = 1;
      }
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bg);
    }
    const {MAX} = window.bangulShaders;
    const B = new Float32Array(MAX * 4);
    const S = new Float32Array(MAX * 4);
    bubbles.slice(0, MAX).forEach((b, i) => {
      B.set([b.x, b.y, b.r, b.seed], i * 4);
      S.set([b.wobble ?? 0.09, b.vx ?? 0, b.vy ?? 0, 0], i * 4);
    });
    gl.viewport(0, 0, width, height);
    gl.uniform2f(U('uRes'), width, height);
    gl.uniform1f(U('uT'), time);
    gl.uniform1f(U('uEven'), 1);
    gl.uniform1f(U('uCaustic'), caustics ? 1 : 0);
    gl.uniform1f(U('uDark'), theme.dark ? 1 : 0);
    (
      [
        ['uPrim', theme.primary],
        ['uPink', T.color.candyPink],
        ['uSoda', T.color.candySoda],
        ['uYuja', T.color.candyYuja],
        ['uInk', T.color.black],
        ['uWhite', T.color.white],
      ] as const
    ).forEach(([name, hex]) => gl.uniform3f(U(name), ...rgb(hex)));
    gl.uniform4fv(U('uB[0]'), B);
    gl.uniform4fv(U('uS[0]'), S);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (ready) continueRender(handle);
  });

  return <canvas ref={ref} width={width} height={height} style={{position: 'absolute', inset: 0}} />;
};
