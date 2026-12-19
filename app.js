// Draws the whole site from data.js (pictures, people, events, connections) and papers.js (the writing).
// You should not need to change this file to add content.
{
const D = window.PORTFOLIO, PAPERS = window.PAPERS, IMG = 'images/';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const nav = (how, url) => { try { history[how](null, '', url); } catch {} }; // some viewers do not allow changing the address
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, coarse = matchMedia('(pointer: coarse)').matches;
const MONTHS = ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const day = e => e.when || [e.date[1] && MONTHS[e.date[1]] + (e.date[2] ? ' ' + e.date[2] + ',' : ''), e.date[0]].filter(Boolean).join(' ');
const paper = id => PAPERS.find(p => p.id === id);
const image = f => D.images.find(i => i.file === f);
document.documentElement.classList.toggle('coarse', coarse);
document.body.classList.toggle('notes', !!D.draftNotes);

/* ---------- visitors' own additions, kept in their browser only ---------- */
const KEY = 'portrait-additions';
let mine = { people: [], links: [], events: [], sources: {} };
try { mine = JSON.parse(localStorage.getItem(KEY)) || mine; } catch {}
const add = m => { D.people.push(...m.people); D.links.push(...m.links); D.events.push(...m.events); Object.assign(D.sources, m.sources); };
add(mine);

/* ---------- cover, reflection, papers, sources ---------- */
const cover = D.scenes.find(s => s.id === 's-1911');
$('#cover').innerHTML = `<div class="words"><h1>${esc(D.title)}</h1><p class="ar" lang="ar">${esc(D.arabic)}</p><p class="sub">${esc(D.subtitle)}</p>
  <div class="acts"><a class="btn" href="#reflection">Start reading</a><a class="btn" href="#board">Go to the board</a></div></div>
  <figure><div class="print"><img src="${IMG + cover.image}" alt="${esc(cover.alt)}"></div><figcaption class="plate"><b>Who made this picture?</b>${esc(cover.made)} Falastin, Jaffa.</figcaption></figure>`;

let body = window.REFLECTION.map(p => `<p>${esc(p)}</p>`).join('');
for (const q of ['You have to actively seek repressed voices and question representations that seem obvious.', 'the people being portrayed are not the ones doing the portraying', 'my “Portrait of the Arabs” was painted neither by an Arab nor by me'])
  body = body.replace(esc(q), `<mark>${esc(q)}</mark>`);
$('#reflection').innerHTML = `<header><h2>Painted neither by an Arab nor by me</h2><p>My course reflection, and the way into everything that follows.</p></header>
  <div class="body">${body}${D.visualChoices.length ? D.visualChoices.map(p => `<p>${esc(p)}</p>`).join('') : `<div class="note box"><b>Still to write: your visual choices</b>The assignment asks the reflection to cover your pictures too. Why did you choose these images? What do they say about the Arab world? Do they confirm or push back on stereotypes? What should an outsider take away? Add your answer to visualChoices in data.js and this box disappears.</div>`}</div>`;

$('#papers').innerHTML = `<h2>Five papers, one question</h2><p>Who is doing the describing? Each paper also opens from the point in the story where it belongs.</p>
  <ol>${PAPERS.map(p => `<li><a href="#paper-${p.id}"><span>${p.kind}${p.week ? ', ' + p.week : ''}</span><strong>${p.title}</strong><span>${Math.max(1, Math.round(p.words / 230))} min</span><em>${p.sub}</em></a></li>`).join('')}</ol>`;

const refs = p => p.body.filter(b => b.t === 'refs').flatMap(b => b.items);
$('#sources').innerHTML = `<h2>Where everything came from</h2>
  <p>Bibliographies for each paper, the sources behind the board, and a credit for every picture.</p>
  <h3>Bibliographies</h3>${PAPERS.map(p => `<details><summary>${p.title} (${refs(p).length})</summary><ul class="refs">${refs(p).map(r => `<li>${r}</li>`).join('')}</ul></details>`).join('')}
  <details><summary>The board (${Object.keys(D.sources).length})</summary><ul class="refs">${Object.values(D.sources).map(([t, u]) => `<li><a href="${esc(u)}">${esc(t)}</a></li>`).join('')}</ul></details>
  <h3>Image credits</h3><ul class="credits">${D.images.map(i => `<li><img loading="lazy" src="${IMG + i.file}" alt=""><b>${esc(i.title)}</b>${esc(i.by)}. ${esc(i.license)}. <a href="${esc(i.link)}">Wikimedia Commons</a></li>`).join('')}</ul>
  <h3>How this was made</h3>
  <p>The course reflection and the first reaction paper are the student’s own writing; the paper was revised with help from Claude (Anthropic), an AI model. The other four papers began as drafts by Claude. Claude also built this site and wrote the first version of the text on the story and the board. The typefaces are Alexandria and Markazi Text, both drawn for Arabic and Latin together.</p>
  <h3>Build on it</h3>
  <p>The board is meant to grow. “Add to this” on the board lets you try a new person or event and gives you the line to share. Every entry needs a source.</p><p><a class="btn" href="#board">Back to the board</a></p>`;

/* ---------- the story ---------- */
const landing = f => D.wall.find(w => w[0] === f)?.[1];
const plate = (s, t = 'Who made this picture?') => `<figcaption class="plate"><b>${t}</b>${esc(s)}</figcaption>`;
const fig = s => `<figure><div class="frame"><img src="${IMG + s.image}" alt="${esc(s.alt)}" loading="lazy"></div>${plate(s.made)}</figure>`;
$('#story').innerHTML = D.scenes.map((s, i) => {
  const on = s.image ? landing(s.image) : 'six-stories', ps = (s.papers || [s.paper]).filter(Boolean);
  const acts = `<div class="acts">${ps.map(p => `<a class="btn" href="#paper-${p}">Read “${paper(p).title}”</a>`).join('')}${on && s.year !== 'Now' ? `<a class="btn" href="#on-${on}">See it on the board</a>` : ''}</div>`;
  const head = `<p class="yr">${esc(s.year)}</p>${s.name ? `<h3 class="${s.name.length > 22 ? 'long' : Math.max(...s.name.split(/[ -]/).map(w => w.length)) > 11 ? 'word' : ''}">${esc(s.name)}</h3>` : '<h3 class="long">No name at all</h3>'}${s.by ? `<p class="by">${esc(s.by)}</p>` : '<p class="by"></p>'}`;
  if (s.full) return `<section class="scene full f-${s.field}" id="${s.id}"><img src="${IMG + s.image}" alt="${esc(s.alt)}"><div class="say">${head}<div class="right"><p class="txt">${esc(s.text)}</p>${plate(s.made)}<br>${acts}</div></div></section>`;
  const pic = !s.image ? `<figure><div class="empty" role="img" aria-label="An empty picture frame"></div>${plate(s.empty, 'Who is missing from this picture?')}</figure>`
    : s.second ? `<div class="pair">${fig(s)}${fig(s.second)}</div>` : fig(s);
  return `<section class="scene f-${s.field} ${s.wide || s.second ? 'wide' : ''} ${i % 2 ? 'flip' : ''}" id="${s.id}"><div class="say">${head}<p class="txt">${esc(s.text)}</p>${s.from ? `<p class="plate">${esc(s.from)}</p><br>` : ''}${acts}</div>${pic}</section>`;
}).join('');
const scenes = $$('.scene');
$('#rail').innerHTML = D.scenes.map(s => `<a href="#${s.id}">${esc(s.year)}</a>`).join('');

/* ---------- the board: lay everything out from the dates ---------- */
// two layouts: the long timeline, and "See it all", which gathers the whole network onto one screen
const NODE_W = 176, ROW = 140, GAP = 10, CARD_ROWS = 3, LEFT = 170, LONG = [['tellers', 1], ['arab', 1], ['zionist', 3], ['british', 1]], SHORT = [['tellers', 2], ['arab', 1], ['zionist', 3], ['british', 1]];
const START = innerWidth < 700; // phones open on the whole network
let compact = START, CARD_W, CARD_H, LANES;
const world = $('#world'), view = $('#view'), stage = $('.stage'), svg = $('#threads');
let N, EV, E, W, H, AXIS, scaleX, els = {};

function layout() {
  [CARD_W, CARD_H, LANES] = compact ? [36, 36, SHORT] : [292, 122, LONG];
  const yearOf = p => p.when, people = D.people, side = p => p.side === 'papers' ? 'tellers' : p.side;
  const years = [...new Set([...people.map(yearOf), ...D.events.map(e => e.date[0])])].sort((a, b) => a - b);
  // a year gets as much room as its busiest row needs, so adding entries widens it by itself
  const need = y => {
    const ev = D.events.filter(e => e.date[0] === y).length * (CARD_W + GAP) / CARD_ROWS;
    const nd = Math.max(...LANES.map(([s, r]) => people.filter(p => p.when === y && side(p) === s).length * NODE_W / r));
    return compact ? Math.max(ev, nd * .3, 22) : Math.max(ev, nd, 40);
  };
  const at = {}; let x = compact ? 90 : LEFT;
  years.forEach((y, i) => { if (i) x += need(years[i - 1]) + (compact ? 0 : Math.min(90, 16 * (y - years[i - 1] - 1))); at[y] = x; });
  scaleX = (y, f = 0) => { const a = at[y]; return a + f * need(y); };
  const rest = LANES.reduce((s, l) => s + l[1], 0) * ROW + 82 + CARD_ROWS * (CARD_H + GAP), bar = ($('#top').offsetHeight + 20) / (vh() - foot()); // leave room for the controls
  let top = (bar * rest + 45) / (1 - bar); const laneY = {};
  for (const [s, r] of LANES) { laneY[s] = [top, r]; top += r * ROW; }
  AXIS = top + 6;
  N = {}; const ends = {};
  [...people].sort((a, b) => a.when - b.when || (a.kind === 'group') - (b.kind === 'group')).forEach((p, i) => {
    const s = side(p), [y0, rows] = laneY[s], want = scaleX(p.when, .25), e = ends[s] ||= Array(rows).fill(-1e9);
    let r = 0; for (let k = 1; k < rows; k++) if (Math.max(want, e[k] + NODE_W) < Math.max(want, e[r] + NODE_W) - 1 || (e[k] + NODE_W <= want && e[r] + NODE_W <= want && e[k] < e[r])) r = k;
    const nx = Math.max(want + r * 54, e[r] + NODE_W); e[r] = nx;
    N[p.id] = { ...p, x: nx, y: y0 + r * ROW + (i * 37 % 11) - 5, vx: 0, vy: 0 };
    N[p.id].hx = N[p.id].x0 = N[p.id].x; N[p.id].hy = N[p.id].y0 = N[p.id].y;
  });
  EV = {}; const rowEnd = Array(CARD_ROWS).fill(-1e9);
  [...D.events].sort((a, b) => a.date[0] - b.date[0] || (a.date[1] || 0) - (b.date[1] || 0) || (a.date[2] || 0) - (b.date[2] || 0)).forEach(e => {
    const ax = scaleX(e.date[0], ((e.date[1] || 1) - 1 + (e.date[2] || 1) / 31) / 12 * .92), want = compact ? ax - CARD_W / 2 : ax - 30;
    let r = 0; for (let k = 1; k < CARD_ROWS; k++) if (Math.max(want, rowEnd[k]) < Math.max(want, rowEnd[r]) - 1) r = k;
    const left = Math.max(want, rowEnd[r]); rowEnd[r] = left + CARD_W + GAP;
    EV[e.id] = { ...e, ax, left, top: AXIS + 62 + r * (CARD_H + GAP), x: clamp(ax, left + 14, left + CARD_W - 14) };
  });
  W = Math.max(...Object.values(N).map(n => n.x + 110), ...rowEnd) + 60; H = AXIS + 62 + CARD_ROWS * (CARD_H + GAP) + 14;
  E = D.links.map((l, i) => ({ ...l, a: l.from, b: l.to, i }));
  for (const e of D.events) for (const [p, label, secret] of e.who) E.push({ a: p, b: e.id, label, secret: secret && 'Secret or overlooked', ev: true, text: '', src: e.src });
  // fan out lines that join the same two people
  const seen = {}; for (const l of E) { const k = [l.a, l.b].sort().join(); l.n = seen[k] = (seen[k] ?? -1) + 1; }
}
const color = s => D.sides[s]?.color || '#fff';
const initials = n => n.replace(/^(Hajj|The|Lord|Folke) /, '').split(/[ -]/).filter(w => /^[A-Z]/.test(w)).map(w => w[0]).slice(0, 2).join('');
// crop a picture so its "focus" point sits in the middle of the disc, without showing an edge
function crop(im) {
  const n = N[im.closest('.node').dataset.id], [bw, bh] = [66, n.kind === 'paper' ? 80 : 66], [u, v] = (n.focus || '50% 35%').split(' ').map(x => parseFloat(x) / 100);
  const s = Math.max(bw / im.naturalWidth, bh / im.naturalHeight) * (n.zoom || 1), w = im.naturalWidth * s, h = im.naturalHeight * s;
  im.style.cssText = `width:${w}px;height:${h}px;left:${clamp(bw / 2 - u * w, bw - w, 0)}px;top:${clamp(bh / 2 - v * h, bh - h, 0)}px`;
}
const deg = id => E.filter(l => l.a === id || l.b === id).length;

function curve(l) {
  const a = N[l.a], b = N[l.b] || EV[l.b];
  if (l.ev) { const y = b.top; return `M${a.x} ${a.y}C${a.x} ${lerp(a.y, y, .55)} ${b.x} ${lerp(a.y, AXIS, .7)} ${b.x} ${y}`; }
  const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, bend = (Math.min(90, d * .16) + l.n * 34) * (l.n % 2 ? -1 : 1);
  l.mx = (a.x + b.x) / 2 - dy / d * bend / 2; l.my = (a.y + b.y) / 2 + dx / d * bend / 2;
  return `M${a.x} ${a.y}Q${l.mx * 2 - (a.x + b.x) / 2} ${l.my * 2 - (a.y + b.y) / 2} ${b.x} ${b.y}`;
}
function build() {
  layout(); world.classList.toggle('compact', compact);
  world.style.width = W + 'px'; world.style.height = H + 'px';
  svg.setAttribute('width', W); svg.setAttribute('height', H);
  svg.innerHTML = E.map((l, i) => `<path class="th${l.ev ? ' ev' : ''}${l.secret ? ' sec' : ''}${N[l.a].kind === 'paper' ? ' pap' : ''}" ${l.secret ? '' : 'pathLength="1"'} d="${curve(l)}"/>`).join('') + E.map((l, i) => l.ev ? '' : `<path class="hit" data-l="${i}" d="${curve(l)}"/>`).join('') + '<path class="trail" d=""/>';
  const ps = $$('.th', svg), hits = $$('.hit', svg); E.forEach((l, i) => l.el = ps[i]); hits.forEach(h => E[h.dataset.l].hit = h);
  const ticks = [...new Set(Object.values(EV).map(e => e.date[0]))]; let last = -999;
  $('#axis').innerHTML = `<div class="bar" style="left:0;top:${AXIS}px;width:${W}px"></div>` + ticks.map(y => { const x = scaleX(y) + 4; const big = x - last > 64; if (!big) return ''; last = x; return `<b style="left:${x + 26}px;top:${AXIS + 16}px">${y}</b>`; }).join('');
  $('#cards').innerHTML = Object.values(EV).map(e => `<div class="stem" style="--c:${color(e.side)};left:${e.x - 1.5}px;top:${AXIS}px;height:${e.top - AXIS}px"></div>`).join('') + Object.values(EV).map(e => `<button type="button" class="card" data-id="${esc(e.id)}" title="${compact ? esc(day(e) + ': ' + e.title) : ''}" style="--c:${color(e.side)};left:${e.left}px;top:${e.top}px">${e.image ? `<i style="background-image:url('${IMG + e.image}')"></i>` : ''}<span><small>${e.when || e.date[0]}</small>${esc(e.title)}</span></button>`).join('');
  $('#nodes').innerHTML = Object.values(N).map(p => `<button type="button" class="node ${p.kind}${deg(p.id) > 9 ? ' major' : ''}" data-id="${esc(p.id)}" style="--c:${color(p.side)}"><i>${p.image ? `<img src="${IMG + p.image}" alt="" draggable="false">` : p.kind === 'paper' ? '¶' : esc(initials(p.name))}</i><span>${esc(p.short || p.name)}</span></button>`).join('');
  $$('.node img', world).forEach(im => im.complete && im.naturalWidth ? crop(im) : im.addEventListener('load', () => crop(im)));
  els = {}; $$('[data-id]', world).forEach(el => els[el.dataset.id] = el);
  for (const l of E) if (l.secret) { els[l.a].classList.add('hs'); els[l.b].classList.add('hs'); }
  Object.values(N).forEach(place);
}
const place = n => els[n.id].style.transform = `translate(${n.x}px,${n.y}px)`;
function redraw(ids) { for (const l of E) if (!ids || ids.has(l.a) || ids.has(l.b)) { const d = curve(l); l.el.setAttribute('d', d); l.hit?.setAttribute('d', d); } tags(); }

/* ---------- camera ---------- */
let cam = { x: 0, y: 0, k: .6 }, tween = 0;
const vw = () => view.clientWidth, vh = () => view.clientHeight, foot = () => $('#dock').offsetHeight;
const homeK = () => Math.max((vh() - foot()) / H, vw() < 900 ? .58 : .5);
const home = x => { const k = homeK(); return bound({ k, x: x ?? 0, y: vw() < 900 ? AXIS + 200 - (vh() - foot()) / k : 0 }); };
function bound(c) {
  c.k = clamp(c.k, Math.min(.16, vw() / W), 2.2); const w = (vw() - ($('#panel').hidden || vw() < 900 ? 0 : 400)) / c.k, h = (vh() - foot()) / c.k;
  c.x = w > W ? (W - w) / 2 : clamp(c.x, -40, W - w + 40);
  c.y = h > H ? (H - h) / 2 : clamp(c.y, -90 / c.k, H - h + 30); return c;
}
function apply(c = cam) { cam = c; world.style.transform = `translate(${-c.x * c.k}px,${-c.y * c.k}px) scale(${c.k})`; world.classList.toggle('far', c.k < .36); }
function fly(to, ms = 750) {
  bound(to); cancelAnimationFrame(tween); if (still) return apply(to);
  const a = { ...cam }, t0 = performance.now(), ca = { x: a.x + vw() / 2 / a.k, y: a.y + vh() / 2 / a.k }, cb = { x: to.x + vw() / 2 / to.k, y: to.y + vh() / 2 / to.k };
  const step = t => { const p = clamp((t - t0) / ms, 0, 1), e = ease(p), k = a.k * (to.k / a.k) ** e; apply({ k, x: lerp(ca.x, cb.x, e) - vw() / 2 / k, y: lerp(ca.y, cb.y, e) - vh() / 2 / k }); if (p < 1) tween = requestAnimationFrame(step); else apply(to); };
  tween = requestAnimationFrame(step);
}
function zoom(f, px = vw() / 2, py = vh() / 2) { cancelAnimationFrame(tween); const k = clamp(cam.k * f, Math.min(.16, vw() / W), 2.2); apply(bound({ k, x: cam.x + px / cam.k - px / k, y: cam.y + py / cam.k - py / k })); }
const nameAll = () => $('[data-zoom=all]').textContent = compact ? 'Spread by year' : 'See it all';
const opening = () => compact ? bound(whole()) : home(0);
const whole = () => ({ k: Math.max(vw() < 900 ? .44 : 0, Math.min(vw() / W, (vh() - foot()) / H)), x: 0, y: 0 });
// people travel from where they are on screen to their place in the other layout
function gather(v, to) {
  if (v === compact) return; const keep = sel, was = Object.values(N).map(n => [n.id, (n.x - cam.x) * cam.k, (n.y - cam.y) * cam.k]);
  compact = v; build(); filter(); cancelAnimationFrame(tween); apply(bound(to ? to() : whole()));
  if (!still) { for (const [id, x, y] of was) { const n = N[id]; n.x = x / cam.k + cam.x; n.y = y / cam.k + cam.y; place(n); } redraw(); run(); }
  if (trail) step(trail.i); else if (keep) select(keep, { move: false }); else mark(null);
  nameAll();
}
function show(id, k) {
  const t = N[id] || EV[id]; if (!t) return; k ??= Math.max(homeK(), cam.k < .36 ? homeK() : cam.k);
  const wide = vw() > 900, fx = wide ? (vw() - 400) / 2 : vw() / 2, fy = wide ? vh() * (N[id] ? .42 : .72) : vh() * .2;
  fly({ k, x: (EV[id] ? t.left + CARD_W / 2 : t.x) - fx / k, y: (EV[id] ? t.top : t.y) - fy / k });
}

/* ---------- selecting people, events and lines ---------- */
let sel = null, trail = null;
const near = id => E.filter(l => l.a === id || l.b === id);
const nameOf = id => N[id]?.name || EV[id]?.title;
const cites = src => (src || []).length ? `<p class="src">${src.map(s => D.sources[s]).filter(Boolean).map(([t, u]) => `<a href="${esc(u)}">${esc(t)}</a>`).join('')}</p>` : '';
function mark(ids, lines) {
  world.classList.toggle('focus', !!ids);
  for (const [id, el] of Object.entries(els)) { el.classList.toggle('on', !!ids?.has(id)); el.classList.toggle('sel', id === sel); }
  for (const l of E) l.el.classList.toggle('on', !!lines?.has(l));
  tags();
}
// label the lines of whoever is selected, sliding each label along its line until it has room
function tags() {
  if (!sel || !N[sel] || trail) return $('#tags').innerHTML = '';
  const long = l => Math.hypot(N[l.a].x - N[l.b].x, N[l.a].y - N[l.b].y), lines = near(sel).filter(l => !l.ev && !l.el.classList.contains('off')).sort((a, b) => !!b.secret - !!a.secret || long(a) - long(b)), used = lines.flatMap(l => [N[l.a], N[l.b]]).map(n => [n.x - 60, n.y - 40, n.x + 60, n.y + 92]);
  $('#tags').innerHTML = lines.map(l => {
    const a = N[l.a], b = N[l.b], cx = l.mx * 2 - (a.x + b.x) / 2, cy = l.my * 2 - (a.y + b.y) / 2, w = l.label.length * 6.6 + 14, h = 21; let best, least = Infinity;
    for (const t of [.5, .42, .58, .34, .66, .27, .73, .2, .8, .86]) {
      const x = (1 - t) ** 2 * a.x + 2 * t * (1 - t) * cx + t * t * b.x, y = (1 - t) ** 2 * a.y + 2 * t * (1 - t) * cy + t * t * b.y, box = [x - w, y - h, x + w, y + h];
      const hit = used.reduce((s, u) => s + Math.max(0, Math.min(box[2], u[2]) - Math.max(box[0], u[0])) * Math.max(0, Math.min(box[3], u[3]) - Math.max(box[1], u[1])), 0);
      if (hit < least) { least = hit; best = { x, y, box }; } if (!hit) break;
    }
    if (least > w * h) return ''; // no room: the panel still lists it
    used.push(best.box); return `<div class="tag${l.secret ? ' sec' : ''}" style="left:${best.x}px;top:${best.y}px">${esc(l.label)}</div>`;
  }).join('');
}
const closeBtn = '<button type="button" class="x" data-x aria-label="Close panel">×</button>';
function panel(html) { const p = $('#panel'); p.innerHTML = closeBtn + html; p.hidden = false; p.scrollTop = 0; }
const cap = s => s[0].toUpperCase() + s.slice(1);
// finish a label that needs an object: "split from" becomes "split from Haganah"
const full = l => /\b(from|of|with|against|for|to|in|into|on|as|about|commanded|founded|assassinated|chaired|led|trained|created|kidnap)$/.test(l.label) ? `${l.label} ${nameOf(l.b)}` : l.label;
function listItem(l, id) {
  const other = l.a === id ? l.b : l.a;
  const name = l.ev && N[id] ? `${EV[other].when || EV[other].date[0]}: ${nameOf(other)}` : nameOf(other);
  const how = l.ev ? cap(l.label) : l.a === id ? cap(full(l)) : N[l.a].kind === 'paper' ? 'Discussed in this paper' : `${nameOf(l.a)} ${full(l)}`;
  return `<li><button type="button" data-id="${esc(other)}">${esc(name)}</button>${l.secret && !l.ev ? `<div class="why">${esc(l.secret)}</div>` : ''}<p class="how">${esc(how)}.</p>${l.text ? `<p>${esc(l.text)}</p>` : ''}${l.ev ? '' : cites(l.src)}</li>`;
}
function select(id, { move = true, keepTrail = false } = {}) {
  const t = N[id] || EV[id]; if (!t) return clear();
  if (!keepTrail) endTrail(); sel = id;
  const lines = near(id), ids = new Set([id, ...lines.map(l => l.a === id ? l.b : l.a)]);
  mark(ids, new Set(lines));
  if (!keepTrail) {
    const sec = lines.filter(l => l.secret), open = lines.filter(l => !l.secret), im = t.image && image(t.image);
    const year = l => EV[l.b] ? EV[l.b].date[0] : 0, by = (a, b) => (a.ev || 0) - (b.ev || 0) || year(a) - year(b);
    panel(`${t.image ? `<img class="pic" src="${IMG + t.image}" alt="${esc(im?.title)}" style="object-position:${t.focus || '50% 25%'}">` : ''}<div class="in"><h2>${esc(t.name || t.title)}</h2>
      <p class="meta" style="--c:${color(t.side)}">${esc(N[id] ? t.years : day(t))}<span>${esc(D.sides[t.side]?.name)}</span></p><p>${esc(t.about || t.text)}</p>${cites(t.src)}${im ? `<p class="src">Picture: ${esc(im.title)}. ${esc(im.by)}. ${esc(im.license)}.</p>` : ''}
      ${t.paper ? `<p><a class="btn solid" href="#paper-${t.paper}">Read the paper</a></p>` : ''}
      ${sec.length ? `<h3>Secret or overlooked</h3><ul>${sec.sort(by).map(l => listItem(l, id)).join('')}</ul>` : ''}${open.length ? `<h3>${N[id] ? 'Obvious connections' : 'Who was involved'}</h3><ul>${open.sort(by).map(l => listItem(l, id)).join('')}</ul>` : ''}</div>`);
    nav('replaceState', '#on-' + id);
  }
  if (move) show(id);
}
function selectLine(l) {
  endTrail(); sel = null; mark(new Set([l.a, l.b]), new Set([l]));
  panel(`<div class="in"><h2>${esc(nameOf(l.a))} and ${esc(nameOf(l.b))}</h2><p class="how">${esc(`${nameOf(l.a)} ${full(l)}`)}.</p>${l.secret ? `<p class="why" style="color:var(--crimson)">${esc(l.secret)}</p>` : '<br>'}<p>${esc(l.text)}</p>${cites(l.src)}<ul><li><button type="button" data-id="${esc(l.a)}">${esc(nameOf(l.a))}</button></li><li><button type="button" data-id="${esc(l.b)}">${esc(nameOf(l.b))}</button></li></ul></div>`);
}
function clear() { endTrail(); sel = null; mark(null); $('#panel').hidden = true; if (compact && vw() > 900) fly(whole()); if (/^#on-/.test(location.hash)) nav('replaceState', '#board'); }
const at = id => N[id] ? [N[id].x, N[id].y] : [EV[id].x, EV[id].top];
function drawTrail() { if (trail) $('.trail', svg).setAttribute('d', trail.t.steps.map(([id], i) => { const [x, y] = at(id); if (!i) return `M${x} ${y}`; const [px, py] = at(trail.t.steps[i - 1][0]); return `C${lerp(px, x, .5)} ${py} ${lerp(px, x, .5)} ${y} ${x} ${y}`; }).join('')); }
function endTrail() { if (!trail) return; trail = null; $('.trail', svg).setAttribute('d', ''); $('#threadPick').value = ''; }
function step(i) {
  const t = trail.t; trail.i = i = clamp(i, 0, t.steps.length - 1); const id = t.steps[i][0]; select(id, { keepTrail: true });
  mark(new Set(t.steps.map(s => s[0])), new Set()); drawTrail();
  panel(`<div class="in"><h2>${esc(t.title)}</h2><p>${esc(t.intro)}</p><ul class="steps">${t.steps.map(([s, text], k) => `<li data-step="${k}" class="${k === i ? 'now' : ''}"><b>${EV[s] ? EV[s].date[0] : ''}</b><span>${esc(text)}</span></li>`).join('')}</ul>
    <div class="nav"><button type="button" data-step="${i - 1}" ${i ? '' : 'disabled'}>Back</button><button type="button" data-step="${i + 1}" ${i < t.steps.length - 1 ? '' : 'disabled'}>Next stop</button></div></div>`);
  const now = $('#panel .now'); if (now) $('#panel').scrollTop = now.offsetTop - 160;
}

/* ---------- dragging people pulls their connections along ---------- */
let drag = null, sim = 0, simT = 0;
function tick(now) {
  const moved = new Set(), steps = clamp(Math.round((now - (simT || now)) / 16.7), 1, 120); let energy = 0; simT = now;
  for (const n of Object.values(N)) {
    if (drag?.n === n) { moved.add(n.id); continue; }
    let tx = n.hx, ty = n.hy, go = false;
    if (drag?.n && drag.near.has(n.id)) { tx += (drag.n.x - drag.n.hx) * .22; ty += (drag.n.y - drag.n.hy) * .22; }
    for (let i = 0; i < steps; i++) {
      n.vx = (n.vx + (tx - n.x) * .07) * .74; n.vy = (n.vy + (ty - n.y) * .07) * .74;
      if (Math.abs(n.vx) + Math.abs(n.vy) < .05) break; n.x += n.vx; n.y += n.vy; go = true;
    }
    if (go) { energy += Math.abs(n.vx) + Math.abs(n.vy); moved.add(n.id); place(n); }
  }
  redraw(moved); if (trail) drawTrail(); sim = energy > .2 || drag?.n ? requestAnimationFrame(tick) : 0; if (!sim) simT = 0;
}
const run = () => sim ||= requestAnimationFrame(tick);
const touches = new Map(); let pinch = 0;
view.addEventListener('pointerdown', e => {
  if (e.button > 0) return; touches.set(e.pointerId, e); cancelAnimationFrame(tween);
  if (touches.size === 2) { const [a, b] = [...touches.values()]; pinch = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); drag = null; return; }
  const el = e.target.closest('.node'); drag = { sx: e.clientX, sy: e.clientY, cx: cam.x, cy: cam.y, el, hit: e.target.closest('.card,.node,.hit'), id: e.pointerId };
});
addEventListener('pointermove', e => {
  if (!touches.has(e.pointerId)) return; touches.set(e.pointerId, e);
  if (touches.size === 2) { const [a, b] = [...touches.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), r = view.getBoundingClientRect(); zoom(d / pinch, (a.clientX + b.clientX) / 2 - r.left, (a.clientY + b.clientY) / 2 - r.top); pinch = d; return; }
  if (!drag) return; const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
  if (!drag.on) { if (Math.hypot(dx, dy) < 6) return; drag.on = true; view.classList.add('grab'); if (drag.el) { drag.n = N[drag.el.dataset.id]; drag.ox = drag.n.x; drag.oy = drag.n.y; drag.near = new Set(near(drag.n.id).flatMap(l => [l.a, l.b])); run(); } }
  if (drag.n) { drag.n.x = drag.ox + dx / cam.k; drag.n.y = drag.oy + dy / cam.k; place(drag.n); } else apply(bound({ k: cam.k, x: drag.cx - dx / cam.k, y: drag.cy - dy / cam.k }));
});
let dragged = false;
const up = e => { touches.delete(e.pointerId); if (!drag || drag.id !== e.pointerId) return; view.classList.remove('grab'); if (drag.n) { drag.n.hx = drag.n.x; drag.n.hy = drag.n.y; drag.n.vx = drag.n.vy = 0; run(); } dragged = !!drag.on; drag = null; setTimeout(() => dragged = false, 0); };
addEventListener('pointerup', up); addEventListener('pointercancel', up);
view.addEventListener('click', e => {
  if (dragged) return; const el = e.target.closest('.card,.node'), h = e.target.closest('.hit');
  if (el) select(el.dataset.id, { move: e.detail === 0 || vw() < 900 || e.clientX > vw() - 460 }); else if (h) selectLine(E[h.dataset.l]); else clear();
});
view.addEventListener('wheel', e => {
  if (!stage.classList.contains('live')) return;
  if (e.ctrlKey || e.metaKey) { e.preventDefault(); const r = view.getBoundingClientRect(); zoom(Math.exp(-e.deltaY * .008), e.clientX - r.left, e.clientY - r.top); }
  else if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); cancelAnimationFrame(tween); apply(bound({ ...cam, x: cam.x + e.deltaX / cam.k })); }
}, { passive: false });
view.addEventListener('keydown', e => {
  const s = 120 / cam.k, m = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] }[e.key];
  if (m) { e.preventDefault(); apply(bound({ ...cam, x: cam.x + m[0], y: cam.y + m[1] })); } else if (e.key === '+' || e.key === '=') zoom(1.25); else if (e.key === '-') zoom(.8); else if (e.key === 'Escape') clear();
});
view.addEventListener('focusin', e => { const id = e.target.dataset?.id; if (id && e.target.matches(':focus-visible')) { view.scrollLeft = view.scrollTop = 0; show(id); } });
view.addEventListener('scroll', () => { view.scrollLeft = view.scrollTop = 0; });

