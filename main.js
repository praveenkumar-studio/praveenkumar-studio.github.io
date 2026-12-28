import { videos, rows, filters, jobs, tools, needs } from './data.js?v=1';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, mouse = matchMedia('(hover:hover) and (pointer:fine)').matches, by = Object.fromEntries(videos.map(v => [v.id, v]));
const MAIL = 'pkdigitalmarketingofficial@gmail.com';

/* menu and top bar */
const menu = $('#menu'), burger = $('.burger'), bar = $('#top');
const setMenu = on => { menu.classList.toggle('on', on); menu.inert = !on; burger.setAttribute('aria-expanded', on); document.body.classList.toggle('open', on); };
burger.onclick = () => setMenu(!menu.classList.contains('on')); menu.onclick = e => { if (e.target.closest('a')) setMenu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('on')) { setMenu(false); burger.focus(); } });

/* first screen: the role and the colour change together */
const hero = $('.hero'), role = $('.role i'), ROLES = [['Motion designer', 'script'], ['Digital marketer', 'market'], ['Video editor', 'edit'], ['Script writer', 'motion'], ['Camera person', 'shoot']];
$('.move').innerHTML = [...'move'].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('');
let ri = 0; if (!calm) setInterval(() => { if (document.hidden || scrollY > innerHeight) return; const [t, k] = ROLES[++ri % ROLES.length]; role.textContent = t; role.classList.remove('in'); void role.offsetWidth; role.classList.add('in'); hero.style.setProperty('--c', getComputedStyle(document.documentElement).getPropertyValue('--' + k)); }, 2800);

/* words on the ease curve */
const tp = $('.curve textPath'), LINE = 'Launch films  ◆  Explainers  ◆  Documentary edits  ◆  Reels  ◆  Product animation  ◆  Scripts  ◆  Marketing  ◆  '; tp.textContent = LINE.repeat(3).replace(/ {2}/g, '\u00a0\u00a0');
let lap = 0, slip = 0; const measure = () => { try { lap = tp.getComputedTextLength() / 3; } catch { lap = 0; } }; document.fonts.ready.then(measure);

/* five beats: a function of the scroll position, so it plays both ways */
const says = $('.says'), beats = $$('.beat'), parts = $$('.all>i>*'), S = 6.1, out = t => 1 - Math.pow(1 - clamp(t), 3), back = t => { t = clamp(t); return 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2); };
let lastP = -1;
function talk() { if (calm) return; const r = says.getBoundingClientRect(), vh = innerHeight; if (r.top > vh || r.bottom < -vh) return;
  const p = clamp(-r.top / (r.height - vh)) * S + clamp((vh - r.top) / vh) * .3 - .3; if (Math.abs(p - lastP) < .0005) return; lastP = p; const R = (innerWidth + vh) / 2 * 1.02;
  beats.forEach((b, i) => { const t = p - i * .97 + .28, on = t > 0 && (i === 5 || t < 1.5); b.style.visibility = on ? 'visible' : 'hidden'; if (!on) return;
    b.style.setProperty('--d', R * Math.pow(clamp(t / .42), 1.7) + 'px');
    if (i < 5) { const a = back((t - .12) / .4); b.style.setProperty('--z', (.35 + .65 * a + clamp(t - .5) * .09).toFixed(4)); b.style.setProperty('--q', ((1 - a) * (i % 2 ? 14 : -14)).toFixed(2) + 'deg'); $$('img', b).forEach((m, k) => { const g = back((t - .3 - k * .1) / .38); m.style.setProperty('--g', Math.max(0, g).toFixed(4)); m.style.setProperty('--q2', ((1 - g) * 70 + (t - .7) * (k % 2 ? -22 : 22)).toFixed(2) + 'deg'); m.style.setProperty('--dy', ((.7 - t) * 90).toFixed(1) + 'px'); }); }
    else parts.forEach((w, k) => w.style.setProperty('--o', (.14 + .86 * clamp((t - .34) * 1.75 * parts.length - k * 1)).toFixed(3))); }); }

