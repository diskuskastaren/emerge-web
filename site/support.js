/* Support: one category at a time, a search that stays on the page, and links straight to an answer.
   On a wide screen the questions stand to the left and the chosen answer to the right; on a phone each answer opens under its question.
   Without this file all forty questions are shown under each other. */
(() => {
  const root = $('[data-page=support]'); if (!root) return;
  const form = $('.s-find', root), input = $('#s-q', root), wipe = $('#s-x', root), box = $('.s-faq', root), hits = $('#s-hits', root), none = $('#s-none', root), count = $('#s-count', root), pick = $('#s-cat', root);
  const cats = $$('.s-cat', root), tabs = $$('.s-nav a', root), items = $$('.s-cat details', root).map(d => ({ d, home: d.parentNode }));
  const wide = matchMedia('(min-width:901px)'), panel = $('.s-panel', root);
  let cat = cats[0].id, finding = false, timer;
  items.forEach(o => $('.s-an', o.d).dataset.q = $('h4', o.d).textContent);

  const paint = () => {
    cats.forEach(c => c.hidden = finding || c.id !== cat);
    tabs.forEach(a => !finding && a.hash.slice(1) === cat ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    pick.value = cat; root.classList.toggle('finding', finding); settle();
  };
  const shut = d => { d.open = false; d.classList.remove('open'); $('.an', d).style.height = ''; };
  // The wide screen always shows exactly one answer, and the panel is at least as tall as it
  const only = d => { items.forEach(o => { if (o.d !== d) shut(o.d); }); d.open = true; d.classList.add('open'); $('.an', d).style.cssText = ''; fit(); };
  const fit = () => { const a = wide.matches && $$('details[open] .s-an', panel).find(x => x.offsetParent); panel.style.minHeight = a ? Math.max(430, a.offsetHeight + 10) + 'px' : ''; };
  const settle = () => { if (!wide.matches) return fit(); const list = finding ? hits : $('.s-list', cats.find(c => c.id === cat)), d = $('details[open]', list) || $('details', list); d ? only(d) : fit(); };
  root.addEventListener('click', e => { const s = e.target.closest('.s-list summary'); if (s && wide.matches) { e.preventDefault(); e.stopImmediatePropagation(); only(s.parentNode); if (panel.getBoundingClientRect().top < 0) box.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); } }, true);
  wide.addEventListener('change', settle); addEventListener('resize', fit); document.fonts?.ready.then(fit);
  const choose = id => { if (finding) clear(); cat = id; paint(); };

  // Words are compared without endings, so "relapsed" finds "relapse". Nothing typed here is sent or saved.
  const SKIP = new Set('a an and are as at be but by can could did do does for from get got had has have how i if in into is it its me my of on or our so should that the their there they this to was we what when where which who why will with would you your'.split(' '));
  const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g, '').match(/[a-z0-9]+/g) || [];
  const stem = w => w.length < 4 ? w : w.replace(/(?:ing|ed|es|s|e)$/, m => w.length - m.length >= 3 ? '' : m);
  const words = s => [...new Set(plain(s).map(stem))];
  items.forEach(o => { const q = $('h4', o.d).textContent, c = $('small', o.d).textContent, a = $('.s-an', o.d).cloneNode(true); $('.s-link', a).remove(); a.querySelectorAll('p,li,td,th').forEach(x => x.append(' ')); o.parts = [[10, words(q)], [6, words(o.d.dataset.keys)], [4, words(o.d.dataset.syn)], [3, words(c)], [1.5, words(a.textContent)]]; });
  // One letter wrong, missing, extra or swapped with its neighbour
  const near = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; const x = a.slice(i), y = b.slice(i); return x.slice(1) === y.slice(1) || x === y.slice(1) || x.slice(1) === y || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2)); };
  const worth = (o, t, same) => o.parts.reduce((s, [w, list]) => s + (list.some(x => same(x, t)) ? w * (list.includes(t) ? 1.2 : 1) : 0), 0);
  const find = text => {
    const all = plain(text), terms = [...new Set((all.some(w => !SKIP.has(w)) ? all.filter(w => !SKIP.has(w)) : all).map(stem))]; if (!terms.length) return [];
    const start = (x, t) => x.startsWith(t), rows = items.map(() => ({ n: 0, s: 0 }));
    terms.forEach(t => { let p = items.map(o => worth(o, t, start)); if (t.length > 3 && !p.some(Boolean)) p = items.map(o => worth(o, t, near)); p.forEach((v, i) => { if (v) { rows[i].n++; rows[i].s += v; } }); });
    const best = Math.max(...rows.map(r => r.n)); // every word if possible, otherwise the answers that match the most of them
    return best < terms.length / 2 || !best ? [] : items.map((o, i) => ({ o, ...rows[i] })).filter(r => r.n === best).sort((a, b) => b.s - a.s).map(r => r.o);
  };
  const olds = $$('.s-list>.s-old', root).map(e => [e, e.nextElementSibling]);
  const back = () => { items.forEach(o => { shut(o.d); o.home.append(o.d); }); olds.forEach(([e, d]) => d.before(e)); };
  const search = () => {
    const text = input.value.trim(); wipe.hidden = !input.value; clearTimeout(timer);
    if (!text) { if (finding) { finding = false; back(); hits.hidden = none.hidden = true; count.textContent = ''; paint(); } return; }
    const list = find(text); back(); finding = true; list.forEach(o => hits.append(o.d));
    hits.hidden = !list.length; none.hidden = !!list.length; paint();
    timer = setTimeout(() => { count.textContent = list.length ? `${list.length} ${list.length === 1 ? 'answer' : 'answers'}` : 'No answers found.'; }, 250);
  };
  const clear = () => { input.value = ''; search(); };

  input.addEventListener('input', search);
  wipe.addEventListener('click', () => { clear(); input.focus(); });
  form.addEventListener('submit', e => { e.preventDefault(); if (finding) $('summary', hits)?.focus(); });
  tabs.forEach(a => a.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); choose(a.hash.slice(1)); try { history.replaceState(history.state, '', a.hash); } catch { } const y = box.getBoundingClientRect().top; if (y < -40) box.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); }));
  pick.addEventListener('change', () => choose(pick.value));
  root.addEventListener('keydown', e => {
    if (e.key === 'Escape' && input.value) { e.preventDefault(); clear(); return input.focus(); }
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!step) return;
    const rows = $$('.s-panel summary', root).filter(s => s.offsetParent), at = rows.indexOf(document.activeElement);
    if (document.activeElement === input ? step < 0 || !finding : at < 0) return;
    e.preventDefault(); const to = document.activeElement === input ? rows[0] : at + step < 0 ? input : rows[at + step]; to?.focus();
  });
  $$('.s-link', root).forEach(b => b.addEventListener('click', async () => { const u = (window.REAL ? location.origin : 'https://myemerge.app') + '/support#' + b.dataset.link; try { await navigator.clipboard.writeText(u); note('Link copied'); } catch { note(u); } }));

  // Called by core.js for every link to a place on a page: shows the category it is in, and gives back the question if the place is inside one
  window.reveal = spot => { if (!root.contains(spot)) return; const from = spot; if (spot.matches('.s-list>.s-old')) spot = $('#' + spot.id + '~details', root); const o = items.find(o => o.d.contains(spot)), c = o ? o.home.parentNode : spot.closest('.s-cat'); if (c || spot.id === 'faq') { if (finding) clear(); } if (c) choose(c.id); const to = o?.d || spot;
    if (o && wide.matches) only(o.d);
    // The answer stands at the top of the panel, so a link to any question stops there and not at its row in the list
    if (c) [to, from].forEach(x => x.style.scrollMarginTop = wide.matches ? x.getBoundingClientRect().top - box.getBoundingClientRect().top + 'px' : '');
    return to; };
  form.hidden = $('.s-pick', root).hidden = false; root.classList.add('s-js'); paint();
})();
