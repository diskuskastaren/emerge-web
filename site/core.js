/* Shared behaviour for all three versions: pages, app screens, download button, FAQ and reveals.
   Movement is built on Motion (motion.dev). Everything is readable without it. */
window.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
window.$ = (s, r = document) => r.querySelector(s);
window.$$ = (s, r = document) => [...r.querySelectorAll(s)];
window.clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
window.ramp = (v, a, b) => clamp((v - a) / (b - a));
window.lerp = (a, b, t) => a + (b - a) * t;
window.EASE = [.22, 1, .36, 1];
window.mixHex = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), t)).toString(16).padStart(2, '0')).join('');
window.along = (stops, p) => { for (let i = 1; i < stops.length; i++) if (p <= stops[i][0]) { const [a, x] = stops[i - 1], [b, y] = stops[i], t = ramp(p, a, b); return typeof x === 'string' ? mixHex(x, y, t) : lerp(x, y, t); } return stops.at(-1)[1]; };
// How far an element has travelled through the window: 0 when its top meets the bottom edge, 1 when its bottom leaves the top
window.travel = el => { const r = el.getBoundingClientRect(); return clamp((innerHeight - r.top) / (innerHeight + r.height)); };
// How far a tall section with a sticky child has been scrolled
window.pinned = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); };

// App screens. <div class="ph" data-s="habits" data-alt="..."> becomes an iPhone showing the real screenshot.
window.shot = (s, alt = '') => `<img src="/site/img/s/${s}.webp" alt="${alt}" width="900" height="1957" decoding="async" draggable="false">`;
window.fillPhones = (root = document) => $$('.ph[data-s]:empty', root).forEach(p => { p.innerHTML = `<div class="ph-s">${p.dataset.s.split(' ').map((s, i) => shot(s, i ? '' : p.dataset.alt || '')).join('')}</div>`; });
window.showScreen = (ph, i) => $$('img', ph).forEach((m, k) => m.classList.toggle('on', k === i));

window.splitWords = el => {
  const walk = n => { if (n.nodeType === 3) { const f = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach(w => { if (!w.trim()) return f.append(w ? ' ' : ''); const o = document.createElement('span'), i = document.createElement('span'); o.className = 'wd'; i.textContent = w; o.append(i); f.append(o); }); n.replaceWith(f); } else if (n.nodeName !== 'BR') [...n.childNodes].forEach(walk); };
  [...el.childNodes].forEach(walk); return $$('.wd>span', el);
};

