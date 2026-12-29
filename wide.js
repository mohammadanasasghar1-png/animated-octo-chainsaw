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
}
