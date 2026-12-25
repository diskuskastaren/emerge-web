{ const { animate } = Motion, small = () => innerWidth < 900;
let rays = null; try { rays = ParticleRays($('#rays'), { color: '#b9b4ab', particleColor: '#f2d7b0', intensity: .7, rayCount: 11, introDuration: window.REAL && document.body.querySelector('[data-page=home]') === null ? .8 : 2.2, particleCount: small() ? 6000 : 13000, spread: small() ? 1.4 : 1.7, length: 1.12 }); } catch { }
const light = v => rays?.set({ intensity: .8 * v * (small() ? .62 : 1) }), rest = { home: .72, features: .34, about: .26, support: .26, download: .95, blog: .4 };
// The light belongs to the first screen of a page. It fades as you scroll past and stays gone further down.
onRoll('*', () => { document.body.style.setProperty('--navbg', ramp(scrollY, 10, 120));
  $('#rays').style.opacity = ramp(innerHeight * 1.1 - scrollY * 1.3, 0, innerHeight * .8).toFixed(3); });

// Every live phone. The made-up person had a relapse on day 15 and is on day 48, as in the app's own screens.
const growth = $$('#f-growth [data-live=home]').map(Live), runs = $$('.duo [data-live]').map(Live), others = $$('[data-live]').filter(p => !$('.view', p)).map(Live), at = d => journey(d + 16, [15]);
others.forEach(f => f(at(32)));

// Ninety days in the app: a new user's first 90 days with one relapse, on day 19. Every number follows from the app's rules.
const BACK = 19, PLAN = [[1, 2, 1, 0, 2, 1, 1], [1, 2, 1, 1, 2, 0, 1], [1, 2, 0, 1, 0, 2, 2], [3, 3, 3, 3, 2, 3, 2], [3, 3, 2, 3, 2, 2, 2], [2, 1, 1, 0, 1, 0, 1], [0, 0, 1, 0, 0, 1, 0], [1, 2, 3, 2, 3, 2, 3], [3, 1, 3, 2, 0, 1, 0], [0, 1, 0, 0, 0, 0, 1], [0, 1, 2, 3, 2, 3, 2], [3, 3, 4, 2, 3, 3, 3], [2, 3, 2, 3, 2, 3, 3]];
const trip = window.TRIP = d => journey(d + 1, [BACK], PLAN);
// The days when something happens: milestones (a number is the milestone), evaluations of the growth stage, the balance, and other parts of the app. The last value is the view on the Progress phone.
const EVENTS = [
  [1, 'm1', 'Your first milestone', 'Every journey starts somewhere. Complete your first porn-free day and unlock your first milestone.'],
  [3, 'm3', 'Building momentum', 'Three consecutive porn-free days. Keep building your routine as you work towards your first week.'],
  [7, 'm7', 'One week stronger', 'Seven days porn-free. Your achievements are yours to keep, even if you experience a setback.'],
  [14, 'm14', 'Two weeks of consistency', 'Fourteen days porn-free. The colored markers on your dashboard give you a clear picture of your last 30 days.'],
  [BACK, 'back', 'A setback isn\'t a reset', 'Your streak starts over, but your milestones, achievements and previous porn-free days remain. You\'re building on everything you\'ve learned.'],
  [23, 'journal', 'Learning from the setback', 'Write down what led up to the relapse in your journal. Next time, you\'ll recognize the pattern sooner.'],
  [27, 'b', 'You\'ve entered the green zone', 'Your Emerging Balance has reached 80. Your daily habits, reflections and porn-free days are all contributing to your progress.', 1],
  [30, 2, 'Growth Stage unlocked: Strengthening', 'Your Growth Stage reflects your behavior over the past 30 days. Greater consistency has moved you from Rising to Strengthening.'],
  [40, 'people', 'You\'re not doing this alone', 'Emergers is a community of people working towards the same goal. Read how others handle a hard day, or share what has helped you.'],
  [49, 'm30', '30 days stronger', 'A full month of consistency. Look back at your habits, recognize patterns and discover what\'s working for you.', 1],
  [60, 3, 'Growth Stage unlocked: Master', 'You\'ve reached the highest Growth Stage after a full 30-day period without a relapse. Now it\'s about maintaining that consistency.'],
  [70, 3, 'Maintaining your progress', 'You\'ve maintained your highest Growth Stage and continued building on your progress.'],
  [79, 'm60', 'Two months of progress', 'Sixty days porn-free. Explore how your habits, triggers and Emerging Balance have changed since you started.', 1],
  [90, 'end', '90 days. A stronger you.', '89 porn-free days, one setback and a streak of 71 days. Take a moment to appreciate how far you\'ve come. Your journey continues beyond day 90.']];
const LINE = { back: '<path d="M10 24a14 14 0 1 0 4.4-10.2M10 8v7h7"/>', journal: '<path d="M13 8h20a2 2 0 0 1 2 2v28H15a4 4 0 0 1-4-4V10a2 2 0 0 1 2-2zM11 34a4 4 0 0 1 4-4h20M18 16h10M18 22h7"/>', people: '<circle cx="17" cy="17" r="6"/><circle cx="32" cy="19" r="4.6"/><path d="M6 37c0-7 5-11 11-11s11 4 11 11M31 28c6 0 9 3.6 9 9"/>' };
const eventArt = ([, k]) => /^m\d|end/.test(k) ? (n => `<svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="25" fill="none" stroke="#f6efe7" stroke-opacity=".18" stroke-width="3"/><circle cx="28" cy="28" r="25" fill="none" stroke="#f2d7b0" stroke-width="3" stroke-linecap="round" pathLength="90" stroke-dasharray="${n} 90" transform="rotate(-90 28 28)"/><text x="28" y="35" text-anchor="middle" font-size="20" font-weight="600" fill="#f6efe7">${n}</text></svg>`)(k === 'end' ? 90 : k.slice(1))
  : LINE[k] ? `<svg viewBox="0 0 46 46" aria-hidden="true" fill="none" stroke="${k === 'back' ? '#ff6b5e' : '#dfdcd5'}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${LINE[k]}</svg>` : k === 'b' ? '<svg viewBox="0 0 46 46" aria-hidden="true"><path d="M4 23h38" stroke="#5edb6a" stroke-width="5" stroke-linecap="round"/><circle cx="34" cy="23" r="8" fill="#f5ebdd" stroke="#17110d" stroke-width="3"/></svg>'
  : `<svg viewBox="0 0 48 46" aria-hidden="true">${[0, 1, 2, 3].map(i => i === k ? `<circle cx="${6 + i * 11 + (i === k ? 1.5 : i > k ? 3 : 0)}" cy="23" r="5" fill="none" stroke="#dfdcd5" stroke-width="1.8"/><circle cx="${6 + i * 11 + (i === k ? 1.5 : i > k ? 3 : 0)}" cy="23" r="2.4" fill="#dfdcd5"/>` : `<circle cx="${6 + i * 11 + (i === k ? 1.5 : i > k ? 3 : 0)}" cy="23" r="3" fill="${i < k ? '#c2b9aa' : 'none'}" stroke="#a1998c" stroke-width="1.2"/>`).join('')}</svg>`;
let told = null; const tell = d => { const box = $('#event'); if (!box) return; const e = EVENTS.findLast(x => x[0] <= d); box.classList.toggle('now', e[0] === d); if (e === told) return; told = e;
  box.innerHTML = `<div><b>${e[2]}</b><p>${e[3]}</p></div><div class="when"><span>Day ${e[0]}</span>${eventArt(e)}</div>`; if (!calm) animate(box.children, { opacity: [0, 1], y: [8, 0] }, { duration: .4, ease: EASE }); };
const day = $('#day'), tour = $$('.duo .ph');
let shown = 0; const show = d => { d = Math.round(d); if (d === shown) return; shown = d; const s = trip(d), put = (q, v) => { const e = $(q); if (e.textContent !== `${v}`) e.textContent = v; }; runs.forEach(f => f(s)); day.value = d; day.setAttribute('aria-valuetext', `Day ${d}, streak ${s.streak}`); day.parentNode.style.setProperty('--p', (d - 1) / 89);
  put('#dn', d); put('#s-streak', s.streak); put('#s-total', s.total); put('#s-kept', s.kept.length); $('#s-streak').parentNode.classList.toggle('zero', !s.streak);
  tell(d); $$('.mst button').forEach(e => e.classList.toggle('on', +e.dataset.day <= d)); },
  // When a day is reached by playing or by a button, the Progress phone turns to the view the text is about
  settle = d => { const e = EVENTS.find(x => x[0] === d); if (e) tour[1]?.dispatchEvent(new CustomEvent('flip', { detail: e[4] || 0, bubbles: true })); };
if (day) {
  let run = null; const label = $('#play span'), // While the playback rests at an event, a ring fills beside the button and says which day comes next
    rest = to => { const el = $('#rest'); if (!el) return; el.classList.toggle('on', !!to); day.parentNode.classList.toggle('rest-on', !!to); if (to) $('span', el).textContent = `Continues to day ${to}`; },
    stop = () => { run?.stop(); run = null; rest(0); if (label) { label.textContent = 'Play 90 days'; $('#play path').setAttribute('d', 'M7 4.5v15l12-7.5z'); } };
  day.addEventListener('input', () => { stop(); show(+day.value); });
  $$('.mst button').forEach(b => b.addEventListener('click', () => { stop(); const to = +b.dataset.day; if (calm) return show(to), settle(to); run = animate(+day.value, to, { duration: .9, ease: EASE, onUpdate: show, onComplete: () => { run = null; show(to); settle(to); } }); }));
  $('#play')?.addEventListener('click', () => { if (run) return stop(); const from = +day.value >= 90 ? 1 : +day.value; label.textContent = 'Pause'; $('#play path').setAttribute('d', 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z'); if (calm) { show(90); settle(90); return stop(); }
    // Plays from one event to the next and rests there long enough to read it
    const leg = d => { rest(0); if (d >= 90) return stop(); const to = EVENTS.find(e => e[0] > d)[0]; run = animate(d, to, { duration: (to - d) * .13, ease: 'linear', onUpdate: show, onComplete: () => { show(to); settle(to); if (to >= 90) return stop(); rest(EVENTS.find(e => e[0] > to)[0]); const t = setTimeout(() => leg(to), 4200); run = { stop: () => clearTimeout(t) }; } }); }; leg(from); });
  show(1);
}

// Version 1: a box under the phones brings its phone forward
$$('.caps li').forEach(li => { const p = { progress: '.p-l', home: '.p-c', emergers: '.p-r' }[li.dataset.tab], el = $('.hero ' + p); li.addEventListener('pointerenter', () => el.style.filter = 'brightness(1.08)'); li.addEventListener('pointerleave', () => el.style.filter = ''); });

// Version 2: one tab in front at a time
const seg = $('.seg'); let segMark = () => { };
if (seg) { const order = ['progress', 'home', 'emergers'], phones = [...$('.hero .trio3').children], bs = order.map(k => $(`[data-tab=${k}]`, seg)), put = glide(seg, bs, $('.pill', seg)), abouts = $$('.about-tab'); let on = 1;
  const pick = i => { on = i; bs.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); put(bs[i]); abouts.forEach((a, k) => a.classList.toggle('on', k % 3 === i)); phones.forEach((p, k) => { p.classList.remove('p-l', 'p-c', 'p-r'); p.classList.add(['p-c', 'p-r', 'p-l'][(k - i + 3) % 3]); }); };
  bs.forEach((b, i) => b.addEventListener('click', () => pick(i))); phones.forEach((p, i) => p.addEventListener('click', () => pick(i))); segMark = () => put(bs[on], false);
  const more = $('#details'); more.onclick = () => { const open = more.getAttribute('aria-expanded') !== 'true'; more.setAttribute('aria-expanded', open); more.firstElementChild.textContent = open ? 'Hide details' : 'Show details'; }; }

// Buttons beside a phone that switch between its two views, in step with the switch on the phone itself
$$('[data-views]').forEach(box => { const ph = $(box.dataset.views), bs = $$('[data-view]', box), ns = $$('[data-note]', box); bs.forEach((b, i) => b.addEventListener('click', () => ph.dispatchEvent(new CustomEvent('flip', { detail: i, bubbles: true }))));
  ph.addEventListener('flip', e => { bs.forEach((b, i) => b.setAttribute('aria-pressed', i === e.detail)); ns.forEach((n, i) => n.classList.toggle('on', i === e.detail)); }); });

// Version 3: points that explain the screens
const spots = $$('.spot'); if (spots.length) { const shut = x => spots.forEach(s => { if (s !== x) { s.setAttribute('aria-expanded', 'false'); s.nextElementSibling.hidden = true; } });
  spots.forEach(s => { const pop = s.nextElementSibling, open = v => { shut(s); s.setAttribute('aria-expanded', v); if (v === pop.hidden) { pop.hidden = !v; if (v && !calm) animate(pop, { opacity: [0, 1], scale: [.96, 1] }, { duration: .28, ease: EASE }); } };
    s.addEventListener('pointerenter', e => e.pointerType === 'mouse' && open(true)); s.addEventListener('pointerleave', e => e.pointerType === 'mouse' && document.activeElement !== s && open(false)); s.addEventListener('click', () => open(s.getAttribute('aria-expanded') !== 'true' || document.activeElement === s && matchMedia('(hover:hover)').matches)); s.addEventListener('blur', () => open(false)); });
  addEventListener('keydown', e => e.key === 'Escape' && shut()); }
const grid = $('#grid'); if (grid) { let today = 48, rel = new Set([15]);
  grid.innerHTML = Array.from({ length: 90 }, (_, i) => `<button data-d="${i + 1}" tabindex="-1">${i + 1}</button>`).join(''); const bs = $$('button', grid);
  const draw = () => { const s = journey(today, [...rel]); others.forEach(f => f(s));
    bs.forEach((b, i) => { const d = i + 1, r = rel.has(d) && d < today; b.className = (d < today ? r ? 'r' : 'c' : '') + (d === today ? ' t' : ''); b.tabIndex = d === today ? 0 : -1; b.setAttribute('aria-label', `Day ${d}${d === today ? ', chosen' : r ? ', relapse' : ''}`); });
    const y = today - 1, has = rel.has(y); $('#rel').textContent = today === 1 ? 'Choose a later day' : has ? `Remove the relapse on day ${y}` : `Add a relapse on day ${y}`; $('#rel').disabled = today === 1;
    const n = (v, u = 'day') => `${v} ${u}${v === 1 ? '' : 's'}`; $('#s1').textContent = n(s.streak); $('#s2').textContent = `${s.total} of ${s.done}`; $('#s3').textContent = `${s.balance} of 100`; $('#s4').textContent = STAGES[s.stage];
    $('#s5').innerHTML = s.kept.length ? s.kept.sort((a, b) => a - b).map(m => `<img src="/site/img/i/milestone-${m === 1 ? '1-day' : m + '-days'}.webp" alt="${n(m)}" title="${n(m)}">`).join('') : 'None yet'; };
  const go = (d, f) => { today = clamp(d, 1, 90); draw(); f && bs[today - 1].focus(); }; let down = false;
  grid.addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (b) { down = true; e.target.releasePointerCapture?.(e.pointerId); go(+b.dataset.d); } }); grid.addEventListener('pointermove', e => { if (!down) return; const b = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('#grid button'); if (b && +b.dataset.d !== today) go(+b.dataset.d); }); addEventListener('pointerup', () => down = false); addEventListener('pointercancel', () => down = false);
  grid.addEventListener('click', e => { const b = e.target.closest('button'); b && +b.dataset.d !== today && go(+b.dataset.d); });
  grid.addEventListener('keydown', e => { const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length, by = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols }[e.key]; if (by) { e.preventDefault(); go(today + by, true); } });
  $('#rel').addEventListener('click', () => { const y = today - 1; rel.has(y) ? rel.delete(y) : rel.add(y); draw(); }); $('#reset').addEventListener('click', () => { today = 48; rel = new Set([15]); draw(); }); draw(); }

