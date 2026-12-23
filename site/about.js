/* About Us: the example month, the three principles and the mountain behind the page. */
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
  const show = d => { d = Math.round(d); if (d === shown) return; shown = d; const m = MONTH.at(d), end = d === 30;
    k.say.textContent = end ? 'One setback doesn\'t erase your progress.' : `Day ${d}`; k.streak.textContent = days(m.streak); k.total.textContent = days(m.total); k.got.textContent = [1, 3, 7, 14].filter(n => n <= d).length;
    k.days.textContent = m.total; k.of.textContent = `out of ${days(d)} porn-free`; k.bal.textContent = m.balance; k.bal.closest('.ebar').style.setProperty('--b', barAt(m.balance));
    k.bsay.textContent = end ? `Here it goes from ${MONTH.at(29).balance} to ${m.balance}, not back to 0.` : 'Everyone starts at 50.';
    dots.forEach((c, i) => c.classList.toggle('off', i >= d)); box.classList.toggle('back', end);
    range.value = d; range.setAttribute('aria-valuetext', end ? 'Day 30, relapse' : `Day ${d}`); range.parentNode.style.setProperty('--p', (d - 1) / 29); };
  const stop = () => { turn++; run?.stop(); run = null; };
  const play = () => { stop(); if (calm) return show(30); show(1); const mine = turn; run = animate(1, 29, { duration: 4.6, ease: 'linear', onUpdate: d => mine === turn && show(d), onComplete: () => { if (mine !== turn) return; const t = setTimeout(() => { run = null; show(30); }, 900); run = { stop: () => clearTimeout(t) }; } }); };
  range.addEventListener('input', () => { stop(); show(+range.value); }); $('#again').addEventListener('click', play);
  if (!calm) inView($('.arc', box), () => { play(); }, { amount: .6 });
  // The mountain is sharp at the top, then gives way to the same soft picture as on Home, which stays in the background while you read
  const peak = $('.peak'), veil = $('.veil'), out = $('.out');
  onRoll('about', () => { peak.style.opacity = ramp(innerHeight * .85 - scrollY, 0, innerHeight * .7).toFixed(3); veil.style.opacity = (.62 * ramp(scrollY, innerHeight * .5, innerHeight) * (1 - ramp(innerHeight - out.getBoundingClientRect().top, 0, innerHeight * .6))).toFixed(3); });
}
const ways = $$('.way'); ways.forEach(w => $('button', w).addEventListener('click', () => ways.forEach(o => { const on = o === w; o.classList.toggle('on', on); $('button', o).setAttribute('aria-expanded', on); }))); }