// The App Store link. Empty until the launch, when tools/launch.py fills it in.
const STORE = '';
const scrollers = [];
window.onRoll = (page, fn) => scrollers.push([page, fn]); // runs fn while that page is showing and the window scrolls
window.Site = ({ pages = {}, swap, titles = {} }) => {
  const { animate, inView, stagger, press } = Motion, seen = new Set(), names = $$('[data-page]').map(p => p.dataset.page);
  let now = null;
  $$('[data-store]').forEach(a => { a.href = STORE && (names.includes('download') || !a.matches('.get')) ? STORE : window.REAL ? '/download' : '#download'; a.classList.add('store'); a.innerHTML = `${APPLE}<span>${a.dataset.store || 'Download on the App Store'}</span>`; });
  fillPhones();
  $$('[data-faq]').forEach(box => {
    $$('details', box).forEach(d => { const s = $('summary', d), b = $('.an', d); s.addEventListener('click', e => { if (calm) return; e.preventDefault(); const open = !d.classList.contains('open'); d.classList.toggle('open', open); if (open) { d.open = true; animate(b, { height: [0, b.scrollHeight], opacity: [0, 1] }, { duration: .45, ease: EASE }).then(() => b.style.height = ''); } else animate(b, { height: [b.offsetHeight, 0], opacity: 0 }, { duration: .32, ease: EASE }).then(() => { d.open = false; b.style.height = ''; }); }); });
  });

  // Reveals: headings rise out of their own line, other blocks fade up a short way
  const arm = root => {
    if (calm) return;
    $$('[data-split]', root).forEach(el => { const w = splitWords(el); w.forEach(s => s.style.transform = 'translateY(110%)'); inView(el, () => { animate(w, { transform: ['translateY(110%)', 'translateY(0%)'] }, { duration: .95, delay: stagger(.045, { startDelay: +el.dataset.split || 0 }), ease: EASE }); }, { amount: .25 }); });
    $$('[data-rise]', root).forEach(el => { const k = el.dataset.rise === 'kids' ? [...el.children] : [el]; k.forEach(x => x.style.opacity = 0); inView(el, () => { animate(k, { opacity: [0, 1], y: [26, 0] }, { duration: .9, delay: stagger(.07, { startDelay: +el.dataset.after || 0 }), ease: EASE }).then(() => k.forEach(x => x.style.transform = '')); }, { amount: .12 }); });
  };
  let queued = false;
  const roll = () => { queued = false; scrollers.forEach(([p, f]) => (p === '*' || p === now) && f()); };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(roll); } }, { passive: true });
  addEventListener('resize', roll);

  const open = (name, spot) => {
    $$('[data-page]').forEach(p => p.hidden = p.dataset.page !== name);
    now = name; document.body.dataset.now = name; if (!window.REAL) document.title = titles[name] ? titles[name] + ' - emerge' : 'Emerge - Quit Porn Forever';
    if (!window.REAL) $$('nav a[href^="#"], footer a[href^="#"]').forEach(a => a.getAttribute('href') === '#' + ($(`[data-page=${name}]`).dataset.under || name) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    const root = $(`[data-page="${name}"]`);
    scrollTo({ top: 0, behavior: 'instant' });
    if (!seen.has(name)) { seen.add(name); arm(root); pages[name]?.(root); }
    if (spot) spot.scrollIntoView({ behavior: 'instant' });
    roll();
    return root;
  };
  const go = async first => {
    const h = location.hash.slice(1); let spot = h && !names.includes(h) ? document.getElementById(h) : null; const page = names.includes(h) ? h : spot?.closest('[data-page]')?.dataset.page || names[0];
    if (spot) spot = window.reveal?.(spot) || spot; // Support shows one category at a time and picks the right one first
    if (spot?.matches('details')) { spot.open = true; spot.classList.add('open'); }
    document.body.classList.remove('menu'); $('.burger')?.setAttribute('aria-expanded', 'false');
    if (first) return open(page, spot);
    if (page === now) return spot ? spot.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }) : scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
    if (calm || !swap) return open(page, spot);
    let done = null; const go = () => done ??= open(page, spot); try { await swap(go, page); } finally { go(); }
  };
  addEventListener('hashchange', () => go());
  // Pressing a link to the page you are on still takes you to its top
  document.addEventListener('click', e => { const get = e.target.closest('a[data-store]'); if (get && !STORE && (now === 'download' || !get.classList.contains('get'))) { e.preventDefault(); return notifyMe('iphone'); } const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); go(); } });
  $('.burger')?.addEventListener('click', e => { const on = document.body.classList.toggle('menu'); e.currentTarget.setAttribute('aria-expanded', on); if (on && !calm) animate('.links a', { opacity: [0, 1], y: [24, 0] }, { duration: .6, delay: stagger(.05), ease: EASE }); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { document.body.classList.remove('menu'); $('.burger')?.setAttribute('aria-expanded', 'false'); } });
  $$('[data-tell]').forEach(a => { a.setAttribute('role', 'button'); a.addEventListener('click', e => { e.preventDefault(); notifyMe('android'); }); a.addEventListener('keydown', e => { if (e.key === ' ') { e.preventDefault(); notifyMe('android'); } }); });
  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(b.dataset.copy); note('Email address copied'); } catch { note(b.dataset.copy); } }));
  if (!calm) press('.store, .btn', b => { animate(b, { scale: .97 }, { duration: .12 }); return () => animate(b, { scale: 1 }, { type: 'spring', stiffness: 420, damping: 22 }); });
  go(true);
};
let noteTimer;
window.note = t => { let n = $('.note'); if (!n) { n = document.createElement('div'); n.className = 'note'; n.setAttribute('role', 'status'); document.body.append(n); } n.textContent = t; n.classList.add('on'); clearTimeout(noteTimer); noteTimer = setTimeout(() => n.classList.remove('on'), 3200); };