/* headings, numbers */
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' }); $$('.up').forEach(h => seen.observe(h));
const count = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const b = e.target, n = +b.dataset.n, t0 = performance.now(); count.unobserve(b); const go = t => { const k = clamp((t - t0) / 1300), v = Math.round(n * (1 - Math.pow(1 - k, 4))); b.textContent = v + b.dataset.s; if (k < 1) requestAnimationFrame(go); }; requestAnimationFrame(go); }), { threshold: .4 }); if (!calm) $$('.cell b').forEach(b => count.observe(b));

/* five jobs */
const tabs = $('.tabs'), card = $('.card'); let now = -1;
jobs.forEach((j, i) => { const b = document.createElement('button'); b.type = 'button'; b.role = 'tab'; b.id = 'tab-' + j.key; b.textContent = j.name; b.style.setProperty('--k', `var(--${j.key})`); b.setAttribute('aria-controls', 'job'); b.onclick = () => pick(i, true); b.onkeydown = e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const n = (i + d + jobs.length) % jobs.length; pick(n); tabs.children[n].focus(); } }; tabs.append(b); });
function pick(i, tap) { if (i === now) return; now = i; const j = jobs[i]; [...tabs.children].forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; }); card.setAttribute('aria-labelledby', 'tab-' + j.key); card.style.setProperty('--k', `var(--${j.key})`); $('h3', card).textContent = j.name; $('p', card).textContent = j.text; const see = $('.see', card); see.replaceChildren(...j.see.map(s => { if (Array.isArray(s)) { const a = document.createElement('a'); a.href = s[0]; a.textContent = s[1]; return a; } const b = document.createElement('button'); b.type = 'button'; b.textContent = by[s].title; b.onclick = () => play(s, j.see); return b; }));
  const m = new Image(); m.src = `img/${j.pic}.webp`; m.alt = ''; m.style.cssText = j.at; $('.pic', card).replaceChildren(m); if (j.extra) { const x = new Image(); x.src = `img/${j.extra[0]}.webp`; x.alt = ''; x.className = 'extra'; x.style.cssText = j.extra[1]; $('.pic', card).append(x); } if (tap && innerWidth <= 900) card.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'nearest' }); }
pick(3); addEventListener('load', () => jobs.forEach(j => { new Image().src = `img/${j.pic}.webp`; }));

/* tools */
$('.tools ul').innerHTML = [0, 1, 2, 3].map(n => tools.map(([s, name, bg, ink]) => `<li${n ? ' aria-hidden="true"' : ''}><i aria-hidden="true" style="background:${bg};color:${ink}">${s}</i>${name}</li>`).join('')).join('');

/* rows of videos: they drift, and can be dragged */
const watch = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: on }) => { if (on && !calm) { if (!v.src) v.src = v.dataset.src; v.play().then(() => v.classList.add('on'), () => {}); } else v.pause(); }), { rootMargin: '0px 120px' });
const tile = (v, copy) => `<button class="vid" type="button" data-id="${v.id}" style="--a:${v.w / v.h};--k:var(--${v.job})"${copy ? ' tabindex="-1" aria-hidden="true"' : ''}><span class="shot"><img src="media/${v.id}.webp" alt="" loading="lazy" draggable="false"><video data-src="clips/${v.id}.mp4" muted loop playsinline preload="none"></video></span><strong>${v.title}</strong><small>${v.kind}</small></button>`;
const reels = $$('.reel').map((el, r) => { const belt = $('.belt', el), ids = rows[r]; belt.innerHTML = [0, 1].map(c => ids.map(id => tile(by[id], c)).join('')).join(''); $$('video', belt).forEach(v => watch.observe(v));
  const o = { el, belt, x: 0, v: 0, dir: r ? 1 : -1, hold: false, w: 0, near: false }; let px = 0, moved = 0, id = null;
  el.addEventListener('pointerdown', e => { if (e.button) return; px = e.clientX; moved = 0; id = e.pointerId; o.v = 0; });
  addEventListener('pointermove', e => { if (e.pointerId !== id) return; const d = e.clientX - px; px = e.clientX; moved += Math.abs(d); if (moved > 6) { o.grab = true; el.classList.add('drag'); } o.x += d; o.v = d; });
  const drop = e => { if (e.pointerId !== id) return; id = null; o.grab = false; el.classList.remove('drag'); }; addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
  el.addEventListener('click', e => { const b = e.target.closest('.vid'); if (b && moved <= 6) play(b.dataset.id, ids); });
  el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') o.hold = true; }); el.addEventListener('pointerleave', () => { o.hold = false; });
  el.addEventListener('focusin', e => { const b = e.target.closest('.vid'); if (!b || !b.matches(':focus-visible')) return; el.scrollLeft = 0; o.key = true; o.x = -(b.offsetLeft - (innerWidth - b.offsetWidth) / 2); }); el.addEventListener('focusout', () => { o.key = false; });
  new IntersectionObserver(([e]) => { o.near = e.isIntersecting; }).observe(el); new ResizeObserver(() => { o.w = belt.scrollWidth / 2; }).observe(belt); return o; });
