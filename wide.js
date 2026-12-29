{ // menus, announcement bar, comparison panel, stacking cards, timed list, film
const $$ = (s, r = document) => [...r.querySelectorAll(s)], still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tell = document.querySelector('.tell');
if (tell) tell.querySelector('button').addEventListener('click', () => tell.remove());
const menus = $$('.has'); let wait, since = 0;
const show = m => { clearTimeout(wait); if (m && !m.classList.contains('open')) since = Date.now(); menus.forEach(x => { x.classList.toggle('open', x === m); x.querySelector('.top').setAttribute('aria-expanded', x === m); }); };
menus.forEach(m => {
  m.addEventListener('pointerenter', e => e.pointerType === 'mouse' && show(m));
  m.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') wait = setTimeout(show, 160); });
  m.querySelector('.top').addEventListener('click', e => { if (e.detail === 0 || !matchMedia('(hover:hover)').matches) show(m.classList.contains('open') && Date.now() - since > 400 ? null : m); });
});
addEventListener('keydown', e => e.key === 'Escape' && show(null));
document.addEventListener('click', e => { if (!e.target.closest('.has')) show(null); });
$$('.desk').forEach(d => {
  const data = JSON.parse(d.dataset.runs); let grid = Object.keys(data).pop(), what = 'time';
  const draw = () => { const r = data[grid][what], top = Math.max(...r);
    d.querySelector('h2').textContent = grid + '-bus grid';
    $$('.lane', d).forEach((l, i) => { l.querySelector('i').style.width = r[i] / top * 100 + '%'; l.querySelector('.v').textContent = r[i].toLocaleString('en-US') + (what === 'time' ? ' s' : ' J'); });
    $$('[data-grid]', d).forEach(b => b.setAttribute('aria-pressed', b.dataset.grid === grid)); $$('[data-what]', d).forEach(b => b.setAttribute('aria-pressed', b.dataset.what === what)); };
  d.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.grid) grid = b.dataset.grid; if (b.dataset.what) what = b.dataset.what; draw(); });
  draw();
});
$$('.set').forEach(set => { const cards = $$('.big-card', set); cards.forEach((c, i) => c.style.setProperty('--i', i));
  if (still) return; let due = false;
  const place = () => { due = false; cards.forEach((c, i) => { const n = cards[i + 1]; if (!n || getComputedStyle(c).position !== 'sticky') { c.style.transform = c.style.clipPath = ''; return; }
    const t = Math.max(0, Math.min(1, 1 - (n.getBoundingClientRect().top - c.getBoundingClientRect().top - 34) / c.offsetHeight)); c.style.transform = `scale(${1 - t * .016})`;
    // a covered card is clipped, so the visitor log counts time only for the card in view
    const over = c.getBoundingClientRect().bottom - n.getBoundingClientRect().top - 24; c.style.clipPath = over > 0 ? `inset(0 0 ${Math.round(over)}px 0)` : ''; }); };
  addEventListener('scroll', () => { if (!due) { due = true; requestAnimationFrame(place); } }, { passive: true }); });
$$('.open-list').forEach(box => { const list = $$('details', box), pics = $$('.sheet', box); let auto = !still, seen = false, t;
  const next = () => { clearTimeout(t); if (auto && seen) t = setTimeout(() => { const i = list.findIndex(d => d.open); pick((i + 1) % list.length); }, 7000); };
  const pick = i => { list.forEach((d, j) => d.open = j === i); pics.forEach((p, j) => p.classList.toggle('on', j === i)); next(); };
  list.forEach((d, i) => d.querySelector('summary').addEventListener('click', e => { e.preventDefault(); auto = false; box.classList.remove('timed'); pick(i); }));
  const eye = new IntersectionObserver(([e]) => { seen = e.isIntersecting; box.classList.toggle('timed', auto && seen); next(); }, { threshold: .35 }); eye.observe(box); });
$$('[data-play]').forEach(b => b.addEventListener('click', () => { const v = document.getElementById(b.dataset.play); v.controls = true; v.classList.add('on'); v.play().catch(() => {}); v.focus(); }));
// The Concept: the gravity switch. Starts flat and bends by itself the first time it is seen; the buttons take over after that
$$('.twin').forEach(t => {
  const [off, on] = $$('button', t), set = v => { t.dataset.on = v; on.setAttribute('aria-pressed', v == 1); off.setAttribute('aria-pressed', v == 0); };
  let mine = true; off.addEventListener('click', () => { mine = false; set(0); }); on.addEventListener('click', () => { mine = false; set(1); });
  if (still) return;
  set(0); const o = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { o.disconnect(); setTimeout(() => mine && set(1), 1400); } }, { threshold: .55 }); o.observe(t.querySelector('figure'));
});
// A story's side column that is taller than the window scrolls until its last line shows, then stays
const side = document.querySelector('.ar aside .stay');
if (side) { const fit = () => side.style.setProperty('--stay', Math.min(84, innerHeight - side.offsetHeight - 24) + 'px'); fit(); addEventListener('resize', fit); addEventListener('load', fit); }
// A film that starts by itself, silent, once it is on screen; not for people who asked for less motion or less data
$$('video.selfplay').forEach(v => { if (still || (navigator.connection && navigator.connection.saveData)) return;
  let mine = true; const o = new IntersectionObserver(([e]) => { if (!mine) return; if (e.isIntersecting) v.play().catch(() => {}); else if (!v.paused) v.pause(); }, { threshold: .4 }); o.observe(v);
  v.addEventListener('click', () => { mine = false; }); v.addEventListener('ended', () => { mine = false; }); });
}