/* Hold button, after React Bits "Hold Button": fills while held, runs back when released early */
window.holdButton = (b, ms, done) => {
  let p = 0, held = false, last = 0, raf = 0, fin = false;
  const step = t => { const d = Math.min(50, t - last); last = t; p = clamp(p + (held ? d / ms : -d / 260)); b.style.setProperty('--p', p.toFixed(4)); if (p >= 1 && !fin) { fin = true; held = false; done(); } raf = (held || p > 0) && !fin ? requestAnimationFrame(step) : 0; };
  const start = () => { if (fin) return; held = true; b.classList.add('held'); if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } }, stop = () => { held = false; b.classList.remove('held'); };
  b.addEventListener('pointerdown', e => { b.setPointerCapture?.(e.pointerId); start(); }); ['pointerup', 'pointercancel', 'lostpointercapture', 'blur'].forEach(x => b.addEventListener(x, stop));
  b.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); if (!e.repeat) start(); } }); b.addEventListener('keyup', stop); b.addEventListener('contextmenu', e => e.preventDefault());
  return () => { fin = false; p = 0; held = false; b.style.setProperty('--p', 0); };
};
/* Rolling digits, after React Bits "Counter" */
window.Digits = (el, places = 2) => {
  el.innerHTML = Array.from({ length: places }, () => `<span class="dg"><span>${[...'01234567890'].map(n => `<b>${n}</b>`).join('')}</span></span>`).join(''); el.setAttribute('role', 'img');
  const cols = $$('.dg>span', el); let shown = null;
  return v => { const n = Math.floor(v), f = v - n; if (shown !== n) { shown = n; el.setAttribute('aria-label', String(n)); }
    cols.forEach((c, i) => { const pow = 10 ** (places - 1 - i), d = Math.floor(n / pow) % 10, turn = pow === 1 ? f : (n % pow === pow - 1 ? f : 0); c.style.transform = `translateY(${-(d + turn) * 100 / 11}%)`; c.parentNode.classList.toggle('zero', i < places - 1 && n < pow); }); };
};
/* One moving marker behind the chosen option, after React Bits "Pill Nav" and "Glide Select" */
window.glide = (box, items, pill) => { let at = null; const put = (el, soft = true) => { if (!el) return; at = el; const o = { x: el.offsetLeft, y: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight }; Motion.animate(pill, o, soft && !calm ? { type: 'spring', stiffness: 420, damping: 36 } : { duration: 0 }); }; new ResizeObserver(() => put(at, false)).observe(box); return put; };
/* "Notify me": one address, saved in emerge's own database (tables iphone_waitlist and android_waitlist, write-only from here).
   Until STORE has a link the App Store buttons open it too.
   myemerge.app uses the real list; every other address uses the test database. */
