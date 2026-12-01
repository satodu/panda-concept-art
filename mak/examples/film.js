/* Mak film engine: every [data-film] element is drawn as a soap membrane (WebGL 1, no dependencies).
   No fill and no blur: a membrane shows only through refraction, thin-film colour and the light it casts.
   data-foam    neighbours share walls (first 4 only)
   data-e       fixed thickness state: -1 thinning, 0 rest, 0.5 hover, 1 active
   data-burst   click tears the film open, then it grows back */
(function () {
  const MAX = 48;       // membranes on screen at once, the last one is the free bubble
  const VS = 'attribute vec2 a; void main(){ gl_Position = vec4(a,0.,1.); }';
  const FS = `
precision highp float;
uniform vec2 uRes; uniform float uDpr, uT, uDark, uEven, uCaustic; uniform sampler2D uBg; uniform vec3 uFilm;
uniform vec4 uR[${MAX}];  // centre x, y, half width, half height (CSS px)
uniform vec4 uP[${MAX}];  // seed, energy, wobble px, kind (0 off, 1 film, 2 foam, 3 lens)
uniform vec4 uC[${MAX}];  // click x, y, ripple age, burst progress

float shape(vec2 p, vec4 R, vec4 P){
  vec2 q = p - R.xy;
  float m = min(R.z, R.w);
  // uneven corners: each quadrant has its own roundness
  float k = q.x > 0. ? (q.y > 0. ? .0 : 1.7) : (q.y > 0. ? 3.1 : 4.6);
  float blend = smoothstep(-m * .5, m * .5, q.x) , blendY = smoothstep(-m * .5, m * .5, q.y);
  float rad = m * (.80 + .18 * mix(mix(sin(P.x + 4.6), sin(P.x * 2. + 1.7), blend), mix(sin(P.x * 3. + 3.1), sin(P.x * 5.), blend), blendY));
  rad = mix(rad, m * (P.w > 1.5 && P.w < 2.5 ? .82 : .995), uEven);
  vec2 d = abs(q) - R.zw + rad;
  float s = length(max(d, 0.)) + min(max(d.x, d.y), 0.) - rad;
  float a = atan(q.y / R.w, q.x / R.z + 1e-5);
  float w = .55 * sin(2. * a + uT * 1.5 + P.x) + .3 * sin(3. * a - uT * 2.2 + P.x * 2.1) + .15 * sin(5. * a + uT * 3.1 + P.x * 3.7);
  return s - P.z * w;
}
float cell(vec2 p, vec4 R, vec4 P){
  float d = shape(p, R, P);
  if (P.w > 1.5 && P.w < 2.5) {
    for (int j = 0; j < 4; j++) {
      vec4 O = uR[j], Q = uP[j];
      if (Q.w > 1.5 && Q.w < 2.5 && distance(O.xy, R.xy) > 1.) d = max(d, (d - shape(p, O, Q)) * .5);
    }
  }
  return d;
}
// reflected colour of a water film of the given thickness; zero thickness is black
vec3 interf(float nm){
  vec3 c = .5 - .5 * cos(16.7133 * nm / vec3(650., 540., 450.));
  return clamp(mix(vec3(dot(c, vec3(.333))), c, 1.3), 0., 1.);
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
void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  vec2 view = uRes / uDpr, off = vec2(0.);
  vec3 acc = vec3(0.); float T = 1.;
  for (int i = 0; i < ${MAX}; i++) {
    vec4 R = uR[i], P = uP[i], C = uC[i];
    if (P.w < .5) continue;
    vec2 q = p - R.xy;
    if (abs(q.x) > R.z + 44. || abs(q.y) > R.w + 56.) continue;
    float d = cell(p, R, P), e = P.y, m = min(R.z, R.w);
    float flow = sin(p.x * .021 + 2. * sin(p.y * .013 + uT * .4 + P.x) + uT * .3) * .67
               + sin(p.y * .034 - uT * .55 + 1.7 * sin(p.x * .017 + P.x)) * .33;
    float up = max(e, 0.);
    float nm = mix(uFilm.x, uFilm.y, clamp(up * 2., 0., 1.)) + (uFilm.z - uFilm.y) * clamp(up * 2. - 1., 0., 1.)
             + flow * (60. + 130. * up) + q.y / R.w * 70.;
    float thin = clamp(-e, 0., 1.);
    nm = mix(nm, max(0., flow * 230. + 40.), thin);
    vec3 ic = interf(nm);

    float hole = 0.;
    if (C.w > 0.) {
      float reach = length(R.zw) * 2.3 * C.w;
      float ang = atan(p.y - C.y, p.x - C.x);
      float edge = length(p - C.xy) - reach - 5. * sin(ang * 13. + P.x) - 3. * sin(ang * 29.);
      hole = 1. - smoothstep(-1.5, 1.5, edge);
      // the retracting rim beads into droplets
      float bead = smoothstep(7., 2., abs(edge - 4.)) * smoothstep(.1, .8, sin(ang * 31. + P.x) * .5 + .5 + .3 * sin(ang * 11.));
      bead *= step(d, 6.) * (1. - C.w * .5);
      vec3 bc = mix(ic, vec3(uDark), .25);
      acc = acc * (1. - bead) + bc * bead; T *= 1. - bead;
    }
    // caustic: the light this film throws below itself
    float dc = cell(p - vec2(5., 17.), R, P);
    float ca = exp(-pow((dc + 7.) / 5.5, 2.)) * smoothstep(-1., 5., d) * (1. - step(.001, C.w));
    if (ca > .003) {
      vec3 cc = interf(nm + 130.);
      if (uDark > .5) acc += cc * ca * .28;
      else { float a = ca * .38; acc = acc * (1. - a) + (cc * .6 + .4) * a; T *= 1. - a; }
    }
    float inside = (1. - smoothstep(-1., .8, d)) * (1. - hole);
    if (inside <= 0.) continue;

    vec2 g = vec2(cell(p + vec2(1., 0.), R, P) - d, cell(p + vec2(0., 1.), R, P) - d);
    g /= max(length(g), 1e-4);
    float bw = max(14., m * .6), s = max(-d, 0.), rim = 1. - clamp(s / bw, 0., 1.);

    off -= g * pow(rim, 2.6) * min(bw * 1.1, 50.) * inside;
    if (P.w > 2.5) off -= q * .24 * (1. - rim * .5) * inside;
    if (C.z >= 0.) {
      vec2 v = p - C.xy; float l = max(length(v), 1.), x = l - C.z * 420.;
      float wave = sin(x * .11) * exp(-x * x / 2600.) * exp(-C.z * 2.4);
      off += v / l * wave * 20. * inside;
      ic = mix(ic, interf(nm + wave * 260.), min(1., abs(wave) * 2.));
      up = max(up, abs(wave) * 1.4);
    }

    float a = clamp(.025 + pow(rim, 2.8) * .72 + up * .34 * (.65 + .35 * flow) + thin * .45, 0., .94) * inside;
    if (uDark > .5) { float k = a * (1. - thin * .3); acc = acc * (1. - thin * a * .8) + ic * k * .92; T *= 1. - a * (.1 + thin * .6); }
    else { vec3 lc = mix(ic * .94 + .06, ic * .5, thin); acc = acc * (1. - a * .86) + lc * a * .86; T *= 1. - a * .86; }

    float line = smoothstep(2.1, .2, abs(d + 1.4)) * (1. - hole) * .85;
    vec3 lc = uDark > .5 ? ic * .75 + .25 : ic * .42;
    acc = acc * (1. - line) + lc * line; T *= 1. - line;

    float f1 = pow(max(dot(g, vec2(-.55, -.835)), 0.), 7.);
    float f2 = pow(max(dot(g, vec2(.50, .866)), 0.), 12.);
    float c1 = smoothstep(.12, .04, abs(s / bw - .22)), c2 = smoothstep(.08, .02, abs(s / bw - .13));
    float spec = clamp(f1 * c1 + f2 * c2 * .65, 0., 1.) * inside;
    acc = acc * (1. - spec) + vec3(1.) * spec; T *= 1. - spec;
  }
  vec3 base = vec3(
    texture2D(uBg, (p + off * 1.16) / view).r,
    texture2D(uBg, (p + off) / view).g,
    texture2D(uBg, (p + off * .84) / view).b);
  if (uCaustic > .001) {
    // sampled through the same offset, so every membrane bends the light too
    vec2 uv = (p + off) / 620.;
    float t = uT * .32 + 23.;
    vec3 net = vec3(pool(uv + vec2(.004, 0.), t), pool(uv, t), pool(uv - vec2(.004, 0.), t));
    vec3 lit = uDark > .5
      ? base + net * vec3(.20, .62, .52)
      : mix(base * vec3(.84, .945, .955), vec3(1.), clamp(net * 1.25, 0., 1.));
    base = mix(base, lit, uCaustic);
  }
  gl_FragColor = vec4(base * T + acc, 1.);
}`;

  window.makFilm = function (canvas, opts = {}) {
    const gl = canvas.getContext('webgl', {antialias: false, preserveDrawingBuffer: true});
    if (!gl) { document.body.classList.add('no-webgl'); return {refresh() {}, setEven() {}, setCaustics() {}}; }
    const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n) => gl.getUniformLocation(prog, n);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const css = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
    const bg = document.createElement('canvas'), ctx = bg.getContext('2d');
    const all = [...document.querySelectorAll('[data-film]')];
    all.sort((a, b) => b.hasAttribute('data-foam') - a.hasAttribute('data-foam'));
    const items = all.map((el, i) => ({el, seed: 1.3 + i * 2.39, e: 0, hover: false, down: false, ripple: -9, ox: 0, oy: 0, burst: -1, grow: 1, gv: 0}));
    const lens = {x: innerWidth * .46, y: innerHeight * .3, vx: 0, vy: 0, tx: null, ty: null};
    let W = 0, H = 0, dpr = 1, time = 0, last = 0, even = opts.even ? 1 : 0, evenGoal = even, water = 1, waterGoal = 1;

    function paint() {
      bg.width = canvas.width; bg.height = canvas.height;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = css('--canvas'); ctx.fillRect(0, 0, W, H);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const size = Math.min(W * .46, H * .62);
      ctx.font = `${size}px "Jua", sans-serif`;
      ctx.fillStyle = css('--word'); ctx.fillText('투', W * .33, H * .42);
      ctx.fillStyle = css('--word-2'); ctx.fillText('명', W * .70, H * .62);
      // fine detail, so refraction has something to bend
      ctx.globalAlpha = .22; ctx.fillStyle = css('--ink'); ctx.font = '15px "Nanum Gothic Coding", monospace';
      const line = '투명한 막 · 비눗방울 · 보글보글 · 톡 · '.repeat(14);
      for (let y = 18, i = 0; y < H; y += 38, i++) ctx.fillText(line, W / 2 + (i % 5) * 37 - 74, y);
      ctx.globalAlpha = 1;
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bg);
    }
    function resize() {
      dpr = Math.min(devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(U('uRes'), canvas.width, canvas.height); gl.uniform1f(U('uDpr'), dpr);
      paint();
    }
    function refresh() {
      gl.uniform1f(U('uDark'), document.documentElement.dataset.theme === 'night' ? 1 : 0);
      gl.uniform3f(U('uFilm'), +css('--film-rest'), +css('--film-hover'), +css('--film-active'));
      paint();
    }

    items.forEach((it) => {
      const el = it.el;
      el.addEventListener('pointerenter', () => (it.hover = true));
      el.addEventListener('pointerleave', () => { it.hover = it.down = false; });
      el.addEventListener('focusin', () => (it.hover = true));
      el.addEventListener('focusout', () => (it.hover = false));
      el.addEventListener('pointerdown', () => (it.down = true));
      el.addEventListener('pointerup', () => (it.down = false));
      el.addEventListener('click', (ev) => {
        const r = el.getBoundingClientRect();
        // keyboard clicks carry no position: use the centre
        it.ox = ev.detail ? ev.clientX : r.left + r.width / 2; it.oy = ev.detail ? ev.clientY : r.top + r.height / 2;
        it.ripple = time; it.gv -= .7;
        const target = el.closest('[data-burst]');
        if (target) { const t = items.find((o) => o.el === target); if (t && t.burst < 0) { t.burst = 0; t.ox = it.ox; t.oy = it.oy; t.el.classList.add('gone'); } }
      });
    });
    addEventListener('pointermove', (e) => {
      const busy = e.target.closest && e.target.closest('[data-film]');
      lens.tx = busy ? null : e.clientX; lens.ty = busy ? null : e.clientY;
    });

    const R = new Float32Array(MAX * 4), P = new Float32Array(MAX * 4), C = new Float32Array(MAX * 4);
    function frame(now) {
      const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
      time += dt;
      even += (evenGoal - even) * Math.min(1, dt * 5);
      const wild = 1 - even;   // 1: irregular, 0: uniform
      R.fill(0); P.fill(0); C.fill(0);
      let n = 0;   // only what is on screen takes a slot
      items.forEach((it) => {
        const el = it.el, r = el.getBoundingClientRect();
        const on = el.getAttribute('aria-pressed') === 'true' || el.getAttribute('aria-checked') === 'true' || el.getAttribute('aria-expanded') === 'true' || el.getAttribute('aria-selected') === 'true';
        if (el.querySelector(':scope > input:focus')) it.hover = true;
        const fixed = el.dataset.e;
        const goal = fixed !== undefined ? +fixed + (it.hover ? .2 : 0) : it.down ? 1 : on ? .85 : it.hover ? .55 : 0;
        it.e += (goal - it.e) * Math.min(1, dt * 7);
        if (it.burst >= 0) {
          it.burst += dt;
          if (it.burst > 2.1) { it.burst = -1; it.grow = .05; it.gv = 0; it.ripple = -9; el.classList.remove('gone'); }
        }
        // jelly spring toward full size
        it.gv += (1 - it.grow) * dt * 130; it.gv *= Math.exp(-dt * 8); it.grow += it.gv * dt;
        const vis = r.width > 4 && r.bottom > -60 && r.top < H + 60 && it.burst < .75 && getComputedStyle(el).visibility !== 'hidden';
        if (!vis || n >= MAX - 1) return;
        const i = n++;
        const hw = r.width / 2 * it.grow, hh = r.height / 2 * it.grow, foam = el.hasAttribute('data-foam');
        R.set([r.left + r.width / 2, r.top + r.height / 2, hw, hh], i * 4);
        P.set([it.seed, it.e, Math.min(7, Math.min(hw, hh) * .055) * (1 + (it.hover ? .5 : 0)) * wild, foam ? 2 : 1], i * 4);
        const age = time - it.ripple;
        C.set([it.ox, it.oy, age < 1.5 ? age : -1, it.burst > 0 ? it.burst / .75 : 0], i * 4);
      });
      // the free bubble: follows the pointer over empty space, drifts otherwise
      const tx = lens.tx ?? W * (.46 + .13 * Math.sin(time * .23)), ty = lens.ty ?? H * (.3 + .1 * Math.sin(time * .37));
      lens.vx += (tx - lens.x) * dt * 22; lens.vy += (ty - lens.y) * dt * 22;
      lens.vx *= Math.exp(-dt * 5); lens.vy *= Math.exp(-dt * 5);
      lens.x += lens.vx * dt; lens.y += lens.vy * dt;
      const sp = Math.hypot(lens.vx, lens.vy), size = Math.max(46, Math.min(W, H) * .085), st = Math.min(.25, sp / 2600) * wild;
      const horiz = Math.abs(lens.vx) / (sp || 1);
      const L = (MAX - 1) * 4;
      R.set([lens.x, lens.y, size * (1 + st * (horiz - .5)), size * (1 + st * (.5 - horiz))], L);
      P.set([4.2, .08, (6 + Math.min(12, sp * .012)) * wild, 3], L);
      C.set([0, 0, -1, 0], L);
      gl.uniform1f(U('uT'), still ? 0 : time * (+css('--film-flow') || 1));
      gl.uniform1f(U('uEven'), even);
      water += (waterGoal - water) * Math.min(1, dt * 4);
      gl.uniform1f(U('uCaustic'), water);
      gl.uniform4fv(U('uR[0]'), R); gl.uniform4fv(U('uP[0]'), P); gl.uniform4fv(U('uC[0]'), C);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      requestAnimationFrame(frame);
    }
    resize(); refresh();
    addEventListener('resize', resize);
    document.fonts.load('100px "Jua"', '투명').then(refresh);
    requestAnimationFrame(frame);
    return {refresh, setEven: (on) => (evenGoal = on ? 1 : 0), setCaustics: (on) => (waterGoal = on ? 1 : 0)};
  };
})();
