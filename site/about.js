/* About Us: the example month, the six principles and the promises that pass by. */
// Thirty days with a relapse on the last one. The balance comes from the app's rules in live.js; the plan is how many activities are logged a day.
{ const s = window.journey(31, [30], [[1, 2, 1, 0, 2, 1, 1], [1, 2, 1, 1, 2, 0, 1], [1, 2, 2, 1, 2, 2, 2], [2, 2, 1, 2, 2, 1, 2], [2, 0]]);
window.MONTH = { at: d => ({ streak: d === 30 ? 0 : d, total: Math.min(d, 29), percent: Math.round(Math.min(d, 29) / d * 100), balance: s.curve[d - 1] }) };
// Where a balance sits on the bar, as in the app
window.barAt = b => (.0299 + (b <= 50 ? b / 150 : 1 / 3 + (b - 50) / 75) * .9407).toFixed(4); }
// page
{ const box = $('#mth'), { animate, inView } = Motion;
if (box) {
  const k = Object.fromEntries($$('[data-m]', box).map(e => [e.dataset.m, e])), dots = $$('circle', box), range = $('#md'), days = n => `${n} ${n === 1 ? 'day' : 'days'}`;
  let shown = 30, run = null, turn = 0;
  const show = d => { d = Math.round(d); if (d === shown) return; shown = d; const m = MONTH.at(d), end = d === 30, got = [1, 3, 7, 14].filter(n => n <= d);
    k.streak.textContent = m.streak; k.unit.textContent = m.streak === 1 ? 'day' : 'days'; k.say.textContent = end ? 'Day 30. A relapse.' : `Day ${d}`;
    k.s2.textContent = days(m.streak); k.total.textContent = days(m.total); k.pct.textContent = m.percent + '%'; k.of.textContent = `${m.total} of ${days(d)}`;
    k.bal.textContent = m.balance; k.bal.closest('.ebar').style.setProperty('--b', barAt(m.balance));
    k.msay.textContent = end ? 'All four are still yours.' : `${got.length} of 4 reached`; k.bsay.textContent = end ? `Down from ${MONTH.at(29).balance} on day 29. It doesn't go back to where you started.` : 'Everyone starts at 50.';
    $$('[data-ms]', box).forEach(e => e.classList.toggle('on', +e.dataset.ms <= d)); dots.forEach((c, i) => c.classList.toggle('off', i >= d)); box.classList.toggle('back', end);
    range.value = d; range.setAttribute('aria-valuetext', end ? 'Day 30, relapse' : `Day ${d}`); range.parentNode.style.setProperty('--p', (d - 1) / 29); };
  const stop = () => { turn++; run?.stop(); run = null; };
  const play = () => { stop(); if (calm) return show(30); show(1); const mine = turn; run = animate(1, 29, { duration: 4.6, ease: 'linear', onUpdate: d => mine === turn && show(d), onComplete: () => { if (mine !== turn) return; const t = setTimeout(() => { run = null; show(30); }, 1000); run = { stop: () => clearTimeout(t) }; } }); };
  range.addEventListener('input', () => { stop(); show(+range.value); }); $('#again').addEventListener('click', play);
  if (!calm) inView($('.arc', box), () => { play(); }, { amount: .6 });
}
const ways = $$('.way'); ways.forEach(w => $('button', w).addEventListener('click', () => ways.forEach(o => { const on = o === w; o.classList.toggle('on', on); $('button', o).setAttribute('aria-expanded', on); })));
// Each promise lights up as it passes the middle of the window and fades when the next one comes
const lines = $$('.hype li'), sky = $('.sky.high img'), low = $('.sky.low img');
onRoll('about', () => { if (calm) return; sky.style.transform = `translate(-50%, ${(scrollY * .16).toFixed(1)}px)`; low.style.transform = `translate(-50%, ${((1 - travel($('.out'))) * -90).toFixed(1)}px)`;
  lines.forEach(l => { const r = l.getBoundingClientRect(), m = (r.top + r.height / 2) / innerHeight; l.style.opacity = (m > .56 ? .14 + .86 * ramp(.95 - m, 0, .39) : .4 + .6 * ramp(m, .22, .5)).toFixed(3); }); }); }