// Features: the four growth stages in a live phone
const STEPS = [['15 or more relapses', 4, 'Recognize your patterns.', 'Start understanding your triggers, identifying recurring behaviors and building awareness of your habits.'],
  ['7-14 relapses', 6, 'Build consistency.', 'Develop healthier routines and learn how to respond differently to familiar triggers.'],
  ['1-6 relapses', 8, 'Reinforce your progress.', 'Build on the habits that work for you and strengthen your ability to manage difficult moments.'],
  ['No relapses', 10, 'Maintain your progress.', 'Continue practicing the habits and strategies that helped you reach this stage, even when things get difficult.']];
if ($('.stagenote')) $('.stagenote').innerHTML = STEPS.map(([n, p, t, d], i) => `<div data-note><p class="sub"><b>Stage ${i + 1}. ${t}</b> ${d}</p><ul class="pt"><li>${n} in 30 days.</li><li>A relapse reduces your balance by ${p} points.</li></ul></div>`).join('');
const stage = i => { growth.forEach(f => f({ ...at(32), stage: i })); $$('.stage4 button').forEach((b, k) => { b.setAttribute('aria-pressed', k === i); b.classList.toggle('past', k < i); }); $('.gsn').textContent = STAGES[i]; $$('.stagenote [data-note]').forEach((n, k) => n.classList.toggle('on', k === i)); };
if ($('.stage4')) { $('.stage4').innerHTML = STAGES.map(s => `<button aria-label="${s}" title="${s}"><i></i></button>`).join(''); $$('.stage4 button').forEach((b, i) => b.addEventListener('click', () => stage(i))); stage(2); }
const items = $$('.si'); if (items.length) { const pick = i => { items.forEach((x, k) => { x.classList.toggle('on', k === i); $('button', x).setAttribute('aria-expanded', k === i); }); $$('.sp').forEach((x, k) => x.classList.toggle('on', k === i)); }; items.forEach((x, i) => $('h2 button', x).addEventListener('click', () => { pick(i); if (small()) setTimeout(() => x.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }), 520); }));
  const byHash = () => { const i = items.findIndex(x => '#' + x.id === location.hash); if (i >= 0) pick(i); }; addEventListener('hashchange', byHash); byHash(); }