function roll(dt) { reels.forEach(o => { if (!o.near || !o.w) return; if (!o.grab) { o.x += o.v; o.v *= Math.pow(.94, dt * 60); if (!o.hold && !o.key && !calm) o.x += o.dir * dt * 34; } o.x = ((o.x % o.w) - o.w) % o.w; o.belt.style.transform = `translate3d(${o.x.toFixed(2)}px,0,0)`; }); }

/* list with filters, and a small preview that follows the mouse */
const list = $('.list'), more = $('.more'), fl = $('.filters'); let tag = 'All', all = false;
fl.innerHTML = filters.map(([k, n]) => `<button type="button" data-k="${k}" aria-pressed="${k === 'All'}">${n}</button>`).join('');
const fill = () => { const L = videos.filter(v => tag === 'All' || v.tags.split(' ').includes(tag)), show = all || tag !== 'All' ? L : L.slice(0, 8); more.hidden = more.style.display = ''; more.style.display = show.length < L.length ? '' : 'none'; more.textContent = `Show all ${L.length} videos`; list.innerHTML = show.map(v => `<li style="--k:var(--${v.job})"><button type="button" data-id="${v.id}"><b>${v.title}</b><span>${v.kind}</span><i aria-hidden="true"></i></button></li>`).join(''); };
fl.onclick = e => { const b = e.target.closest('button'); if (!b) return; tag = b.dataset.k; $$('button', fl).forEach(x => x.setAttribute('aria-pressed', x === b)); fill(); }; more.onclick = () => { all = true; fill(); list.children[8]?.firstChild.focus({ preventScroll: true }); };
list.onclick = e => { const b = e.target.closest('button'); if (b) play(b.dataset.id, $$('button', list).map(x => x.dataset.id)); }; fill();
const peek = $('.peek'), pv = $('video', peek), P = { x: 0, y: 0, tx: 0, ty: 0, on: false };
if (mouse) { list.addEventListener('pointerover', e => { const b = e.target.closest('button'); if (!b) return; const src = `clips/${b.dataset.id}.mp4`; if (!pv.src.endsWith(src)) { pv.poster = `clips/${b.dataset.id}.webp`; pv.src = src; const v = by[b.dataset.id]; peek.style.aspectRatio = v.w / v.h; if (!calm) pv.play().catch(() => {}); } if (!P.on) { P.x = P.tx; P.y = P.ty; } P.on = true; peek.classList.add('on'); });
  list.addEventListener('pointerleave', () => { P.on = false; peek.classList.remove('on'); pv.pause(); }); addEventListener('pointermove', e => { P.tx = e.clientX; P.ty = e.clientY; }, { passive: true }); }