/* ---------- controls ---------- */
let hiddenSides = new Set();
function filter() {
  const off = id => hiddenSides.has((N[id] || EV[id]).side);
  for (const [id, el] of Object.entries(els)) el.classList.toggle('off', off(id));
  for (const l of E) { const o = off(l.a) || off(l.b); l.el.classList.toggle('off', o); l.hit && (l.hit.style.display = o ? 'none' : ''); }
  tags();
}
$('#legend').innerHTML = Object.entries(D.sides).map(([k, s]) => `<button type="button" data-side="${k}" aria-pressed="true" title="Show or hide: ${esc(s.name)}" style="--c:${s.color}">${esc(s.short || s.name)}</button>`).join('');
$('#legend').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.side, on = hiddenSides.has(k); on ? hiddenSides.delete(k) : hiddenSides.add(k); b.setAttribute('aria-pressed', on); filter(); });
$('#threadPick').innerHTML = '<option value="">Follow a thread</option>' + D.threads.map(t => `<option value="${t.id}">${esc(t.title)}</option>`).join('');
$('#threadPick').addEventListener('change', e => { const t = D.threads.find(t => t.id === e.target.value); if (!t) return clear(); trail = { t, i: 0 }; step(0); e.target.value = t.id; });
$('#tools').addEventListener('click', e => { const m = e.target.closest('[data-mode]'); if (!m) return; world.dataset.mode = m.dataset.mode; $$('[data-mode]', $('#tools')).forEach(b => b.setAttribute('aria-pressed', b === m)); for (const l of E) if (l.hit) l.hit.style.pointerEvents = (m.dataset.mode === 'secret' && !l.secret) || (m.dataset.mode === 'open' && l.secret) ? 'none' : ''; });
$('#jump').innerHTML = [1896, 1917, 1936, 1948, 1967, 1977, 1993, 2026].map(y => `<button type="button" data-y="${y}">${y}</button>`).join('');
$('#dock').addEventListener('click', e => {
  const y = e.target.dataset.y, z = e.target.dataset.zoom;
  if (y) { const spot = () => bound({ ...home(), k: Math.max(cam.k, homeK()), x: scaleX(+y) - 160 }); compact ? gather(false, spot) : fly(spot()); }
  if (z === 'in') zoom(1.3); if (z === 'out') zoom(1 / 1.3); if (z === 'all') compact ? gather(false, () => home(0)) : gather(true);
  if (z === 'tidy') { for (const n of Object.values(N)) { n.hx = n.x0; n.hy = n.y0; } clear(); if (still) { for (const n of Object.values(N)) { n.x = n.hx; n.y = n.hy; place(n); } redraw(); } else run(); }
});
$('#panel').addEventListener('click', e => { if (e.target.closest('[data-x]')) return clear(); const s = e.target.closest('[data-step]'); if (s) { if (trail && !s.disabled) step(+s.dataset.step); return; } const b = e.target.closest('button[data-id]'); if (b) select(b.dataset.id); });