const strip = $('#strip'); let stripMark = () => { }; if (strip) { const rows = $$('.row', strip), bs = $$('#tabs button'), put = glide($('#tabs'), bs, $('#tabs .pill')); let on = -1;
  const go = i => { const r = rows[clamp(i, 0, rows.length - 1)]; strip.scrollTo({ left: r.offsetLeft - (strip.clientWidth - r.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' }); };
  const see = () => { const mid = strip.scrollLeft + strip.clientWidth / 2, i = rows.reduce((a, r, k) => Math.abs(r.offsetLeft + r.offsetWidth / 2 - mid) < Math.abs(rows[a].offsetLeft + rows[a].offsetWidth / 2 - mid) ? k : a, 0); if (i === on || !strip.clientWidth) return; on = i; rows.forEach((r, k) => r.classList.toggle('on', k === i)); bs.forEach((b, k) => k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); put(bs[i]); $('#where').textContent = `${i + 1} of ${rows.length}`; $('#prev').disabled = !i; $('#next').disabled = i === rows.length - 1; const box = $('#tabs'); box.scrollTo({ left: bs[i].offsetLeft - 20, behavior: 'smooth' }); };
  strip.addEventListener('scroll', see, { passive: true }); bs.forEach((b, i) => b.addEventListener('click', () => go(i))); $('#prev').onclick = () => go(on - 1); $('#next').onclick = () => go(on + 1); rows.forEach((r, i) => r.addEventListener('click', () => i !== on && go(i)));
  strip.addEventListener('keydown', e => { const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (by && e.target === strip) { e.preventDefault(); go(on + by); } }); stripMark = () => { on = -1; see(); }; }

// The phones are in the page from the start. When they are already showing they stay put, or they would vanish and fade in again.
const showing = el => { const i = $('img', el); return i?.complete && i.naturalWidth > 0 && performance.getEntriesByType('paint').length > 0; };
// On a phone Features is a list where one row is open at a time. The row you press stays where it is when another one closes.
const rows = $$('.tile'), openRow = (t, soft = true) => {
  const lists = $$('.tiles'), was = rows.find(r => r.classList.contains('on')), y = t.getBoundingClientRect().top;
  const set = (r, on) => { r.classList.toggle('on', on); $('.rw-h button', r).setAttribute('aria-expanded', on); }, still = f => { lists.forEach(l => l.classList.add('now')); f(); t.offsetHeight; lists.forEach(l => l.classList.remove('now')); };
  if (was && was !== t) still(() => { set(was, false); scrollBy({ top: t.getBoundingClientRect().top - y, behavior: 'instant' }); });
  soft ? set(t, was !== t) : still(() => set(t, true));
};
rows.forEach(t => $('.rw-h button', t).addEventListener('click', () => openRow(t)));
// A link to one feature, from Home or the blog, opens its row
const fromLink = () => { const t = rows.find(r => '#' + r.id === location.hash); if (t && !t.classList.contains('on')) openRow(t, false); };
addEventListener('hashchange', fromLink); fromLink();
const fan = $$('.fan .ph'), enter = n => { light(rest[n] ?? .1); requestAnimationFrame(() => { n === 'home' && segMark(); n === 'features' && stripMark(); }); };
// On a phone the three phones of version 3 are swiped, starting with Home
const centre = () => { const r = $('.row3'); if (r) r.scrollLeft = (r.scrollWidth - r.clientWidth) / 2; };
Site({ titles: { ...Object.fromEntries($$('[data-title]').map(p => [p.dataset.page, p.dataset.title])), about: 'About Us', features: 'Features', blog: 'Blog', support: 'Support', download: 'Download' },
  pages: {
    home: () => { enter('home'); centre(); if (calm) return; const c = $$('.hero .trio3, .hero .row3 .pw'); c.forEach((e, i) => showing(e) || animate(e, { opacity: [0, 1], y: [60, 0] }, { duration: 1.2, delay: .1 + i * .09, ease: EASE }).then(() => e.style.transform = '')); },
    download: () => { if (!calm && !showing(fan[1])) { animate(fan[1], { opacity: [0, 1], y: [70, 0] }, { duration: 1.1, ease: EASE }); [0, 2].forEach(i => { animate(fan[i], { opacity: [0, 1], transform: ['translateX(0%) scale(.8) rotate(0deg)', small() ? `translateX(${i ? 46 : -46}%) scale(.82) rotate(${i ? 5 : -5}deg)` : `translateX(${i ? 62 : -62}%) scale(.84) rotate(${i ? 5 : -5}deg)`] }, { duration: 1.2, delay: .2, ease: EASE }).then(() => fan[i].style.transform = ''); }); } }
  },
  // Between pages the light dips and comes back
  swap: async (open, name) => { const m = $('[data-page]:not([hidden])'); await animate([m, $('.end')], { opacity: 0 }, { duration: .22 }); const n = open(); m.style.opacity = ''; enter(name); await animate([n, $('.end')], { opacity: [0, 1] }, { duration: .5 }); n.style.opacity = ''; }
});
light(rest[document.body.dataset.now] ?? .1); document.fonts?.ready.then(() => { segMark(); stripMark(); });
}