/* player */
const box = $('#player'), film = $('#player video'); let queue = [], at = 0;
function play(id, ids = [id]) { queue = ids; at = ids.indexOf(id); load(); if (!box.open) { box.showModal(); document.documentElement.style.overflow = 'hidden'; } }
function load() { const v = by[queue[at]]; film.src = `media/${v.id}.mp4`; film.poster = `media/${v.id}.webp`; film.style.aspectRatio = v.w / v.h; $('#ptitle').textContent = v.title; $('.meta p', box).textContent = v.credit + (v.silent ? ' This one has no sound.' : ''); $$('.meta .btn', box).forEach(b => { b.hidden = queue.length < 2; b.style.display = queue.length < 2 ? 'none' : ''; }); film.play().catch(() => {}); }
const step = d => { at = (at + d + queue.length) % queue.length; load(); }; $('.prev').onclick = () => step(-1); $('.next').onclick = () => step(1); $('.x').onclick = () => box.close();
box.addEventListener('close', () => { film.pause(); film.removeAttribute('src'); film.load(); document.documentElement.style.overflow = ''; }); box.addEventListener('click', e => { if (e.target === box || e.target.classList.contains('screen')) box.close(); });

/* contact: the choices write the email */
const nb = $('.needs'), mail = $('#write'); nb.innerHTML = needs.map(n => `<label><input type="checkbox" value="${n}"><span>${n}</span></label>`).join('');
nb.onchange = () => { const c = $$('input:checked', nb).map(i => i.value); mail.href = `mailto:${MAIL}` + (c.length ? `?subject=${encodeURIComponent('Project: ' + c.join(', '))}&body=${encodeURIComponent(`Hi Praveen,\n\nI need: ${c.join(', ')}.\n\nWhat it is about:\n\nWhen I need it:\n\n`)}` : ''); };
const toast = $('.toast'); let tt; const say = t => { toast.textContent = t; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 2600); };
$('#copy').onclick = async () => { try { await navigator.clipboard.writeText(MAIL); say('Email address copied'); } catch { say(MAIL); } };

/* one loop for everything that moves */
const gem = $('.gem i'), M = { x: 0, y: 0, tx: 0, ty: 0 }; addEventListener('pointermove', e => { M.tx = e.clientX / innerWidth * 2 - 1; M.ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
let last = performance.now(), sy = scrollY, up = 0, three = null;
function tick(t) { requestAnimationFrame(tick); const dt = Math.min(.05, (t - last) / 1000); last = t; const y = scrollY, dy = y - sy; sy = y;
  if (dy) { up = dy > 0 ? Math.max(0, up) + dy : Math.min(0, up) + dy; if (up > 90 && y > innerHeight * .6) bar.classList.add('away'); else if (up < -30 || y < 200) bar.classList.remove('away'); }
  const k = 1 - Math.exp(-dt * 5); M.x += (M.tx - M.x) * k; M.y += (M.ty - M.y) * k; talk(); roll(dt);
  if (y < innerHeight * 1.6 && !calm) { gem.style.setProperty('--tilt', (M.x * 7 + y * .05).toFixed(2) + 'deg'); if (three) three(t / 1000, dt, M); if (lap) { slip = (slip + dt * 70 + Math.abs(dy) * .35) % lap; tp.setAttribute('startOffset', -slip); } }
  if (P.on) { const q = 1 - Math.exp(-dt * 11); P.x += (P.tx - P.x) * q; P.y += (P.ty - P.y) * q; const w = peek.offsetWidth, h = peek.offsetHeight; peek.style.transform = `translate(${clamp(P.x + 30, 0, innerWidth - w - 12)}px,${clamp(P.y - h / 2, 12, innerHeight - h - 12)}px) rotate(${((P.tx - P.x) * .05).toFixed(2)}deg)`; } }
requestAnimationFrame(tick);

/* the live 3D character takes the place of the picture on bigger screens: he looks at your mouse */
const small = innerWidth < 900 || calm || navigator.connection?.saveData;
if (!small) addEventListener('load', () => (window.requestIdleCallback || setTimeout)(async () => { try { const { live } = await import('./hero3d/live.js?v=1'); three = await live($('.stage canvas'), $('.stage')); } catch (e) { console.warn('3D character not started, the picture stays', e); } }));
