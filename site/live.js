/* Home and Progress, drawn live on top of the app's real screens.
   Positions, sizes and rules come from the app's code: the ring (JourneyArc), the milestones (1, 3, 7, 14, 30, 60, 90, then every 30 days),
   the 30-day growth stages and the points of Emerging Balance. The person and the days are made up. */
{ const MS = [1, 3, 7, 14, 30, 60, 90, 120, 150, 180, 210];
const STAGES = ['Awareness', 'Rising', 'Strengthening', 'Master'], LOSS = [4, 6, 8, 10];
const DAYPLAN = [[0, 1, 0, 2, 0, 1, 1], [2, 1, 3, 2, 1, 3, 2], [2, 3, 0, 0, 1, 0, 1]]; // how many activities the made-up person logs a day
const next = n => MS.find(m => m > n), prev = n => MS.filter(m => m <= n).at(-1) || 0;
const stageOf = n => n >= 15 ? 0 : n >= 7 ? 1 : n ? 2 : 3;

// today: which day of the journey it is, counted from 1. relapses: the days with a relapse.
// plan: activities per day, one row a week, for a journey with its own rhythm.
window.journey = (today, relapses = [], plan = null) => {
  const set = new Set(relapses.filter(d => d < today)), done = today - 1, last = Math.max(0, ...set), streak = done - last;
  let stage = 1, balance = 50, ring = null; const kept = new Set(), curve = [];
  for (let d = 1, run = 0; d <= today; d++) {
    if (d > 1 && (d - 1) % 30 === 0) { let n = 0; for (let k = d - 30; k < d; k++) n += set.has(k); const s = stageOf(n); ring = { day: d - 1, color: s > stage ? '#f2d7b0' : s === stage ? '#dfdcd5' : '#a1998c' }; stage = s; }
    const cut = balance <= 50 ? 0 : balance <= 70 ? 1 : balance <= 90 ? 2 : 4; balance = balance > 50 ? Math.max(50, balance - cut) : balance;
    for (let k = 0, n = plan ? plan[Math.floor((d - 1) / 7)]?.[(d - 1) % 7] ?? 2 : DAYPLAN[d < 16 ? 0 : d < 34 ? 1 : 2][d % 7]; k < n; k++) balance = Math.min(100, balance + (balance < 50 ? 2 : 1));
    if (set.has(d)) { balance = Math.max(0, balance - LOSS[stage]); run = 0; } else if (d < today) { run++; if (MS.includes(run)) kept.add(run); balance = Math.min(100, balance + (balance < 50 ? 2 : 1)); }
    curve.push(balance);
  }
  return { today, set, done, streak, total: done - set.size, stage, balance, curve, ring, kept: [...kept], next: next(streak), prev: prev(streak) };
};

const P = (r, deg) => [450 - r * Math.cos(deg * Math.PI / 180), 797 - r * Math.sin(deg * Math.PI / 180)].map(v => v.toFixed(1));
const SAND = '#dfdcd5', LABEL = '#d2cfc9', TAUPE = '#a1998c', GREEN = '#5edb6a';
const art = (d, x, y, s, on) => `<image href="/site/img/i/milestone-${d === 1 ? '1-day' : d + '-days'}${on ? '' : '-grey'}.webp" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const bar = f => f <= 50 ? f / 150 : 1 / 3 + (f - 50) / 75;

// The four growth stages as dots, as on Home and in Insights
const stageDots = (stage, y, x = 292.5) => {let o = ''; for (let i = 0; i < 4; i++) { const w = i === stage ? 24.6 : 13.4, c = x + w / 2; o += i < stage ? `<circle cx="${c}" cy="${y}" r="6.7" fill="${TAUPE}"/>` : i > stage ? `<circle cx="${c}" cy="${y}" r="5.4" fill="none" stroke="${TAUPE}" stroke-opacity=".7" stroke-width="2.6"/>` : `<circle cx="${c}" cy="${y}" r="11" fill="none" stroke="${SAND}" stroke-width="2.8"/><circle cx="${c}" cy="${y}" r="5.6" fill="${SAND}"/>`; x += w + 11.2; } return o; };

// What is ticked off so far that day: nothing yet, the morning routine, or the evening check-in too. It changes every few days, so it can be followed while the days play.
const ticked = today => [0, 0, 1, 1, 1, 2, 2, 2][(today + 2) % 8];
// The first day is August 20, 2026, as on the Progress screen
const date = (today, year) => new Date(Date.UTC(2026, 7, 19 + today)).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC', ...(year && { year: 'numeric' }) });
const done = (x, y) => `<circle cx="${x}" cy="${y}" r="22.4" fill="${GREEN}" fill-opacity=".3"/><path d="M${x - 9} ${y + 1}l6 8 12-17" class="ln" stroke="${GREEN}" stroke-width="3.6"/>`;
const home = {
  frame: id => `<defs><linearGradient id="bal${id}" x1="72" x2="828" gradientUnits="userSpaceOnUse"><stop stop-color="#ff6b5e"/><stop offset="${bar(30)}" stop-color="#f9c13c"/><stop offset="${bar(50)}" stop-color="${TAUPE}"/><stop offset="${bar(65)}" stop-color="${GREEN}"/></linearGradient></defs>
   <path d="M84 797A366 366 0 0 1 816 797" class="ln" stroke="#fff" stroke-opacity=".16" stroke-width="4.6"/><path data-k="arc" d="M84 797A366 366 0 0 1 816 797" class="ln" pathLength="1" stroke="${SAND}" stroke-width="9.3"/>
   <g data-k="dots"></g>
   <g data-k="knob" class="mv" style="transform-origin:450px 797px"><circle class="pulse" cx="84" cy="797" r="30" fill="${SAND}"/><circle cx="84" cy="797" r="30" fill="${TAUPE}" fill-opacity=".32"/><circle cx="84" cy="797" r="16.2" fill="#fff" stroke="${TAUPE}" stroke-width="5.8"/><text data-k="knobn" transform="translate(33 797) rotate(-90)" dy="10" class="m" font-size="29" font-weight="500"></text></g>
   <text x="450" y="593" class="m" font-size="27.4" font-weight="700" letter-spacing="3.1" fill="${LABEL}">CURRENT STREAK</text>
   <text data-k="count" x="450" y="694" class="m" fill="#fff"></text><text data-k="clock" x="450" y="753" class="m" font-size="29" font-weight="500"></text>
   <g data-k="pill"></g>
   <text data-k="baln" y="995" class="m" font-size="33.6" font-weight="700"></text>
   <rect x="72" y="1044" width="756" height="18" rx="9" fill="url(#bal${id})"/><path d="M331.5 1037v33" stroke="#fff" stroke-opacity=".75" stroke-width="2.2"/>
   <g data-k="balk" class="mv"><circle cy="1053" r="31" fill="${TAUPE}" fill-opacity=".5"/><circle cy="1053" r="22.4" fill="#211c18"/><circle cy="1053" r="15.6" fill="#f5ebdd"/></g>
   <g data-k="stage"></g><text data-k="stagen" x="767" y="1210" text-anchor="end" font-size="33.6" font-weight="700"></text>
   <text data-k="hello" x="450" y="350" class="m" font-size="71" font-weight="300"></text>
   <text data-k="count3" x="852" y="1505" text-anchor="end" font-size="29" font-weight="500" fill="${LABEL}"></text>
   <rect data-k="seg1" class="tick" x="76" y="1562" width="243" height="9" rx="4.5" fill="${GREEN}"/><rect data-k="seg2" class="tick" x="328" y="1562" width="243" height="9" rx="4.5" fill="${GREEN}"/>
   <defs><clipPath id="ev${id}"><rect x="60" y="1300" width="780" height="104"/></clipPath><clipPath id="mo${id}"><rect x="170" y="1596" width="660" height="160"/></clipPath></defs>
   <g data-k="evening" class="tick"><image href="/site/img/s/home-done.webp" y="1290" width="900" height="480" clip-path="url(#ev${id})"/>${done(111, 1352)}<text x="184" y="1387" font-size="29" font-weight="500" fill="${LABEL}">Good · Reflected today</text><text x="780" y="1365" text-anchor="end" font-size="33.6" font-weight="500" fill="${LABEL}">Edit</text><path d="M806 1339l14 14-14 14" class="ln" stroke="${LABEL}" stroke-width="3.4"/></g>
   <g data-k="morning" class="tick"><image href="/site/img/s/home-done.webp" y="1290" width="900" height="480" clip-path="url(#mo${id})"/>${done(792, 1676)}<text x="197" y="1668" font-size="38" font-weight="700" fill="${LABEL}">Morning Routine</text><text x="197" y="1716" font-size="29" font-weight="500" fill="${GREEN}">Completed at 8:12 AM</text></g>
   <text data-k="path" style="font-variant-numeric:normal" x="197" y="1950" font-size="29" font-weight="500" fill="${LABEL}"></text>`,
  draw: (k, s) => {
    const f = s.next ? (s.streak - s.prev) / (s.next - s.prev) : 1, end = s.today, from = Math.max(1, end - 29);
    k.arc.style.strokeDasharray = `${f} 2`; k.arc.style.opacity = f ? 1 : 0; k.knob.style.transform = `rotate(${f * 180}deg)`; k.knobn.textContent = s.streak;
    k.dots.innerHTML = Array.from({ length: 30 }, (_, i) => { const d = from + i, [x, y] = P(310.4, i * 180 / 29), ring = s.ring?.day === d ? `<circle cx="${x}" cy="${y}" r="13.9" fill="none" stroke="${s.ring.color}" stroke-width="3.5"/>` : '';
      return (d > end ? `<circle cx="${x}" cy="${y}" r="4.6" fill="#fff" fill-opacity=".16"/>` : d === end ? `<circle cx="${x}" cy="${y}" r="12.7" fill="none" stroke="${SAND}" stroke-opacity=".8" stroke-width="2.8"/><circle cx="${x}" cy="${y}" r="6" fill="${SAND}"/>` : s.set.has(d) ? `<circle cx="${x}" cy="${y}" r="6.5" fill="none" stroke="#ff6b5e" stroke-width="3.5"/>` : `<circle cx="${x}" cy="${y}" r="7" fill="${GREEN}"/>`) + ring; }).join('');
    k.count.innerHTML = `<tspan font-size="84" font-weight="700">${s.streak}</tspan><tspan dx="15" font-size="33.6" font-weight="500" fill="#ccc9c2">${s.streak === 1 ? 'day' : 'days'}</tspan>`;
    if (s.next && k.pill.dataset.next !== `${s.next}`) { k.pill.dataset.next = s.next; const w = 470 + (String(s.next).length - 2) * 17, x = 450 - w / 2, m = x + 257 + (w - 470); k.pill.innerHTML = `<rect x="${x}" y="780" width="${w}" height="75" rx="37.5" fill="#fff" fill-opacity=".05" stroke="#fff" stroke-opacity=".2" stroke-width="2"/><g font-size="29" font-weight="500"><text x="${x + 26}" y="829" fill="${LABEL}">Next milestone</text><text x="${m + 103}" y="829" text-anchor="end">${s.next} ${s.next === 1 ? 'day' : 'days'}</text></g><circle cx="${x + 238}" cy="818" r="3.6" fill="${TAUPE}"/><circle cx="${m + 122}" cy="818" r="3.6" fill="${TAUPE}"/>${art(s.next, m + 137, 793, 49, false)}`; }
    const bx = 94.4 + bar(s.balance) * 711.2; k.balk.style.transform = `translateX(${bx}px)`; k.baln.textContent = s.balance; k.baln.setAttribute('x', Math.min(bx, 800));
    k.stage.innerHTML = stageDots(s.stage, 1199); k.stagen.textContent = STAGES[s.stage];
    const n = ticked(s.today), on = (e, v) => e.classList.toggle('on', v); on(k.morning, n > 0); on(k.evening, n > 1); on(k.seg1, n > 0); on(k.seg2, n > 1); k.count3.textContent = `${n} of 3`;
    k.path.textContent = `The Path · Day ${s.done - Math.floor(s.done / 4)} of 90 · 3 min`; // a program day waits when a day is missed, about one in four here
    const hi = n > 1 ? 'evening' : 'morning'; if (k.hello.dataset.hi !== hi) { k.hello.dataset.hi = hi; k.hello.textContent = `Good ${hi}.`; }
  }
};
const progress = {
  frame: id => `<defs><clipPath id="rail${id}"><rect x="64" y="1204" width="772" height="312"/></clipPath></defs>
   <text data-k="streak" x="76" y="797" font-size="90" font-weight="800"></text><text data-k="unit" x="76" y="861" font-size="29" font-weight="500" fill="${LABEL}"></text>
   <text data-k="total" x="485" y="797" font-size="90" font-weight="800"></text><text data-k="of" x="486" y="861" font-size="29" font-weight="500" fill="${LABEL}"></text>
   <g clip-path="url(#rail${id})"><g data-k="rail" class="mv"></g></g>
   <text data-k="go" x="823" y="1605" text-anchor="end" font-size="29" font-weight="500" fill="${LABEL}"></text>
   <rect x="76" y="1656" width="747" height="13" rx="6.5" fill="#fff" fill-opacity=".16"/><rect data-k="fill" class="mv" x="76" y="1656" width="747" height="13" rx="6.5" fill="${SAND}" style="transform-origin:76px 0"/>
   <g data-k="dot" class="mv"><circle cy="1662.5" r="28.5" fill="${TAUPE}" fill-opacity=".42"/><circle cy="1662.5" r="20.5" fill="#f5ebdd"/></g>
   <text data-k="n" x="76" y="1738" font-size="29" font-weight="500" fill="${LABEL}"></text>`,
  draw: (k, s) => {
    k.streak.textContent = s.streak; k.unit.textContent = s.streak === 1 ? 'day' : 'days'; k.total.textContent = s.total; k.of.textContent = `of ${s.done} completed ${s.done === 1 ? 'day' : 'days'}`;
    const rail = MS.filter(m => m <= Math.max(90, s.next || 0)), at = Math.min(Math.max(0, rail.indexOf(s.next) - 1.5), rail.length - 4);
    // The pictures are made once, a grey and a coloured one for each milestone. Made again every day they would blink in Safari.
    if (!k.rail.firstChild) k.rail.innerHTML = MS.map((m, i) => { const x = 164 + i * 188.6; return `<g><g>${art(m, x - 57, 1250, 114, false)}${art(m, x - 57, 1250, 114, true)}</g><text x="${x}" y="1425" class="m" font-size="38" font-weight="700">${m} ${m === 1 ? 'day' : 'days'}</text><g></g></g>`; }).join('');
    [...k.rail.children].forEach((g, i) => { const m = MS[i], x = 164 + i * 188.6, st = m === s.next ? 'n' : m <= s.streak ? 'r' : 'u', [pics, , label] = g.children;
      g.style.visibility = i < rail.length ? '' : 'hidden'; if (g.dataset.st === st) return; g.dataset.st = st;
      pics.setAttribute('opacity', st === 'u' ? .6 : 1); pics.firstChild.setAttribute('opacity', st === 'r' ? 0 : 1); pics.lastChild.setAttribute('opacity', st === 'r' ? 1 : 0);
      label.innerHTML = st === 'r' ? `<path d="M${x - 73} 1462l8 9 15-18" class="ln" stroke="${GREEN}" stroke-width="5"/><text x="${x - 38}" y="1472" font-size="29" font-weight="500" fill="${GREEN}">Reached</text>` : st === 'n' ? `<rect x="${x - 61}" y="1439" width="122" height="49" rx="24.5" fill="#fff" fill-opacity=".09"/><circle cx="${x - 34}" cy="1463" r="6.5" fill="${SAND}"/><text x="${x - 18}" y="1473" font-size="29" font-weight="500" fill="${LABEL}">Next</text>` : `<text x="${x}" y="1472" class="m" font-size="29" font-weight="500" fill="${LABEL}">Upcoming</text>`; });
    k.rail.style.transform = `translateX(${-at * 188.6}px)`;
    const f = s.next ? s.streak / s.next : 1; k.go.textContent = `${s.next - s.streak} ${s.next - s.streak === 1 ? 'day' : 'days'} to go`; k.fill.style.transform = `scaleX(${f})`; k.dot.style.transform = `translateX(${76 + f * 747}px)`; k.n.textContent = `${s.streak} of ${s.next} ${s.next === 1 ? 'day' : 'days'}`;
  }
};
// Insights: the same balance as on Home, day by day over the last 30 days
const ZONES = [[20, 'Regressing'], [40, 'Stagnating'], [59, 'Balanced'], [79, 'Emerging'], [100, 'Rapidly Emerging']];
const curve = o => ({
  frame: id => `<defs><linearGradient id="ins${id}" x1="76" x2="824" gradientUnits="userSpaceOnUse"><stop stop-color="#ff6b5e"/><stop offset="${bar(30)}" stop-color="#f9c13c"/><stop offset="${bar(50)}" stop-color="${TAUPE}"/><stop offset="${bar(65)}" stop-color="${GREEN}"/></linearGradient></defs>
   <text data-k="baln" y="${o.num}" class="m" font-size="33.6" font-weight="700"></text><rect x="76" y="${o.bar - 9}" width="748" height="18" rx="9" fill="url(#ins${id})"/><path d="M333 ${o.bar - 16}v33" stroke="#fff" stroke-opacity=".75" stroke-width="2.2"/>
   <g data-k="balk" class="mv"><circle cy="${o.bar}" r="31" fill="${TAUPE}" fill-opacity=".5"/><circle cy="${o.bar}" r="22.4" fill="#211c18"/><circle cy="${o.bar}" r="15.6" fill="#f5ebdd"/></g>
   <text data-k="zone" x="76" y="${o.zone}" font-size="${o.size}" font-weight="700"></text><path d="M135 ${o.top}h689" stroke="#fff" stroke-opacity=".16" stroke-width="1.6"/>${o.sum ? `<path d="M812 ${o.top}v64" stroke="#fff" stroke-opacity=".5" stroke-width="1.8" stroke-dasharray="7 7"/>` : ''}
   <path data-k="line" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle data-k="end" cx="812" r="9.5" fill="#f5ebdd"/>
   ${o.sum ? `<text data-k="sum" x="822" y="${o.sum}" text-anchor="end" font-size="56" font-weight="700"></text>` : `<g data-k="stage"></g><text data-k="stagen" x="767" y="1696" text-anchor="end" font-size="33.6" font-weight="700"></text><text data-k="range" style="font-variant-numeric:normal" x="35" y="687" font-size="29" font-weight="500" fill="${LABEL}"></text><g data-k="axis" style="font-variant-numeric:normal" font-size="27.4" font-weight="500" fill="${LABEL}"></g><g data-k="reg" font-size="64" font-weight="700"></g>`}`,
  draw: (k, s) => {
    const bx = 98 + bar(s.balance) * 703.7, pts = s.curve.slice(-30), y = v => o.top + (100 - v) * o.per, x = i => 812 - (pts.length - 1 - i) * 23.03;
    k.balk.style.transform = `translateX(${bx}px)`; k.baln.textContent = s.balance; k.baln.setAttribute('x', Math.min(bx, 800)); k.zone.textContent = ZONES.find(z => s.balance <= z[0])[1];
    k.line.setAttribute('d', pts.map((v, i) => i ? `C${(x(i) - 11.5).toFixed(1)} ${y(pts[i - 1]).toFixed(1)} ${(x(i) - 11.5).toFixed(1)} ${y(v).toFixed(1)} ${x(i).toFixed(1)} ${y(v).toFixed(1)}` : `M${x(0).toFixed(1)} ${y(v).toFixed(1)}`).join('')); k.end.setAttribute('cy', y(pts.at(-1)));
    if (o.sum) k.sum.textContent = s.balance; else { k.stage.innerHTML = stageDots(s.stage, 1684, 298.5); k.stagen.textContent = STAGES[s.stage];
      // The dates and the registered relapses of the 30 days shown
      const from = s.today - 29, n = [...s.set].filter(d => d >= from).length; k.range.textContent = `${date(from)} - ${date(s.today, true)}`;
      k.axis.innerHTML = Array.from({ length: 30 }, (_, i) => i).filter(i => (from + i) % 7 === 3 && i > 2 && i < 28).map(i => `<text x="${(145 + i * 23.03).toFixed(1)}" y="1461">${date(from + i)}</text>`).join('');
      k.reg.innerHTML = `<text x="75" y="1959">${n}</text><text x="392" y="1959">${n}</text>`; }
  }
});
const insights = curve({ num: 933, bar: 992, zone: 1146, size: 38, top: 1199, per: 2.26 }), balance = curve({ num: 574, bar: 632, zone: 576, size: 56, top: 737, per: 3.6, sum: 1288 });
// The screens each phone holds. Progress and Emergers have two views, and you switch between them on the phone as in the app.
// Two unread messages in Emergers. The app shows the badge on its tab wherever the tab bar is, and the screenshot of Emergers has it already.
const UNREAD = '<g><circle cx="630.5" cy="1805.5" r="21.5" fill="#ff625b"/><text x="630.5" y="1814.5" font-size="26" text-anchor="middle" fill="#2a0f0d">2</text></g>', badged = ['home-live', 'progress-live', 'insights-live'];
const kinds = { home: [['home-live', home]], progress: [['progress-live', progress], ['insights-live', insights]], balance: [['balance-live', balance]], emergers: [['emergers'], ['groups']], log: [['activities'], ['events']] }, t0 = Date.now(); let ids = 0;
// Turns <div class="ph" data-live="home"> into a phone and returns a function that shows a state in it
window.Live = ph => {
  const views = kinds[ph.dataset.live], draws = [], first = $('img', ph); // the page already holds the first screen, so it is kept and not loaded again
  ph.innerHTML = `<div class="ph-s">${views.map(([src, kind], i) => `<div class="view">${shot(src, i ? '' : ph.dataset.alt || '')}${kind ? `<svg class="lv" viewBox="0 0 900 1957" aria-hidden="true">${kind.frame(++ids)}${badged.includes(src) ? UNREAD : ''}</svg>` : ''}</div>`).join('')}${views.length > 1 ? '<i class="flip"></i><i class="flip"></i>' : ''}</div>`;
  if (first) $('img', ph).replaceWith(first);
  $$('.view', ph).forEach((v, i) => { if (!views[i][1]) return; const k = {}; $$('[data-k]', v).forEach(e => k[e.dataset.k] = e); draws.push(s => views[i][1].draw(k, s));
    if (k.clock) { const tick = () => { const s = 78412 + Math.floor((Date.now() - t0) / 1000), p = n => String(n).padStart(2, '0'); k.clock.textContent = `${Math.floor(s / 3600) % 24}h ${p(Math.floor(s / 60) % 60)}m ${p(s % 60)}s`; }; tick(); if (!calm) setInterval(() => document.hidden || !ph.offsetParent || tick(), 1000); } });
  $$('.flip', ph).forEach((f, i) => f.addEventListener('click', () => ph.dispatchEvent(new CustomEvent('flip', { detail: i, bubbles: true })))); ph.addEventListener('flip', e => ph.classList.toggle('two', e.detail === 1));
  return s => draws.forEach(d => d(s));
};
window.MILESTONES = MS; window.STAGES = STAGES; }