const LISTS = {
  test: ['https://nhankwzaxjfgkgeaxdkq.supabase.co', 'sb_publishable_yao5NfZwRWQeGJDBm8FE7w__FHa-Vp9'],
  live: ['https://jhhknquwwjhtcmkrocfi.supabase.co', 'sb_publishable_Rf1e7PVLVOpr46ST4QkE3w_9eL1RHfb']
};
const TELL = {
  iphone: { table: 'iphone_waitlist', title: 'emerge for iPhone', text: "emerge isn't on the App Store yet. Leave your e-mail address and we'll write to you once, when you can download it.", done: "We'll write to you when emerge is on the App Store." },
  android: { table: 'android_waitlist', title: 'emerge for Android', text: "Leave your e-mail address and we'll write to you once, when emerge is on Google Play.", done: "We'll write to you when emerge is on Google Play." }
};
let tellBox = null;
function notifyMe(kind) {
  if (!tellBox) {
    tellBox = document.createElement('dialog'); tellBox.className = 'tellbox'; tellBox.setAttribute('aria-labelledby', 'tell-h');
    tellBox.innerHTML = `<button class="x" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
<form novalidate><h2 id="tell-h"></h2><p id="tell-p"></p>
<label for="tell-e">E-mail address</label><div class="f"><input id="tell-e" name="email" type="email" inputmode="email" autocomplete="email" maxlength="254" required aria-describedby="tell-p tell-m tell-s"><button>Notify me</button></div>
<p class="m" id="tell-m" role="alert"></p><p class="s" id="tell-s">We save only your address and the date, and delete them after that e-mail. To be removed sooner, write to <a href="mailto:support@myemerge.app">support@myemerge.app</a>. <a href="${window.REAL ? '/privacy' : 'https://myemerge.app/privacy'}">Privacy Policy</a></p></form>
<div class="ok" tabindex="-1" hidden><h2>You're on the list</h2><p id="tell-d"></p><button type="button" class="done">Close</button></div>`;
    document.body.append(tellBox);
    const form = $('form', tellBox), input = $('input', tellBox), send = $('.f button', tellBox), msg = $('.m', tellBox), ok = $('.ok', tellBox);
    const say = t => { msg.textContent = t; input.toggleAttribute('aria-invalid', false); };
    $('.x', tellBox).onclick = $('.done', tellBox).onclick = () => tellBox.close();
    tellBox.addEventListener('click', e => { if (e.target === tellBox) tellBox.close(); });
    tellBox.fresh = () => { form.reset(); say(''); form.hidden = false; ok.hidden = true; };
    form.addEventListener('submit', async e => {
      e.preventDefault(); if (send.disabled) return;
      const email = input.value.trim().toLowerCase();
      if (!/^[^\s@<>",;:]{1,64}@[^\s@<>",;:]+\.[^\s@<>",;:.]{2,}$/.test(email)) { say('Check the address. It should look like name@example.com.'); input.setAttribute('aria-invalid', 'true'); return input.focus(); }
      if (!window.REAL) return say('This is the design preview, so nothing was saved.');
      const list = LISTS[/(^|\.)myemerge\.app$/.test(location.hostname) ? 'live' : 'test'], sorry = "That didn't work, so your address wasn't saved. Try again in a while, or write to support@myemerge.app.";
      say(''); send.disabled = true; send.textContent = 'Saving';
      try {
        const r = await fetch(list[0] + '/rest/v1/' + TELL[tellBox.kind].table, { method: 'POST', headers: { apikey: list[1], 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify({ email }), referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(12000) });
        if (!r.ok) throw 0;
        form.hidden = true; ok.hidden = false; ok.focus();
      } catch { say(sorry); }
      send.disabled = false; send.textContent = 'Notify me';
    });
  }
  if (!tellBox.open) { const t = TELL[tellBox.kind = kind]; $('#tell-h', tellBox).textContent = t.title; $('#tell-p', tellBox).textContent = t.text; $('#tell-d', tellBox).textContent = t.done; tellBox.fresh(); tellBox.showModal(); $('input', tellBox).focus(); }
}
// Success stories: the cards bounce in, and the one you point at straightens while the others move aside
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, wide = matchMedia('(min-width:1360px)'), TILT = [-5, -2.5, 1.5, 3, 5];
  const spring = (c, k, to, stiff, damp, h) => { const v = 'v' + k; c[v] = (c[v] || 0) + ((to - c[k]) * stiff - (c[v] || 0) * damp) * h; c[k] += c[v] * h; };
  document.querySelectorAll('.bounce').forEach(box => {
    const cards = [...box.children], mid = (cards.length - 1) / 2; let at = -1, raf = 0, last = 0;
    const goal = i => { const up = i === at, w = wide.matches; return { x: w && at >= 0 && !up ? Math.sign(i - at) * 14 : 0, y: up ? -8 : w ? Math.abs(i - mid) * 7 - 7 : 0, r: up ? 0 : TILT[i % 5] * (w ? 1 : .5), s: up ? (w ? 1.05 : 1.01) : 1, z: up ? 9 : i + 1 }; };
    const s = cards.map((_, i) => ({ x: 0, y: goal(i).y, r: goal(i).r, s: calm ? 1 : 0, on: calm }));
    const frame = now => {
      const dt = Math.min(1 / 30, Math.max(1 / 240, (now - last) / 1000)), n = Math.ceil(dt * 240), h = dt / n; last = now; let moving = 0;
      cards.forEach((el, i) => {
        const c = s[i], g = goal(i), big = c.on ? g.s : 0;
        if (calm) Object.assign(c, { x: g.x, y: g.y, r: g.r, s: g.s });
        else for (let k = 0; k < n; k++) { spring(c, 'x', g.x, 210, 21, h); spring(c, 'y', g.y, 210, 21, h); spring(c, 'r', g.r, 210, 21, h); spring(c, 's', big, 170, 13, h); }
        moving += Math.abs(g.x - c.x) + Math.abs(g.y - c.y) + Math.abs(g.r - c.r) + Math.abs(big - c.s) * 100 + Math.abs(c.vx || 0) + Math.abs(c.vy || 0) + Math.abs(c.vs || 0) * 100;
        el.style.transform = `translate3d(${c.x.toFixed(2)}px,${c.y.toFixed(2)}px,0) rotate(${c.r.toFixed(3)}deg) scale(${Math.max(0, c.s).toFixed(4)})`; el.style.zIndex = g.z;
      });
      raf = moving > .05 ? requestAnimationFrame(frame) : 0;
    };
    const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }, go = i => { if (i !== at) { at = i; wake(); } };
    wake(); wide.addEventListener('change', wake);
    new IntersectionObserver((e, io) => { if (e.some(x => x.isIntersecting)) { io.disconnect(); cards.forEach((_, i) => setTimeout(() => { s[i].on = true; wake(); }, 150 + i * 100)); } }, { threshold: .3 }).observe(box);
    const card = e => cards.indexOf(e.target.closest('.bc'));
    // Between two cards the one that is up stays up, so nothing flickers under the pointer
    box.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && card(e) >= 0) go(card(e)); });
    box.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') go(-1); });
    box.addEventListener('click', e => { if (!e.target.closest('a')) go(card(e)); });
    box.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) go(card(e)); });
    box.addEventListener('focusout', e => { if (!box.contains(e.relatedTarget)) go(-1); });
  });
})();
