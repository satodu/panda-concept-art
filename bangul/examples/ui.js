/* Bangul behaviour: a jelly squash on click, a few bubbles only when something is marked, fizzy slider, bubble select. No dependencies. */
(function () {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const rnd = (a, b) => a + Math.random() * (b - a);
  const spring = 'cubic-bezier(0.34,1.56,0.64,1)';

  function spawn(cls, x, y, size, frames, timing) {
    const el = document.createElement('span');
    el.className = cls;
    el.setAttribute('aria-hidden', 'true');
    el.style.cssText = `left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;height:${size}px`;
    document.body.appendChild(el);
    el.animate(frames, Object.assign({fill: 'forwards'}, timing)).onfinish = () => el.remove();
  }
  /* little bubbles leaving (x, y); reach is how far they travel */
  function burst(x, y, {count = 7, reach = 46, size = 14, lift = 22} = {}) {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * 6.283 + rnd(-.3, .3), d = reach * rnd(.6, 1.25), dx = Math.cos(a) * d, dy = Math.sin(a) * d;
      spawn('fx-bubble', x, y, size * rnd(.5, 1.35), [
        {translate: '0 0', scale: .2, opacity: 1},
        {translate: `${dx}px ${dy}px`, scale: 1, opacity: 1, offset: .6},
        {translate: `${dx * 1.15}px ${dy - lift}px`, scale: 1.35, opacity: 0},
      ], {duration: rnd(520, 820), easing: 'cubic-bezier(.2,.8,.3,1)'});
    }
  }
  function ring(x, y, size) {
    spawn('fx-ring', x, y, size, [{scale: .4, opacity: .7}, {scale: 1.6, opacity: 0}], {duration: 420, easing: 'ease-out'});
  }
  const jelly = (el) => el.animate([{scale: '1'}, {scale: '.86 1.12'}, {scale: '1.14 .9'}, {scale: '.96 1.04'}, {scale: '1'}], {duration: 480, easing: 'ease-out'});

  const PRESS = '.btn, .chip, .check, .day, .swatch, .toggle, .sign, .jogakbo > div, .bubble, .select__trigger, .select__menu [role="option"]';
  document.addEventListener('click', (e) => {
    const el = e.target.closest(PRESS);
    if (!el || calm.matches) return;
    // measured now: the element may be hidden by its own handler
    const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const x = e.detail ? e.clientX : cx, y = e.detail ? e.clientY : cy;
    // read the state after the other handlers have changed it
    setTimeout(() => {
      // only checkbox, radio and switch let bubbles out; everything else stays quiet
      if (el.matches('[role="checkbox"], [role="radio"], [role="switch"]') && el.getAttribute('aria-checked') === 'true') {
        burst(cx, cy, {count: 6, reach: Math.max(r.width, r.height) * .4 + 14, size: 11, lift: 14});
      } else ring(x, y, 30);
      jelly(el);
    }, 0);
  }, true);

  /* slider: the value floats in a bubble and the handle gives off fizz while it moves */
  document.querySelectorAll('.range').forEach((range) => {
    const input = range.querySelector('input'), out = range.querySelector('output');
    let last = 0;
    input.addEventListener('input', (e) => {
      const f = (input.value - input.min) / ((input.max || 100) - input.min);
      range.style.setProperty('--f', f);
      out.textContent = input.value;
      if (calm.matches || e.timeStamp - last < 70) return;
      last = e.timeStamp;
      const r = input.getBoundingClientRect(), t = parseFloat(getComputedStyle(range).getPropertyValue('--thumb'));
      burst(r.left + t / 2 + (r.width - t) * f, r.top + r.height / 2 - t / 3, {count: 1, reach: 14, size: t * .38, lift: 34});
    });
  });

  /* select */
  document.querySelectorAll('.select').forEach((root) => {
    const trigger = root.querySelector('.select__trigger'), menu = root.querySelector('.select__menu');
    const options = [...menu.querySelectorAll('[role="option"]')];
    const open = (on) => {
      menu.hidden = !on; trigger.setAttribute('aria-expanded', on);
      if (on) (options.find((o) => o.getAttribute('aria-selected') === 'true') || options[0]).focus({preventScroll: true});
    };
    const choose = (o) => {
      options.forEach((p) => p.setAttribute('aria-selected', p === o));
      trigger.querySelector('span').textContent = o.textContent.trim();
      root.style.setProperty('--c', o.style.getPropertyValue('--c'));
      open(false); trigger.focus({preventScroll: true});
    };
    trigger.addEventListener('click', () => open(menu.hidden));
    trigger.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(true); } });
    options.forEach((o, i) => {
      o.tabIndex = -1; o.style.setProperty('--i', i);
      o.addEventListener('click', () => choose(o));
      o.addEventListener('keydown', (e) => {
        const step = {ArrowDown: 1, ArrowUp: -1}[e.key];
        if (step) { e.preventDefault(); options[(i + step + options.length) % options.length].focus(); }
        else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); o.click(); }
        else if (e.key === 'Escape') { open(false); trigger.focus(); }
        else if (e.key === 'Tab') open(false);
      });
    });
    document.addEventListener('pointerdown', (e) => { if (!root.contains(e.target)) open(false); });
  });
})();