/* ---------- the drop: pictures leave the wall and land on the board ---------- */
const board = $('#board'), plane = $('.plane'), wallEl = $('#wall');
const tiles = D.wall.map(([f, id]) => { const im = new Image(); im.src = IMG + f; im.alt = ''; im.className = 'tile'; wallEl.append(im); return { im, id }; });
let DROP = 0, PAN = 0, prev = null, dropCam = null;
function measure() {
  for (const s of scenes) s.style.top = Math.min(0, innerHeight - s.offsetHeight) + 'px';
  DROP = still ? 1 : Math.round(stage.offsetHeight * 2.1); dropCam = null;
  const k = homeK(); PAN = coarse ? 0 : Math.max(0, (W * k - vw()) * .85);
  board.style.height = stage.offsetHeight + DROP + PAN + 'px';
  const [cols, rows] = innerWidth < 700 ? [4, 6] : [6, 4], bar = view.offsetTop, tw = innerWidth / cols, th = (stage.offsetHeight - bar) / rows;
  const free = []; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (!(Math.abs(c - (cols - 1) / 2) < 1 && Math.abs(r - (rows - 1) / 2) < 1)) free.push([c, r]);
  tiles.forEach((t, i) => { const [c, r] = free[i % free.length]; Object.assign(t, { x: c * tw + 5, y: bar + r * th + 5, w: tw - 10, h: th - 10, d: (i * 7 % tiles.length) / tiles.length }); });
}
function drop(p) {
  const done = p >= 1; stage.classList.toggle('live', done); stage.classList.toggle('drawing', !done); wallEl.style.display = done ? 'none' : '';
  if (done) return;
  const k = compact ? whole().k : homeK() * .86, mid = bound({ k, x: scaleX(1948) - vw() / 2 / k, y: H / 2 - vh() / 2 / k });
  const back = ease(clamp((p - .84) / .16, 0, 1)), h = opening();
  cancelAnimationFrame(tween); apply({ k: lerp(mid.k, h.k, back), x: lerp(mid.x, h.x, back), y: lerp(mid.y, h.y, back) });
  stage.style.setProperty('--draw', clamp((p - .34) / .42, 0, 1));
  const f = clamp((p - .12) / .5, 0, 1), g = f * f;
  plane.style.transform = `perspective(1100px) translateY(${g * 46}vh) translateZ(${-g * 2600}px) rotateX(${f * 62}deg)`; plane.style.opacity = 1 - clamp((f - .72) / .28, 0, 1);
  const bar = view.offsetTop;
  tiles.forEach((t, i) => {
    const n = N[t.id], e = EV[t.id], q = ease(clamp((p - .16 - t.d * .16) / .44, 0, 1)); if (!n && !e) return;
    const r = n ? { w: 76, h: 76, x: n.x - 38, y: n.y - 38 } : { w: Math.min(66, CARD_W), h: CARD_H, x: e.left, y: e.top };
    const tx = (r.x - cam.x) * cam.k, ty = (r.y - cam.y) * cam.k + bar, w = lerp(t.w, r.w * cam.k, q), hh = lerp(t.h, r.h * cam.k, q), arc = Math.sin(q * Math.PI);
    t.im.style.cssText = `width:${w}px;height:${hh}px;transform:translate(${lerp(t.x, tx, q)}px,${lerp(t.y, ty, q) - arc * innerHeight * .12}px) rotate(${arc * (i % 2 ? 9 : -9)}deg);border-radius:${n && n.kind === 'person' ? q * 50 : 0}%;opacity:${p > .78 ? 1 - clamp((p - .78) / .05, 0, 1) : 1};z-index:${q > 0 ? 4 : 1}`;
  });
}
let lastY = scrollY, queued = false, frozen = false;
function onScroll() {
  queued = false; const y = scrollY, top = board.offsetTop, raw = clamp((y - top) / DROP, 0, 1), p = raw > .997 ? 1 : raw;
  if (y > top - innerHeight && y < top + board.offsetHeight) {
    if (p < 1 && compact !== START) { compact = START; build(); filter(); nameAll(); }
    if (p < 1 || prev !== 1) { drop(p); if (p === 1 && (prev === null || prev < 1) && !frozen) apply(opening()); }
    else if (PAN && y !== lastY && !frozen && compact) gather(false, () => { const b = home(); return { ...b, x: (y - top - DROP) / PAN * (W - vw() / b.k) }; });
    else if (PAN && y !== lastY && !frozen) { cancelAnimationFrame(tween); apply(bound({ ...cam, x: cam.x + (y - lastY) / PAN * (W - vw() / cam.k) })); }
    if (p < 1 && prev === 1) { endTrail(); sel = null; mark(null); $('#panel').hidden = true; }
    prev = p;
  }
  lastY = y; frozen = false;
  const st = $('#story'), inStory = y > st.offsetTop - innerHeight * .4 && y < top - innerHeight * .4; $('#rail').classList.toggle('on', inStory);
  if (inStory) { let a = st.offsetTop, i = 0; for (; i < scenes.length - 1; i++) { a += scenes[i].offsetHeight; if (y + innerHeight * .5 < a) break; } $$('#rail a').forEach((el, k) => k === i ? el.setAttribute('aria-current', 'true') : el.removeAttribute('aria-current')); }
  const here = ['sources', 'board', 'story', 'papers', 'reflection'].find(id => y + innerHeight * .4 >= $('#' + id).offsetTop); $$('#bar nav a').forEach(a => a.hash === '#' + here ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
function jump(y) { frozen = Math.abs(scrollY - y) > 1; scrollTo({ top: y, behavior: 'instant' }); if (frozen) onScroll(); }

/* ---------- reading a paper ---------- */
const block = b => ({
  p: () => `<p>${b.h}</p>`, h2: () => `<h2>${b.h}</h2>`, h3: () => `<h3>${b.h}</h3>`, note: () => `<p class="note box">${b.h}</p>`,
  quote: () => `<blockquote>${b.h}<footer>${b.by}</footer></blockquote>`, ol: () => `<ol>${b.items.map(i => `<li>${i}</li>`).join('')}</ol>`,
  refs: () => `<ul class="refs">${b.items.map(i => `<li>${i}</li>`).join('')}</ul>`,
  table: () => `<div class="scroll" tabindex="0"><table><caption>${b.cap}</caption><thead><tr>${b.head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
})[b.t]();
const reader = $('#reader'); let cameFrom = null;
function read(id) {
  const p = paper(id); if (!p) return; const i = PAPERS.indexOf(p), next = PAPERS[(i + 1) % PAPERS.length], pic = image(D.paperPictures?.[id]);
  reader.innerHTML = `<div class="top"><span>${p.kind}${p.week ? ', ' + p.week : ''}</span><button type="button" data-close>Back to the portfolio</button></div>
    <div class="hero"><p class="k">${p.kind}</p><h1 id="readerTitle">${p.title}</h1><p class="s">${p.sub}</p>${pic ? `<figure><img src="${IMG + pic.file}" alt="${esc(pic.title)}"><figcaption>${esc(pic.title)}. ${esc(pic.by)}.</figcaption></figure>` : ''}</div>
    <div class="text">${p.how ? `<p class="how">${p.how}</p>` : ''}${p.body.map(block).join('')}</div>
    <div class="end"><a class="btn solid" href="#on-p-${p.id}">See it on the board</a><a class="btn" href="#paper-${next.id}">Next: ${next.title}</a></div>`;
  if (reader.hidden) cameFrom = document.activeElement; reader.hidden = false; reader.scrollTop = 0; document.body.classList.add('lock'); $('[data-close]', reader).focus({ preventScroll: true });
}
function closeReader(back = true) { if (reader.hidden) return; reader.hidden = true; document.body.classList.remove('lock'); if (back) { nav('replaceState', location.pathname + location.search); cameFrom?.focus?.({ preventScroll: true }); } }
reader.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeReader(); });
reader.addEventListener('keydown', e => { if (e.key === 'Escape') closeReader(); if (e.key === 'Tab') { const f = $$('a[href],button,[tabindex="0"]', reader), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } });

/* ---------- moving around by link ---------- */
function go(hash) {
  const id = decodeURIComponent(hash.slice(1)); if (!id) return;
  if (id.startsWith('paper-')) return read(id.slice(6));
  closeReader(false);
  if (id === 'board' || id.startsWith('on-')) { jump(board.offsetTop + DROP); if (id === 'board') { if (compact !== START) gather(START, opening); clear(); apply(opening()); } else select(id.slice(3)); return; }
  const si = scenes.findIndex(s => s.id === id);
  if (si >= 0) return jump($('#story').offsetTop + scenes.slice(0, si).reduce((a, s) => a + s.offsetHeight, 0));
  const el = document.getElementById(id); if (el) jump(el.offsetTop);
}
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); if (a.hash !== location.hash) nav('pushState', a.hash); go(a.hash); });
addEventListener('popstate', () => location.hash || closeReader(false));
addEventListener('hashchange', () => go(location.hash));

/* ---------- find anything ---------- */
const find = $('#find'), q = $('#q'), plain = s => s.normalize('NFD').replace(/[\u0300-\u036f’'“”]/g, '').toLowerCase();
const INDEX = () => [
  ...[['Reflection', '#reflection'], ['Papers', '#papers'], ['The board', '#board'], ['Bibliographies and image credits', '#sources']].map(([t, h]) => ({ t, k: 'Section', h })),
  ...PAPERS.map(p => ({ t: p.title, k: p.kind + '. ' + p.sub, h: '#paper-' + p.id })),
  ...Object.values(N).filter(n => n.kind !== 'paper').map(n => ({ t: n.name, k: D.sides[n.side].name + '. ' + n.years, h: '#on-' + n.id, x: n.about })),
  ...Object.values(EV).map(e => ({ t: e.title, k: day(e), h: '#on-' + e.id, x: e.text, ev: 1 })),
  ...D.scenes.map(s => ({ t: s.name || 'No name at all', k: 'Story, ' + s.year + (s.by ? '. ' + s.by : ''), h: '#' + s.id, x: s.text })),
  ...D.threads.map(t => ({ t: t.title, k: 'Guided thread. ' + t.intro, thread: t.id }))];
let found = [];
function search() {
  const w = plain(q.value).split(/\s+/).filter(Boolean);
  found = INDEX().map(i => { const t = plain(i.t), all = t + ' ' + plain(i.k) + ' ' + plain(i.x || ''); return w.every(s => all.includes(s)) ? { ...i, s: !w.length ? 0 : w.every(s => (' ' + t).includes(' ' + s)) || (/^\d{4}$/.test(w[0]) && (' ' + i.k).includes(' ' + w[0]) && i.ev) ? 0 : w.every(s => t.includes(s)) ? 1 : 2 } : null; }).filter(Boolean).sort((a, b) => a.s - b.s).slice(0, w.length ? 14 : 9);
  $('#hits').innerHTML = found.map((f, i) => `<li><button type="button" data-i="${i}">${esc(f.t)}<small>${esc(f.k)}</small></button></li>`).join('') || '<li><p>Nothing matches that. Try a last name, a year or a place.</p></li>';
}
function pick(f) { if (!f) return; find.close(); if (f.thread) { go('#board'); trail = { t: D.threads.find(t => t.id === f.thread), i: 0 }; step(0); $('#threadPick').value = f.thread; } else { nav('pushState', f.h); go(f.h); } }
const openFind = () => { q.value = ''; search(); find.showModal(); q.focus(); };
q.addEventListener('input', search); q.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); pick(found[0]); } });
$('#hits').addEventListener('click', e => pick(found[e.target.closest('button')?.dataset.i]));
$('#findBtn').addEventListener('click', openFind);
addEventListener('keydown', e => { if ((e.key === '/' || (e.key === 'k' && (e.metaKey || e.ctrlKey))) && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && !find.open && reader.hidden) { e.preventDefault(); openFind(); } });

/* ---------- draft notes ---------- */
const nb = $('#notesBtn'); nb.hidden = !D.draftNotes;
nb.addEventListener('click', () => { const on = document.body.classList.toggle('notes'); nb.textContent = on ? 'Hide draft notes' : 'Show draft notes'; measure(); });

/* ---------- add to the board ---------- */
const addDlg = $('#add');
$('#aSide').innerHTML = Object.entries(D.sides).filter(([k]) => k !== 'papers').map(([k, s]) => `<option value="${k}">${esc(s.name)}</option>`).join('');
const fillTo = () => $('#aTo').innerHTML = Object.values(N).sort((a, b) => a.name.localeCompare(b.name)).map(n => `<option value="${esc(n.id)}">${esc(n.name)}</option>`).join('');
$('#addBtn').addEventListener('click', () => { fillTo(); $('#aOut').hidden = true; addDlg.showModal(); });
$('[data-close]', addDlg).addEventListener('click', () => addDlg.close());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mine)); } catch {} };
function rebuild() { clear(); build(); filter(); measure(); }
$('#addForm').addEventListener('submit', e => {
  e.preventDefault(); const v = id => $(id).value.trim(), name = v('#aName'), y = +v('#aYear'), secret = $('#aSecret').checked;
  if (!/^https?:\/\//.test(v('#aUrl'))) return $('#aUrl').focus();
  let id = plain(name).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'entry'; while (N[id] || EV[id]) id += '-2';
  const src = 'src-' + id, m = { people: [], links: [], events: [], sources: { [src]: [v('#aSrc'), v('#aUrl')] } }; let out = '';
  if (v('#aKind') === 'event') { m.events.push({ id, date: [y], title: name, side: v('#aSide'), text: v('#aText'), src: [src], who: [[v('#aTo'), v('#aHow'), ...(secret ? ['secret'] : [])]] }); out = '// events\n' + JSON.stringify(m.events[0]) + ','; }
  else { m.people.push({ id, name, side: v('#aSide'), kind: 'person', when: y, years: String(y), about: v('#aText'), src: [src] }); m.links.push({ from: id, to: v('#aTo'), label: v('#aHow'), text: '', src: [src], ...(secret ? { secret: 'Rarely mentioned' } : {}) }); out = '// people\n' + JSON.stringify(m.people[0]) + ',\n\n// links\n' + JSON.stringify(m.links[0]) + ','; }
  out += '\n\n// sources\n' + JSON.stringify(src) + ': ' + JSON.stringify(m.sources[src]) + ',';
  add(m); for (const k of ['people', 'links', 'events']) mine[k].push(...m[k]); Object.assign(mine.sources, m.sources); save(); rebuild(); select(id);
  $('#aOut pre').textContent = out; $('#aOut').hidden = false; $('#aOut').scrollIntoView({ block: 'nearest' });
});
$('#aCopy').addEventListener('click', async e => { try { await navigator.clipboard.writeText($('#aOut pre').textContent); e.target.textContent = 'Copied'; } catch { e.target.textContent = 'Select the text above to copy it'; } setTimeout(() => e.target.textContent = 'Copy', 2500); });
$('#aClear').addEventListener('click', () => { const ids = k => new Set(mine[k].map(x => x.id)); const p = ids('people'), ev = ids('events'); D.people = D.people.filter(x => !p.has(x.id)); D.events = D.events.filter(x => !ev.has(x.id)); D.links = D.links.filter(l => !p.has(l.from) && !p.has(l.to)); mine = { people: [], links: [], events: [], sources: {} }; save(); rebuild(); addDlg.close(); });

/* ---------- start ---------- */
build(); filter(); nameAll(); measure(); apply(opening()); onScroll();
const settle = () => { const keep = location.hash; measure(); if (keep) go(keep); onScroll(); };
addEventListener('load', settle); document.fonts?.ready.then(measure);
let rz = 0, size = [innerWidth, innerHeight];
addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => {
  const big = innerWidth !== size[0] || Math.abs(innerHeight - size[1]) > 120; size = [innerWidth, innerHeight]; // a phone's address bar is not a real resize
  if (big) { build(); filter(); if (trail) step(trail.i); else if (sel) select(sel, { move: false }); }
  measure(); if (prev === 1) apply(bound(compact && big ? whole() : cam)); onScroll();
}, 120); });
if (location.hash) go(location.hash);
}
