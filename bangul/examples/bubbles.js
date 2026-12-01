/* Bangul bubble engine: irregular, wobbling, merging soap bubbles (WebGL 1, no dependencies).
   const fx = bangulBubbles(canvas, {word: '방울.', onPop: (x, y, word) => {}});
   Click a bubble to pop it. Press on empty space and hold to blow a new one.
   fx.refresh() re-reads the CSS color variables. */
(function () {
  const MAX = 28;
  const VS = 'attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }';
  const FS = `
precision highp float;
uniform vec2 uRes; uniform float uT, uEven, uCaustic, uDark; uniform sampler2D uBg;
uniform vec4 uB[${MAX}];   // x, y, radius, seed
uniform vec4 uS[${MAX}];   // wobble amplitude, vx, vy, unused
uniform vec3 uPrim, uPink, uSoda, uYuja, uInk, uWhite;

// signed distance to the merged bubbles. x: distance, y: local radius, z: local seed
vec3 field(vec2 p){
  float d = 10., R = .1, S = 0.;
  for (int i = 0; i < ${MAX}; i++) {
    vec4 b = uB[i]; if (b.z <= 0.) continue;
    vec4 s = uS[i];
    vec2 q = p - b.xy;
    float l = length(q), di;
    if (l > b.z * 1.7 + .08) di = l - b.z * 1.4;
    else {
      float sp = length(s.yz);
      if (sp > .001) { vec2 v = s.yz / sp; float k = min(sp * .9, .22) * (1. - uEven); q -= v * dot(q, v) * k / (1. + k); q += vec2(-v.y, v.x) * dot(q, vec2(-v.y, v.x)) * k * .6; l = length(q); }
      float a = atan(q.y, q.x + 1e-5), t = uT, e = b.w;
      float w = .55 * sin(2. * a + t * (1.3 + fract(e) * .9) + e)
              + .30 * sin(3. * a - t * (1.9 + fract(e * 1.7)) + e * 2.1)
              + .15 * sin(5. * a + t * 2.7 + e * 3.7);
      di = l - b.z * (1. + s.x * w * (1. - uEven));
    }
    float k = .034, h = clamp(.5 + .5 * (d - di) / k, 0., 1.);
    d = mix(d, di, h) - k * h * (1. - h);
    R = mix(R, b.z, h); S = mix(S, b.w, h);
  }
  return vec3(d, R, S);
}
vec3 film(float x){
  x = fract(x) * 4.;
  vec3 c = mix(uPrim, uSoda, smoothstep(0., 1., x));
  c = mix(c, uPink, smoothstep(1., 2., x));
  c = mix(c, uYuja, smoothstep(2., 3., x));
  return mix(c, uPrim, smoothstep(3., 4., x));
}
// light net on the floor of a pool
float pool(vec2 uv, float t){
  vec2 p = mod(uv * 6.28318, 6.28318) - 250., i = p;
  float c = 1.;
  for (int n = 0; n < 4; n++) {
    float tt = t * (1. - 3.5 / float(n + 1));
    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1. / length(vec2(p.x / (sin(i.x + tt) / .005), p.y / (cos(i.y + tt) / .005)));
  }
  return clamp(pow(abs(1.17 - pow(c / 4., 1.4)), 7.), 0., 1.);
}
// background plus caustics, so every bubble bends the light too
vec3 bg(vec2 p){
  vec3 c = texture2D(uBg, clamp(p * vec2(uRes.y / uRes.x, 1.), 0., 1.)).rgb;
  if (uCaustic < .001) return c;
  float net = pool(p * 1.25, uT * .32 + 23.);
  float lum = dot(c, vec3(.333));
  // the big word stays solid: dark ink by day, light ink by night
  if (uDark > .5) return c + uPrim * net * .24 * uCaustic * (1. - smoothstep(.4, .75, lum));
  return mix(c, mix(c * vec3(.90, .955, .95), vec3(1.), clamp(net * 1.25, 0., 1.)), uCaustic * smoothstep(.15, .7, lum));
}

void main(){
  vec2 p = gl_FragCoord.xy / uRes.y;
  float px = 1.5 / uRes.y;
  vec3 f = field(p);
  vec3 col = bg(p);
  // coloured light cast under each bubble
  float sh = field(p + vec2(-.012, .034)).x;
  float cast_ = (1. - smoothstep(-.02, .05, sh)) * smoothstep(0., px, f.x);
  if (uDark > .5) col += uPrim * cast_ * .13;
  else col = mix(col, col * mix(vec3(1.), uPrim, .75), cast_ * .55);
  if (f.x < px) {
    float e = .0025;
    vec2 g = vec2(field(p + vec2(e, 0.)).x - f.x, field(p + vec2(0., e)).x - f.x);
    g /= max(length(g), 1e-5);
    float depth = clamp(-f.x / f.y, 0., 1.);
    float rim = 1. - depth;
    float nz = sqrt(max(0., 1. - rim * rim));
    vec3 n = normalize(vec3(g * rim, nz + .001));
    // lens: magnifies what is behind, splits colour near the edge
    vec2 off = -n.xy * f.y * .55 * (1.1 - nz);
    vec3 c = vec3(bg(p + off * 1.12).r, bg(p + off).g, bg(p + off * .88).b);
    float swirl = sin(p.x * 11. + uT * .5 + f.z) * sin(p.y * 13. - uT * .4 + f.z * 2.) + .5 * sin((p.x + p.y) * 23. + uT * .7);
    vec3 iri = film(rim * .9 + swirl * .22 + f.z * .13 + uT * .025);
    c *= mix(vec3(1.), uPrim, .22);
    c += uPrim * .07 * uDark;
    c = mix(c, uPrim, pow(rim, 2.2) * .8);
    c = mix(c, iri, smoothstep(.45, .98, rim) * .85 + .07);
    // thin skin, so the shape reads on a light canvas
    c = mix(c, mix(uPrim, uInk, .42), smoothstep(.9, 1., rim) * .7);
    // wet highlights: one big, one small, one reflected arc
    float s1 = dot(n, normalize(vec3(-.52, .62, .58)));
    float s2 = dot(n, normalize(vec3(-.70, .22, .68)));
    float s3 = dot(n, normalize(vec3(.55, -.70, .45)));
    c = mix(c, uWhite, smoothstep(.945, .968, s1));
    c = mix(c, uWhite, smoothstep(.985, .993, s2));
    c = mix(c, uWhite, smoothstep(.90, .995, s3) * .65);
    col = mix(c, col, smoothstep(-px, px, f.x));
  }
  gl_FragColor = vec4(col, 1.);
}`;

  window.bangulShaders = {MAX, VS, FS};   // reused by the Remotion video (src/bangul)

  window.bangulBubbles = function (canvas, opts = {}) {
    const gl = canvas.getContext('webgl', {antialias: false, preserveDrawingBuffer: true});
    if (!gl) { canvas.dataset.fallback = ''; return {refresh() {}, setEven() {}, setCaustics() {}}; }
    const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n) => gl.getUniformLocation(prog, n);
    const uRes = U('uRes'), uT = U('uT'), uB = U('uB[0]'), uS = U('uS[0]');
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bgCanvas = document.createElement('canvas'), ctx = bgCanvas.getContext('2d');
    let aspect = 1.6, seedN = 7, bubbles = [], visible = true, last = 0, time = 0, grow = null;
    let even = opts.even ? 1 : 0, evenGoal = even, water = 1, waterGoal = 1;
    const mouse = {x: -9, y: -9};
    const rnd = () => { const x = Math.sin(++seedN * 127.1) * 43758.5453; return x - Math.floor(x); };
    const css = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();

    function make(x, y, r, extra) {
      return Object.assign({x, y, r, cur: r, seed: rnd() * 40, amp: .09, kick: 0, vx: (rnd() - .5) * .03, vy: .012 + rnd() * .035, life: Infinity}, extra);
    }
    function populate() {
      // composed start: a hero bubble, a few mid ones, then fizz
      const hero = [[.87, .27, .19], [.89, .76, .09], [.52, .17, .095], [.20, .76, .08], [.09, .34, .12], [.68, .86, .06], [.40, .85, .045]];
      bubbles = hero.map(([x, y, r]) => make(x * aspect, y, r, {vy: .006 + rnd() * .014}));
      for (let i = 0; i < 11; i++) bubbles.push(make(rnd() * aspect, rnd(), .012 + rnd() * .028));
    }
    function paintBg() {
      const w = canvas.width, h = canvas.height;
      bgCanvas.width = w; bgCanvas.height = h;
      ctx.fillStyle = css('--color-canvas'); ctx.fillRect(0, 0, w, h);
      const dark = document.documentElement.dataset.theme === 'dark';
      [['--color-primary', .12, .9, .55, dark ? '2b' : '88'], ['--color-candy-pink', .92, .08, .42, dark ? '2e' : '3d'], ['--color-candy-soda', .55, 1, .38, dark ? '24' : '38']].forEach(([v, x, y, r, a]) => {
        const g = ctx.createRadialGradient(x * w, y * h, 0, x * w, y * h, r * w);
        g.addColorStop(0, css(v) + a); g.addColorStop(1, css(v) + '00');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      });
      const word = opts.word || '방울.';
      ctx.fillStyle = css('--color-ink'); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = '100px "Bagel Fat One", sans-serif';
      const size = Math.min(100 * w * .74 / ctx.measureText(word).width, h * .55);
      ctx.font = `${size}px "Bagel Fat One", sans-serif`;
      ctx.fillText(word, w / 2, h * .48);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bgCanvas);
    }
    function colors() {
      gl.uniform1f(U('uDark'), document.documentElement.dataset.theme === 'dark' ? 1 : 0);
      [['uPrim', '--color-primary'], ['uPink', '--color-candy-pink'], ['uSoda', '--color-candy-soda'], ['uYuja', '--color-candy-yuja'], ['uInk', '--color-black'], ['uWhite', '--color-white']].forEach(([u, v]) => {
        const n = parseInt(css(v).slice(1), 16);
        gl.uniform3f(U(u), (n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255);
      });
    }
    function resize() {
      const dpr = Math.min(devicePixelRatio || 1, 1.5), r = canvas.getBoundingClientRect();
      const old = aspect;
      canvas.width = Math.max(1, Math.round(r.width * dpr)); canvas.height = Math.max(1, Math.round(r.height * dpr));
      aspect = canvas.width / canvas.height;
      bubbles.forEach((b) => (b.x *= aspect / old));
      gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(uRes, canvas.width, canvas.height);
      paintBg();
    }
    function pop(i, e) {
      const b = bubbles[i];
      bubbles.splice(i, 1);
      const n = Math.min(9, MAX - bubbles.length);
      for (let k = 0; k < n; k++) {
        const a = (k / n) * 6.283 + rnd(), v = .22 + rnd() * .3;
        bubbles.push(make(b.x + Math.cos(a) * b.cur * .7, b.y + Math.sin(a) * b.cur * .7, b.cur * (.1 + rnd() * .16), {vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: .5 + rnd() * .6, amp: .2}));
      }
      bubbles.forEach((o) => { if (Math.hypot(o.x - b.x, o.y - b.y) < b.cur * 2.5) o.kick = .12; });
      if (opts.onPop) opts.onPop(e.clientX, e.clientY, b.cur > .09 ? '펑' : '톡');
    }
    function step(dt) {
      if (grow) { grow.r = Math.min(.2, grow.r + dt * .09); grow.kick = .07; }
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        b.cur += (b.r - b.cur) * Math.min(1, dt * 12);
        b.kick *= Math.exp(-dt * 1.8);
        if (b === grow) continue;
        if (b.life !== Infinity) {
          b.life -= dt; b.vx *= Math.exp(-dt * 2.6); b.vy *= Math.exp(-dt * 2.6);
          if (b.life < .3) b.r *= Math.exp(-dt * 9);
          if (b.life <= 0) { bubbles.splice(i, 1); continue; }
        } else {
          const dx = b.x - mouse.x, dy = b.y - mouse.y, d = Math.hypot(dx, dy) || 1, reach = b.cur + .09;
          if (d < reach) { const f = (reach - d) * dt * 3.5 / d; b.vx += dx * f; b.vy += dy * f; b.kick = Math.max(b.kick, .06); }
          const drift = Math.sin(time * .6 + b.seed) * .014, lift = .012 + .0009 / b.r;
          b.vx += (drift - b.vx) * dt * .8; b.vy += (lift - b.vy) * dt * .8;
          if (b.y - b.cur * 1.5 > 1) { b.y = -b.cur * 1.5; b.x = rnd() * aspect; }
          if (b.x < -b.cur) b.x = aspect + b.cur; else if (b.x > aspect + b.cur) b.x = -b.cur;
        }
        b.x += b.vx * dt; b.y += b.vy * dt;
      }
      // keep the fizz coming
      if (bubbles.length < 16 && rnd() < dt * 2) bubbles.push(make(rnd() * aspect, -.06, .012 + rnd() * .05));
    }
    const B = new Float32Array(MAX * 4), S = new Float32Array(MAX * 4);
    function draw() {
      B.fill(0); S.fill(0);
      bubbles.slice(0, MAX).forEach((b, i) => { B.set([b.x, b.y, b.cur, b.seed], i * 4); S.set([b.amp + b.kick, b.vx, b.vy, 0], i * 4); });
      gl.uniform1f(U('uEven'), even); gl.uniform1f(U('uCaustic'), water);
      gl.uniform1f(uT, time); gl.uniform4fv(uB, B); gl.uniform4fv(uS, S);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function frame(now) {
      const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
      const ease = Math.min(1, dt * 5);
      even += (evenGoal - even) * ease; water += (waterGoal - water) * ease;
      if (visible && !still) { time += dt; step(dt); draw(); }
      requestAnimationFrame(frame);
    }
    const at = (e) => { const r = canvas.getBoundingClientRect(); return {x: (e.clientX - r.left) / r.height, y: 1 - (e.clientY - r.top) / r.height}; };
    canvas.addEventListener('pointermove', (e) => { const m = at(e); Object.assign(mouse, m); if (grow) Object.assign(grow, m); });
    canvas.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9; });
    canvas.addEventListener('pointerdown', (e) => {
      const m = at(e);
      let hit = -1;
      bubbles.forEach((b, i) => { if (Math.hypot(b.x - m.x, b.y - m.y) < b.cur) hit = i; });
      if (hit >= 0) pop(hit, e);
      else { if (bubbles.length >= MAX) bubbles.shift(); grow = make(m.x, m.y, .025, {cur: .002, vx: 0, vy: 0}); bubbles.push(grow); canvas.setPointerCapture(e.pointerId); }
      if (still) { step(.2); draw(); }
    });
    const release = () => { if (grow) { grow.kick = .16; grow = null; if (still) { step(.2); draw(); } } };
    canvas.addEventListener('pointerup', release); canvas.addEventListener('pointercancel', release);

    const refresh = () => { colors(); paintBg(); draw(); };
    resize(); populate(); colors(); draw();
    new ResizeObserver(() => { resize(); draw(); }).observe(canvas);
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);
    document.fonts.load('100px "Bagel Fat One"', opts.word || '방울.').then(refresh);
    requestAnimationFrame(frame);
    // with reduced motion nothing eases: jump to the new state and redraw
    const set = (apply) => { apply(); if (still) { even = evenGoal; water = waterGoal; draw(); } };
    return {refresh, setEven: (on) => set(() => (evenGoal = on ? 1 : 0)), setCaustics: (on) => set(() => (waterGoal = on ? 1 : 0))};
  };
})();
