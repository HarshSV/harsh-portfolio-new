const LITE = matchMedia('(pointer: coarse)').matches || innerWidth < 768;
if (LITE) document.documentElement.classList.add('lite');
/* layout cache: scroll handlers read cached page positions instead of forcing layout on every scroll frame */
const pageTop = el => { let y = 0; for (let n = el; n; n = n.offsetParent) y += n.offsetTop; return y; };
const relayout = []; let rlRaf = 0, lastScroll = 0;
const scheduleRelayout = () => { if (!rlRaf) rlRaf = requestAnimationFrame(() => { rlRaf = 0; relayout.forEach(f => f()); }); };
addEventListener('resize', scheduleRelayout); addEventListener('load', scheduleRelayout);
addEventListener('scroll', () => { lastScroll = performance.now(); }, { passive: true });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleRelayout);
if (window.ResizeObserver) new ResizeObserver(scheduleRelayout).observe(document.body);
/* ---------- content ---------- */
const TECH = [
  ['Python', 'svg/python.svg'], ['FastAPI', 'svg/fastapi.svg'], ['JavaScript', 'svg/javaScript.svg'], ['TypeScript', 'svg/typeScript.svg'],
  ['React', 'svg/react.svg'], ['Next.js', 'svg/next.svg'], ['Supabase', 'svg/supabase.svg'],
  ['PostgreSQL', 'svg/postgresql.svg'], ['MySQL', 'svg/mysql.svg'], ['Docker', 'svg/docker.svg'], ['n8n', 'svg/n8n.svg'], ['Git', 'svg/git.svg'], ['Bash', 'svg/bash.svg'],
];

const SKILLS = {
  'AI Agents & RAG': {
    intro: 'I build agents that go and do the work: they plan, call tools, check their own output and answer with evidence.',
    items: ['Navrist AI, an equity research agent built from scratch', 'RAG over roughly 2,000 NSE stocks with vector retrieval', 'Every number computed in Python, the LLM only explains it', 'Daily with Claude Code, Codex and Gemini'],
    tags: ['Python', 'RAG', 'LLMs', 'Agents', 'Prompting'],
  },
  'Full-Stack Development': {
    intro: 'From the database to the screen: APIs that stay fast and interfaces that feel quick.',
    items: ['FastAPI and REST backends', 'React, Next.js and Vite frontends in TypeScript', 'Supabase / PostgreSQL data layers', 'Docker and Git workflows, shipped to production'],
    tags: ['FastAPI', 'React', 'Next.js', 'TypeScript', 'PostgreSQL', 'Docker'],
  },
  'Automation & ML': {
    intro: 'Turning repetitive work and raw data into systems that run themselves.',
    items: ['Workflow automation with n8n', 'Predictive models with scikit-learn', 'Voice and conversational AI', 'Genesys Cloud and AWS Connect integrations'],
    tags: ['n8n', 'scikit-learn', 'Voice AI', 'Genesys', 'AWS Connect'],
  },
};
const ICONS = [
  '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.01"/><path d="M10 8h.01"/><path d="M14 8h.01"/>',
  '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
];

const GH = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12L18.3431 17.6569L16.9289 16.2426L21.1716 12L16.9289 7.75736L18.3431 6.34315L24 12ZM2.82843 12L7.07107 16.2426L5.65685 17.6569L0 12L5.65685 6.34315L7.07107 7.75736L2.82843 12ZM9.78845 21H7.66009L14.2116 3H16.3399L9.78845 21Z"/></svg>';
const GO = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.0037 9.41421L7.39712 18.0208L5.98291 16.6066L14.5895 8H7.00373V6H18.0037V17H16.0037V9.41421Z"/></svg>';

const PROFILE = 'https://github.com/HarshSV';
// real screenshots of the live sites; add files to /shots and list them here
const SHOTS = { navrist: ['shots/navrist-1.jpg', 'shots/navrist-3.jpg', 'shots/navrist-2.jpg'], hilux: ['shots/hilux-1.jpg', 'shots/hilux-3.jpg', 'shots/hilux-4.jpg'],
  pitchhop: ['shots/pitchhop-1.jpg', 'shots/pitchhop-2.jpg', 'shots/pitchhop-3.jpg'], hoppin: ['shots/hoppin-1.jpg', 'shots/hoppin-2.jpg', 'shots/hoppin-3.jpg'] };
const PROJECTS = [
  { title: 'Navrist AI', status: 'Deployed', tag: 'ai.navrist.com', stack: 'Python · RAG · Supabase',
    bg: 'linear-gradient(135deg,#2a1b52,#a476ff)', code: PROFILE, link: 'https://ai.navrist.com', shots: SHOTS.navrist,
    hood: [['What', 'Autonomous equity research agent over roughly 2,000 NSE stocks'], ['How', 'RAG on Supabase / PostgreSQL; Python computes every score, the LLM only explains'], ['Stack', 'Python · RAG · Supabase · LLM orchestration'], ['Status', 'Live, built solo']] },
  { title: 'Hilux Nomads', status: 'Deployed', tag: 'hiluxnomads.com', stack: 'Cinematic automotive site',
    bg: 'linear-gradient(135deg,#1a1a1a,#5a4a2a 60%,#d9a441)', code: PROFILE, link: 'https://hiluxnomads.com', shots: SHOTS.hilux,
    hood: [['What', 'A premium, cinematic website for an automotive brand'], ['Type', 'Freelance project'], ['Status', 'Live']] },
  { title: 'PitchHop', status: 'In development', tag: 'Cricket fan trips', stack: 'Next.js · TypeScript',
    bg: 'linear-gradient(135deg,#0f3d2e,#1f5a45 55%,#d9ae62)', code: 'https://github.com/HarshSV/PitchHop', link: 'https://github.com/HarshSV/PitchHop', shots: SHOTS.pitchhop,
    hood: [['What', 'Cricket fans pick a proposed tour, choose their city and join a hosted group heading to the ground'], ['Stack', 'Next.js · TypeScript · Tailwind'], ['Status', 'In development. Tours are proposals, nothing is bookable yet']] },
  { title: 'Hoppin', status: 'In development', tag: 'Mumbai nightlife crews', stack: 'Next.js · TypeScript',
    bg: 'linear-gradient(135deg,#141214,#3b4a12 55%,#c6ff3d)', code: 'https://github.com/HarshSV/Hoppin', link: 'https://github.com/HarshSV/Hoppin', shots: SHOTS.hoppin,
    hood: [['What', 'Venue-first nightlife discovery and crew coordination for Mumbai'], ['Stack', 'Next.js · TypeScript · MapLibre · Tailwind'], ['Status', 'In development. Sample data, venue staff decide entry']] },
];

/* ---------- render ---------- */
const track = document.getElementById('wall-track');
[...TECH, ...TECH].forEach(([name, icon], i) => {
  const d = document.createElement('div');
  d.className = 'wall-item';
  if (i >= TECH.length) d.setAttribute('aria-hidden', 'true');
  d.innerHTML = (icon ? `<img src="${icon}" alt="" width="30" height="30">` : '') + `<span>${name}</span>`;
  track.appendChild(d);
});

const list = document.getElementById('skills-list');
Object.entries(SKILLS).forEach(([name, info], i) => {
  const li = document.createElement('li');
  li.innerHTML = `<div class="skill" tabindex="0" role="button" aria-expanded="false">
    <div class="head">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[i]}</svg>
      <span class="name">${name}</span>
      <svg class="chev" viewBox="0 0 24 24" fill="currentColor"><path d="M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z"/></svg>
    </div>
    <div class="body"><div class="body-in">
      <p class="intro-line" style="--i:0">${info.intro}</p>
      <ul class="pts">${info.items.map((t, n) => `<li style="--i:${n + 1}"><span>▹</span><span>${t}</span></li>`).join('')}</ul>
      <div class="chips">${info.tags.map((t, n) => `<span style="--i:${n + 5}">${t}</span>`).join('')}</div>
    </div></div>
  </div>`;
  const box = li.firstElementChild;
  const toggle = () => {
    const open = !box.classList.contains('open');
    list.querySelectorAll('.skill').forEach(s => { s.classList.remove('open'); s.setAttribute('aria-expanded', 'false'); });
    if (open) { box.classList.add('open'); box.setAttribute('aria-expanded', 'true'); }
  };
  box.addEventListener('click', toggle);
  box.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  list.appendChild(li);
});

document.getElementById('project-grid').innerHTML = PROJECTS.map(p => `
  <div class="card">
    <div class="hood" aria-hidden="true"><b>Under the hood</b><dl>${(p.hood || []).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></div>
    <a href="${p.link}" target="_blank" rel="noopener" class="block-link" style="display:block">
      <div class="shot" style="--bg:${p.bg}">
        <div class="chrome"><i></i><i></i><i></i><span>${p.link === PROFILE ? 'github.com/HarshSV' : p.tag}</span>${(p.shots && p.shots.length) ? '' : `<em class="st">${p.stack}</em>`}</div>
        ${(p.shots && p.shots.length) ? `<div class="shots" data-n="${p.shots.length}">${p.shots.map((s, n) => `<img src="${s}" alt="${p.title} screenshot ${n + 1}" loading="lazy" decoding="async">`).join('')}</div>` : ''}
        <div class="cap"><div class="tag">${p.tag}</div><div class="big">${p.title}</div></div>
        <span class="stack">${p.stack}</span>
      </div>
    </a>
    <div class="meta">
      <div class="grow"><h4>${p.title}</h4><span class="status">${p.status}</span>${p.hood ? '<button type="button" class="hood-btn" aria-expanded="false"><span>&lt;/&gt;</span> Under the hood</button>' : ''}</div>
      <div class="btns">
        <a target="_blank" rel="noopener" href="${p.code}" aria-label="${p.title} code">${GH}</a>
        <a target="_blank" rel="noopener" href="${p.link}" aria-label="${p.title} preview">${GO}</a>
      </div>
    </div>
  </div>`).join('');

document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- nav ---------- */
const nav = document.getElementById('main-nav');
let raf = 0;
let navScr = false;
function updateNav() { raf = 0; const on = scrollY > 0; if (on !== navScr) { navScr = on; nav.classList.toggle('scrolling', on); } }
addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(updateNav); }, { passive: true });
updateNav();

const links = [...document.querySelectorAll('#main-nav a')];
const secs = [...document.querySelectorAll('main section[id]')].filter(s => links.some(l => l.getAttribute('href') === '#' + s.id));
let curId = '', navRaf = 0, secTop = [];
const calcSecs = () => { secTop = secs.map(pageTop); };
relayout.push(calcSecs); calcSecs();
function setActive() {
  navRaf = 0;
  let id = secs[0].id;
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  secs.forEach((s, i) => { if (secTop[i] - scrollY <= innerHeight * .4) id = s.id; });
  if (atEnd) id = secs[secs.length - 1].id;
  if (scrollY < 40) id = secs[0].id;
  if (id === curId) return;
  curId = id;
  links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + id));
}
addEventListener('scroll', () => { if (!navRaf) navRaf = requestAnimationFrame(setActive); }, { passive: true });
addEventListener('resize', setActive);
setActive();

/* ---------- contact: opens the visitor's email app ---------- */
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `${f.get('message')}\n\n${f.get('name')} (${f.get('email')})`;
  location.href = `mailto:harshsvanarase@gmail.com?subject=${encodeURIComponent('Portfolio message from ' + f.get('name'))}&body=${encodeURIComponent(body)}`;
});

/* ---------- scroll reveals ---------- */
(() => {
  const sel = '.eyebrow, .title, .timeline li, .card, .skills, .two > *, .more, .foot > *, .rest > .icons, .tk-legend, .tk-card';
  const els = [...document.querySelectorAll(sel)];
  els.forEach((el, i) => { el.classList.add('reveal'); el.style.setProperty('--d', ((i % 3) * .08) + 's'); });
  const io2 = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io2.unobserve(e.target); }
  }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  els.forEach(el => io2.observe(el));
})();

/* ---------- letter-glitch background (cheap: only changed cells are redrawn) ---------- */
(() => {
  const canvas = document.getElementById('glitch');
  const ctx = canvas.getContext('2d');
  const COLORS = ['#5e4491', '#a476ff', '#241a38'].map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)));
  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$&*()-_+=/[]{};:<>,0123456789';
  const CW = LITE ? 18 : 12, CH = LITE ? 30 : 22, STEP = LITE ? 100 : 40;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cols = 0, rows = 0, ch = [], from = [], to = [], t = [], active = new Set();
  let visible = false, running = false, last = 0, dpr = 1;
  const rc = () => COLORS[Math.random() * COLORS.length | 0];
  const rch = () => CHARS[Math.random() * CHARS.length | 0];

  function drawCell(i) {
    const k = t[i], a = from[i], b = to[i];
    const x = (i % cols) * CW, y = (i / cols | 0) * CH;
    ctx.clearRect(x, y, CW, CH);
    ctx.fillStyle = `rgb(${a[0] + (b[0] - a[0]) * k | 0},${a[1] + (b[1] - a[1]) * k | 0},${a[2] + (b[2] - a[2]) * k | 0})`;
    ctx.fillText(ch[i], x, y);
  }
  function resize() {
    const r = canvas.getBoundingClientRect();
    if (!r.width) return;
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = r.width * dpr; canvas.height = r.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = '16px monospace'; ctx.textBaseline = 'top';
    cols = Math.ceil(r.width / CW); rows = Math.ceil(r.height / CH);
    const n = cols * rows;
    ch = Array.from({ length: n }, rch); from = Array.from({ length: n }, rc); to = from.slice(); t = new Array(n).fill(1);
    active.clear();
    for (let i = 0; i < n; i++) drawCell(i);
  }
  function tick(now) {
    if (!visible) { running = false; return; }
    if (now - last >= STEP && !(LITE && now - lastScroll < 140)) {
      last = now;
      const n = Math.max(2, cols * rows * .015 | 0);
      for (let k = 0; k < n; k++) {
        const i = Math.random() * ch.length | 0;
        const c = t[i], a = from[i], b = to[i];
        from[i] = [a[0] + (b[0] - a[0]) * c, a[1] + (b[1] - a[1]) * c, a[2] + (b[2] - a[2]) * c];
        to[i] = rc(); ch[i] = rch(); t[i] = 0; active.add(i);
      }
      active.forEach(i => { t[i] = Math.min(1, t[i] + .12); drawCell(i); if (t[i] >= 1) active.delete(i); });
    }
    requestAnimationFrame(tick);
  }
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    canvas.classList.toggle('on', visible);
    if (visible && !running && !reduced) { running = true; requestAnimationFrame(tick); }
  }, { threshold: .05 }).observe(canvas.parentElement);
  addEventListener('resize', () => { resize(); });
  resize();
})();

/* ---------- extra motion ---------- */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // scroll progress bar + timeline line
  const bar = document.getElementById('progress'), tl = document.querySelector('.timeline');
  const items = [...tl.children];
  let tick = 0;
  let lastP = -1, lastBar = -1; const litState = items.map(() => false);
  let tlTop = 0, tlH = 1, itTop = [], docH = 0;
  const calcTl = () => { tlTop = pageTop(tl); tlH = tl.offsetHeight || 1; itTop = items.map(pageTop); docH = document.documentElement.scrollHeight; };
  relayout.push(calcTl); calcTl();
  function onScroll() {
    tick = 0;
    const max = docH - innerHeight, mid = innerHeight * .6;
    const r = { top: tlTop - scrollY, height: tlH }, tops = itTop.map(t => t - scrollY);
    const b = max > 0 ? scrollY / max : 0;
    if (Math.abs(b - lastBar) > .0005) { bar.style.transform = `scaleX(${b})`; lastBar = b; }
    const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
    if (Math.abs(p - lastP) > .004 || p === 0 || p === 1) { if (p !== lastP) tl.style.setProperty('--p', p); lastP = p; }
    items.forEach((li, i) => { const on = tops[i] < mid; if (on !== litState[i]) { litState[i] = on; li.classList.toggle('lit', on); } });
  }
  addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(onScroll); }, { passive: true });
  onScroll();

  // rotating headline phrase: typed and deleted like code in an editor
  const rotw = document.getElementById('rotw');
  const rotEl = rotw.firstElementChild;
  const words = ['autonomous AI agents', 'RAG pipelines', 'full-stack AI products', 'research copilots'];
  if (!reduced) {
    let w = 0, n = 0, dir = 1;
    rotEl.textContent = '';
    const tick = () => {
      const word = words[w];
      n += dir;
      rotEl.textContent = word.slice(0, n);
      let wait = dir > 0 ? 55 + Math.random() * 45 : 24;
      if (dir > 0 && n === word.length) { dir = -1; wait = 2000; }
      else if (dir < 0 && n === 0) { dir = 1; w = (w + 1) % words.length; wait = 380; }
      setTimeout(tick, wait);
    };
    setTimeout(tick, 3300);
  }

  // cursor spotlight + soft 3D tilt (mouse only)
  if (fine && !reduced) {
    document.querySelectorAll('.skill, .card .shot').forEach(el => {
      el.classList.add('spot');
      const shot = el.classList.contains('shot');
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px');
        if (shot) {
          const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
          el.style.transition = 'transform .1s ease-out';
          el.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
        }
      });
      el.addEventListener('pointerleave', () => { if (shot) { el.style.transition = 'transform .7s cubic-bezier(.22,1,.36,1)'; el.style.transform = ''; } });
    });
  }
})();

/* ---------- animated intro: words light up as you scroll ---------- */
(() => {
  const intro = document.getElementById('intro');
  const wrap = (node) => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const s = document.createElement('span'); s.className = /^[.,;:!?]/.test(part) ? 'w p' : 'w'; s.textContent = part; frag.appendChild(s);
        });
        n.replaceWith(frag);
      } else wrap(n);
    });
  };
  wrap(intro);
  const words = [...intro.querySelectorAll('.w')];
  let lit = 0, f = 0, inTop = 0;
  const calcIn = () => { inTop = pageTop(intro); };
  relayout.push(calcIn); calcIn();
  function update() {
    f = 0;
    const r = { top: inTop - scrollY }, vh = innerHeight;
    const p = Math.min(1, Math.max(0, (vh * .9 - r.top) / (vh * .6)));
    const n = Math.round(p * words.length);
    if (n === lit) return;
    words.forEach((w, i) => w.classList.toggle('on', i < n));
    lit = n;
  }
  addEventListener('scroll', () => { if (!f) f = requestAnimationFrame(update); }, { passive: true });
  addEventListener('resize', update);
  update();
})();

/* ---------- nav hover highlight ---------- */
(() => {
  const ul = document.querySelector('#main-nav ul');
  const links = [...ul.querySelectorAll('a')];
  const hl = document.createElement('span');
  hl.className = 'hl'; hl.setAttribute('aria-hidden', 'true');
  ul.prepend(hl);
  let hovering = false, first = true;
  const pad = () => (innerWidth < 768 ? 4 : 9);
  function place(a, strong) {
    if (!a) { hl.style.opacity = 0; return; }
    if (first) { hl.style.transition = 'none'; }
    const ar = a.parentElement.getBoundingClientRect(), ur = ul.getBoundingClientRect();
    hl.style.left = (ar.left - ur.left - pad()) + 'px';
    hl.style.width = (ar.width + pad() * 2) + 'px';
    hl.style.opacity = strong ? 1 : .85;
    if (first) { void hl.offsetWidth; hl.style.transition = ''; first = false; }
  }
  const active = () => links.find(l => l.classList.contains('active'));
  links.forEach(a => {
    a.addEventListener('pointerenter', () => { hovering = true; place(a, true); });
    a.addEventListener('focus', () => place(a, true));
    a.addEventListener('blur', () => place(active(), false));
  });
  ul.addEventListener('pointerleave', () => { hovering = false; place(active(), false); });
  new MutationObserver(() => { if (!hovering) place(active(), false); })
    .observe(ul, { attributes: true, attributeFilter: ['class'], subtree: true });
  addEventListener('resize', () => place(active(), hovering));
  const re = () => { hl.style.transition = 'none'; place(hovering ? links.find(l => l.matches(':hover')) || active() : active(), hovering); void hl.offsetWidth; hl.style.transition = ''; };
  if (window.ResizeObserver) { const ro = new ResizeObserver(re); ro.observe(ul); links.forEach(l => ro.observe(l)); }
  document.fonts && document.fonts.ready.then(() => place(active(), false));
})();

/* ---------- liquid glass: pointer light + tap ripple ---------- */
(() => {
  const glass = '.icon-btn, .btns a, .more, .live-clock, #main-nav, .chat-form button, .chat-sugg button, .chat-x';
  const tap = '.icon-btn, .btns a, .more, .live-clock, button[type=submit], .skill';
  document.addEventListener('pointermove', e => {
    const el = e.target.closest && e.target.closest(glass);
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    el.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });
  document.addEventListener('pointerdown', e => {
    const el = e.target.closest && e.target.closest(tap);
    if (!el) return;
    const r = el.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.4;
    const s = document.createElement('span');
    s.className = 'ripple';
    s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    el.appendChild(s);
    s.addEventListener('animationend', () => s.remove());
  }, { passive: true });
})();

/* ---------- reluctant magnetic hover: elements drift toward the cursor slowly, as if resisting ---------- */
(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const sel = '.icon-btn, .btns a, .more, .live-clock, button[type=submit], #main-nav a';
  const st = new WeakMap(), live = new Set();
  let raf = 0;
  const get = el => { let s = st.get(el); if (!s) { s = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 }; st.set(el, s); } return s; };
  function loop() {
    raf = 0;
    live.forEach(el => {
      const s = get(el);
      s.vx = (s.vx + (s.tx - s.x) * .03) * .86;
      s.vy = (s.vy + (s.ty - s.y) * .03) * .86;
      s.x += s.vx; s.y += s.vy;
      el.style.setProperty('--mxo', s.x.toFixed(2) + 'px'); el.style.setProperty('--myo', s.y.toFixed(2) + 'px');
      if (!s.tx && !s.ty && Math.abs(s.x) + Math.abs(s.y) + Math.abs(s.vx) + Math.abs(s.vy) < .05) {
        el.style.removeProperty('--mxo'); el.style.removeProperty('--myo'); s.x = s.y = s.vx = s.vy = 0; live.delete(el);
      }
    });
    if (live.size) raf = requestAnimationFrame(loop);
  }
  const kick = el => { live.add(el); if (!raf) raf = requestAnimationFrame(loop); };
  document.addEventListener('pointermove', e => {
    const el = e.target.closest && e.target.closest(sel);
    if (!el) return;
    const r = el.getBoundingClientRect(), s = get(el);
    const max = el.matches('#main-nav a') ? 5 : 9;
    s.tx = Math.max(-max, Math.min(max, (e.clientX - (r.left + r.width / 2)) * .35));
    s.ty = Math.max(-max, Math.min(max, (e.clientY - (r.top + r.height / 2)) * .35));
    kick(el);
  }, { passive: true });
  document.addEventListener('pointerout', e => {
    const el = e.target.closest && e.target.closest(sel);
    if (!el || (e.relatedTarget && el.contains(e.relatedTarget))) return;
    const s = get(el); s.tx = s.ty = 0; kick(el);
  }, { passive: true });
})();

/* ---------- welcome splash: let the page animate in once the curtain lifts ---------- */
(() => {
  const s = document.getElementById('splash');
  const done = () => { document.body.classList.remove('splashing'); s && s.remove(); };
  if (!s || matchMedia('(prefers-reduced-motion: reduce)').matches) return done();
  setTimeout(() => document.body.classList.remove('splashing'), 3000);
  setTimeout(done, 3900);
})();



/* ---------- landing art: a build-it-yourself diagram of how I ship AI systems ---------- */
(() => {
  const cv = document.getElementById('art');
  if (!cv) return;
  const wrap = cv.parentElement, ctx = cv.getContext('2d');
  const tip = document.getElementById('art-tip');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MONO = 'ui-monospace, "Cascadia Code", Consolas, Menlo, monospace';
  const NODES = [
    { k: 'LLM', d: 'explains the numbers, never invents them', ring: 0, a: 0, c: '#c792ff' },
    { k: 'Python', d: 'every number is computed in code, not guessed', ring: 0, a: Math.PI, c: '#8dff9c' },
    { k: 'Agents', d: 'autonomous agents that plan and use tools', ring: 1, a: 1.1, c: '#7fd8ff' },
    { k: 'RAG', d: 'retrieval over ~2,000 NSE stocks on Supabase + PostgreSQL', ring: 1, a: 1.1 + Math.PI, c: '#ffb86c' },
    { k: 'APIs', d: 'FastAPI services and cloud integrations', ring: 2, a: 2.2, c: '#ff6ac1' },
    { k: 'Data', d: 'pipelines that turn raw data into decisions', ring: 2, a: 2.2 + Math.PI, c: '#ffe27a' },
  ];
  const RINGS = [{ tx: .35, tz: 0 }, { tx: .35, tz: 1.05 }, { tx: .35, tz: -1.05 }];
  const RR = 1.6;

  // points: a core sphere and a dust shell, both fly in from random places
  const pts = [];
  const fib = (n, i) => { const y = 1 - 2 * (i + .5) / n, r = Math.sqrt(1 - y * y), t = i * 2.399963; return [Math.cos(t) * r, y, Math.sin(t) * r]; };
  const rs = () => (Math.random() * 2 - 1) * 5;
  const NC = LITE ? 120 : 260, ND = LITE ? 50 : 170;
  for (let i = 0; i < NC; i++) { const d = fib(NC, i); pts.push({ t: [d[0] * .72, d[1] * .72, d[2] * .72], s: [rs(), rs(), rs()], dl: Math.random() * .7, core: true, y: d[1] }); }
  for (let i = 0; i < ND; i++) { const d = fib(ND, i), r = 1.95 + Math.random() * .3; pts.push({ t: [d[0] * r, d[1] * r, d[2] * r], s: [rs(), rs(), rs()], dl: Math.random() * .9, core: false, tw: Math.random() * 6 }); }

  let cvTop = 0, cvLeft = 0;
  const calcCv = () => { let y = 0, x = 0; for (let n = cv; n; n = n.offsetParent) { y += n.offsetTop; x += n.offsetLeft; } cvTop = y; cvLeft = x; };
  relayout.push(calcCv); calcCv();
  const cvRect = () => ({ left: cvLeft - scrollX, top: cvTop - scrollY });
  let W = 0, H = 0, dpr = 1;
  const size = () => { dpr = LITE ? 1 : Math.min(devicePixelRatio || 1, 1.5); W = wrap.clientWidth; H = wrap.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size();

  let orbT = 0, speed = 1, lastNow = 0, yaw = .6, pitch = .38, vyaw = 0, dragging = false, moved = 0, last = null, ptr = null, hover = -1, T0 = performance.now(), running = false, raf = 0;
  const D = 12, ease = x => 1 - Math.pow(1 - x, 3), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const view = (x, y, z) => {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const x1 = x * cy - z * sy, z1 = x * sy + z * cy, y1 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
    const S = Math.min(W, H) * .2, k = S * D / (D + z2);
    return [W / 2 + x1 * k, H / 2 - y1 * k, z2, k];
  };
  const orbit = (ring, ang) => {
    const p = RINGS[ring];
    let x = Math.cos(ang) * RR, y = 0, z = Math.sin(ang) * RR;
    const cx = Math.cos(p.tx), sx = Math.sin(p.tx); let y1 = y * cx - z * sx, z1 = y * sx + z * cx; y = y1; z = z1;
    const cz = Math.cos(p.tz), sz = Math.sin(p.tz); const x2 = x * cz - y * sz, y2 = x * sz + y * cz;
    return [x2, y2, z];
  };
  const stops = [[91, 227, 196], [164, 118, 255]];
  const mix = t => stops[0].map((v, i) => (v + (stops[1][i] - v) * t) | 0);

  function frame(now) {
    const dt = lastNow ? Math.min(.05, (now - lastNow) / 1000) : 0; lastNow = now;
    speed += ((hover >= 0 ? 0 : 1) - speed) * .14; orbT += dt * speed;
    const T = (now - T0) / 1000, built = reduced ? 1 : clamp(T / 2.6, 0, 1);
    ctx.clearRect(0, 0, W, H);

    // orbit rings
    ctx.lineWidth = 1;
    const ringA = clamp((T - 1.2) / 1, 0, 1) || (reduced ? 1 : 0);
    RINGS.forEach((_, r) => {
      ctx.strokeStyle = 'rgba(164,118,255,' + (.16 * ringA) + ')'; ctx.beginPath();
      for (let i = 0; i <= 64; i++) { const o = orbit(r, i / 64 * 6.2832), p = view(o[0], o[1], o[2]); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
      ctx.stroke();
    });

    // core glow
    const c0 = view(0, 0, 0), pulse = 1 + .05 * Math.sin(T * 2.2);
    const g = ctx.createRadialGradient(c0[0], c0[1], 0, c0[0], c0[1], c0[3] * 1.5 * pulse);
    g.addColorStop(0, 'rgba(164,118,255,' + (.5 * built) + ')'); g.addColorStop(1, 'rgba(164,118,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c0[0], c0[1], c0[3] * 1.5 * pulse, 0, 7); ctx.fill();

    // points
    const px = ptr ? ptr[0] : -999, py = ptr ? ptr[1] : -999;
    const bot = window.__bot; let bx = -999, by = -999, br = 0, bsp = 0;
    if (bot) { const rc = cvRect(); bx = bot.x - rc.left; by = bot.y - rc.top; br = bot.r * 2.3; bsp = Math.min(Math.hypot(bot.vx, bot.vy), 40); }
    pts.forEach(p => {
      const e = reduced ? 1 : ease(clamp((T - p.dl) / 1.7, 0, 1));
      const sc = p.core ? pulse : 1;
      const v = view((p.s[0] + (p.t[0] * sc - p.s[0]) * e), (p.s[1] + (p.t[1] * sc - p.s[1]) * e), (p.s[2] + (p.t[2] * sc - p.s[2]) * e));
      let sx = v[0], sy = v[1];
      const dx = sx - px, dy = sy - py, d = Math.hypot(dx, dy);
      if (d < 90 && d > .1) { const f = (1 - d / 90) ** 2 * 26; sx += dx / d * f; sy += dy / d * f; }
      if (br) { const ex = sx - bx, ey = sy - by, ed = Math.hypot(ex, ey); if (ed < br && ed > .1) { const f = (1 - ed / br) ** 2 * (34 + bsp * 2.2); sx += ex / ed * f; sy += ey / ed * f; } }
      const depth = clamp(.95 - v[2] * .12, .25, 1);
      if (p.core) { const col = mix((p.y + 1) / 2); ctx.fillStyle = 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',' + (depth * e) + ')'; ctx.fillRect(sx - 1.2, sy - 1.2, 2.4, 2.4); }
      else { ctx.fillStyle = 'rgba(255,255,255,' + ((.18 + .22 * Math.sin(T * 1.5 + p.tw)) * depth * e) + ')'; ctx.fillRect(sx - .8, sy - .8, 1.6, 1.6); }
    });

    // nodes, links, data packets
    const na = reduced ? 1 : clamp((T - 1.5) / .9, 0, 1);
    let nearest = -1, nd = 28;
    const proj = NODES.map((n, i) => {
      const o = orbit(n.ring, n.a + orbT * (reduced ? 0 : .28) * (n.ring === 1 ? -1 : 1)), v = view(o[0], o[1], o[2]);
      if (br) { const ex = v[0] - bx, ey = v[1] - by, ed = Math.hypot(ex, ey); if (ed < br * 1.25 && ed > .1) { const f = (1 - ed / (br * 1.25)) ** 2 * (46 + bsp * 2.6); v[0] += ex / ed * f; v[1] += ey / ed * f; } }
      ctx.font = '700 13px ' + MONO; const lw = ctx.measureText(n.k).width;
      const onLabel = ptr && px > v[0] + 4 && px < v[0] + 16 + lw && py > v[1] - 24 && py < v[1] + 4;
      const d = onLabel ? 0 : (ptr ? Math.hypot(v[0] - px, v[1] - py) : 99); if (d < nd && na > .9) { nd = d; nearest = i; }
      return v;
    });
    hover = nearest;
    if (na > 0) NODES.forEach((n, i) => {
      const v = proj[i], hot = i === hover, a = na * clamp(1 - v[2] * .08, .45, 1);
      ctx.globalAlpha = a;
      ctx.strokeStyle = n.c; ctx.lineWidth = hot ? 1.6 : 1; ctx.globalAlpha = a * (hot ? .8 : .28);
      ctx.beginPath(); ctx.moveTo(c0[0], c0[1]); ctx.lineTo(v[0], v[1]); ctx.stroke();
      ctx.globalAlpha = a;
      const q = (T * (hot ? .9 : .45) + i * .37) % 1;
      [q, 1 - ((q + .5) % 1)].forEach(u => {
        const x = c0[0] + (v[0] - c0[0]) * u, y = c0[1] + (v[1] - c0[1]) * u;
        ctx.fillStyle = n.c; ctx.beginPath(); ctx.arc(x, y, hot ? 2.4 : 1.7, 0, 7); ctx.fill();
      });
      const gr = ctx.createRadialGradient(v[0], v[1], 0, v[0], v[1], hot ? 26 : 16);
      gr.addColorStop(0, n.c); gr.addColorStop(1, 'transparent');
      ctx.globalAlpha = a * (hot ? .7 : .45); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(v[0], v[1], hot ? 26 : 16, 0, 7); ctx.fill();
      ctx.globalAlpha = a; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(v[0], v[1], hot ? 5 : 3.6, 0, 7); ctx.fill();
      ctx.font = (hot ? '700 13px ' : '600 11px ') + MONO; ctx.fillStyle = hot ? '#fff' : n.c;
      ctx.fillText(n.k, v[0] + 10, v[1] - 8);
      ctx.globalAlpha = 1;
    });
    cv.classList.toggle('hov', hover >= 0);
    if (hover !== shown) {
      shown = hover;
      tip.innerHTML = hover >= 0 ? '<b style="color:' + NODES[hover].c + '">' + NODES[hover].k + '</b> ' + NODES[hover].d : '';
    }
  }
  let shown = -2;

  let lastDraw = 0;
  function loop(now) {
    raf = 0; if (!running) return;
    if (LITE && (now - lastDraw < 33 || now - lastScroll < 140)) { raf = requestAnimationFrame(loop); return; }
    lastDraw = now;
    if (!dragging) {
      yaw += vyaw + (reduced ? 0 : .0028) * speed; vyaw *= .94;
      const bt = window.__bot;
      if (bt && bt.moving) { const rc = cvRect(), dd = Math.hypot(bt.x - (rc.left + W / 2), bt.y - (rc.top + H / 2)), pr = clamp(1 - dd / (Math.min(W, H) * .75), 0, 1); vyaw += clamp(bt.vx, -40, 40) * .00005 * pr; }
      if (ptr) pitch += ((.38 + (ptr[1] / H - .5) * .5) - pitch) * .04;
    }
    frame(now);
    raf = requestAnimationFrame(loop);
  }
  const start = () => { if (!running) { running = true; raf = requestAnimationFrame(loop); } };
  new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) start(); else running = false; }), { threshold: .02 }).observe(wrap);
  addEventListener('resize', () => { size(); frame(performance.now()); });

  const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.addEventListener('pointerdown', e => { dragging = true; moved = 0; last = [e.clientX, e.clientY]; ptr = pos(e); try { cv.setPointerCapture(e.pointerId); } catch (_) {} });
  cv.addEventListener('pointermove', e => {
    ptr = pos(e);
    if (!dragging) return;
    const dx = e.clientX - last[0], dy = e.clientY - last[1]; last = [e.clientX, e.clientY]; moved += Math.abs(dx) + Math.abs(dy);
    yaw += dx * .009; pitch = clamp(pitch + dy * .006, -.2, 1.1); vyaw = dx * .0008;
  });
  const up = () => { dragging = false; };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') ptr = null; });
  // start the build once the welcome curtain has gone
  if (!reduced) T0 = performance.now() + 2800;
  frame(performance.now());
})();


/* ---------- live IST clock (with seconds) ---------- */
(() => {
  const el = document.getElementById('clock');
  if (!el) return;
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tick = () => {
    if (!document.hidden) { el.textContent = fmt.format(new Date()); if (!calm && el.animate) el.animate([{ transform: 'scale(1.09, .92)' }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.34,1.56,.64,1)' }); }
    setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
  };
  tick();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) el.textContent = fmt.format(new Date()); });
})();

/* ---------- project cards: "under the hood" flip ---------- */
document.getElementById('project-grid').addEventListener('click', e => {
  const b = e.target.closest('.hood-btn');
  if (!b) return;
  const card = b.closest('.card'), on = !card.classList.contains('hood-on');
  card.classList.toggle('hood-on', on);
  b.setAttribute('aria-expanded', on); card.querySelector('.hood').setAttribute('aria-hidden', !on);
  b.lastChild.textContent = on ? ' Back to preview' : ' Under the hood';
});

/* ---------- toolkit ---------- */
(() => {
  const D = 1;   // 1 = used day to day
  const T = [
    ['AI and ML', [['AI agents', D], ['RAG', D], ['LLM orchestration', D], ['Machine learning'], ['Deep learning'], ['NLP'], ['Prompt engineering'], ['TensorFlow'], ['scikit-learn'], ['OpenCV'], ['AI automation']]],
    ['AI coding tools', [['Claude Code', D], ['Codex', D], ['Gemini', D], ['Claude', D], ['ChatGPT', D], ['Antigravity', D]]],
    ['Backend', [['Python', D], ['FastAPI', D], ['SQL'], ['Flask'], ['REST APIs'], ['TypeScript'], ['JavaScript']]],
    ['Frontend', [['React', D], ['Next.js', D], ['Vite']]],
    ['Data', [['PostgreSQL', D], ['Supabase', D], ['Vector embeddings'], ['MySQL'], ['Dashboards'], ['Predictive analytics']]],
    ['Automation and tools', [['n8n', D], ['Docker', D], ['Git', D], ['Google Opal'], ['Linux'], ['AWS Connect'], ['Genesys Cloud']]],
  ];
  const g = document.getElementById('tk-grid');
  if (g) g.innerHTML = T.map(([n, items]) => `<div class="tk-card"><h4>${n}</h4><div class="tk-chips">${items.map(([t, d]) => `<span class="${d ? 'daily' : ''}">${t}</span>`).join('')}</div></div>`).join('');
})();

/* ---------- contact: copy email / phone ---------- */
(() => {
  const live = document.getElementById('copy-live');
  document.querySelectorAll('.copy-btn').forEach(b => b.addEventListener('click', async () => {
    const v = b.dataset.copy;
    try { await navigator.clipboard.writeText(v); }
    catch { const t = document.createElement('textarea'); t.value = v; t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch {} t.remove(); }
    b.classList.add('done'); if (live) live.textContent = 'Copied ' + v;
    clearTimeout(b._t); b._t = setTimeout(() => { b.classList.remove('done'); if (live) live.textContent = ''; }, 1600);
  }));
})();

/* ---------- glowing orb cursor (mouse only): a bright core on the pointer, a soft orb trailing it ---------- */
(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const orb = document.createElement('div'), core = document.createElement('div');
  orb.className = 'orb'; core.className = 'orb-core';
  orb.setAttribute('aria-hidden', 'true'); core.setAttribute('aria-hidden', 'true');
  document.body.append(orb, core);
  const HOT = 'a, button, [role="button"], summary, label, select, .skill, .chat-fab, .more';
  const TXT = 'input, textarea, [contenteditable="true"]';
  let mx = -99, my = -99, ox = -99, oy = -99, sc = 1, cs = 1, raf = 0, shown = false, hot = false, txt = false, down = false;
  const paint = () => {
    orb.style.transform = `translate3d(${ox.toFixed(1)}px,${oy.toFixed(1)}px,0) translate(-50%,-50%) scale(${sc.toFixed(3)})`;
    core.style.transform = `translate3d(${mx}px,${my}px,0) translate(-50%,-50%) scale(${cs.toFixed(3)})`;
  };
  const loop = () => {
    const ts = down ? .8 : hot ? 1.4 : 1, tc = down ? .7 : hot ? .6 : 1;
    ox += (mx - ox) * .2; oy += (my - oy) * .2; sc += (ts - sc) * .22; cs += (tc - cs) * .22; paint();
    raf = (Math.abs(mx - ox) + Math.abs(my - oy) > .15 || Math.abs(ts - sc) > .005 || Math.abs(tc - cs) > .005) ? requestAnimationFrame(loop) : 0;
  };
  const show = on => {
    if (on === shown) return; shown = on;
    orb.classList.toggle('on', on && !txt); core.classList.toggle('on', on && !txt);
    document.documentElement.classList.toggle('orb-cursor', on);
  };
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    if (!shown) { ox = mx = e.clientX; oy = my = e.clientY; }
    mx = e.clientX; my = e.clientY;
    show(true);
    if (!raf) raf = requestAnimationFrame(loop);
    core.style.transform = `translate3d(${mx}px,${my}px,0) translate(-50%,-50%) scale(${cs.toFixed(3)})`;
  }, { passive: true });
  document.addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse') return;
    const t = e.target.closest ? e.target : e.target.parentElement;
    const nt = !!(t && t.closest(TXT)), nh = !nt && !!(t && t.closest(HOT));
    if (nt !== txt) { txt = nt; orb.classList.toggle('on', shown && !txt); core.classList.toggle('on', shown && !txt); }
    if (nh !== hot) { hot = nh; if (!raf) raf = requestAnimationFrame(loop); }
  }, { passive: true });
  addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') { down = true; if (!raf) raf = requestAnimationFrame(loop); } }, { passive: true });
  addEventListener('pointerup', () => { down = false; if (!raf) raf = requestAnimationFrame(loop); }, { passive: true });
  document.documentElement.addEventListener('mouseleave', () => show(false));
  document.documentElement.addEventListener('mouseenter', () => { if (mx > 0) show(true); });
})();


/* ---------- experience: each role is typed out like code ---------- */
(() => {
  const items = [...document.querySelectorAll('#experience .timeline > li')];
  if (!items.length) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FILES = ['navrist.py', 'contactverse.py', 'thecxguru.py'];
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  items.forEach((li, idx) => {
    const when = li.querySelector('.when').textContent.trim();
    const role = li.querySelector('h4').textContent.trim();
    const where = li.querySelector('.where').textContent.trim();
    const did = li.querySelector('p:not(.where)').textContent.trim();
    // flat list of [text, class] pieces, typed in order
    const parts = [
      ['# ' + when, 'c'], ['\n', ''],
      ['role', 'v'], [' = ', ''], ['"' + role + '"', 's'], ['\n', ''],
      ['company', 'v'], [' = ', ''], ['"' + where + '"', 's'], ['\n', ''],
      ['summary', 'v'], [' = ', ''], ['"' + did + '"', 's'],
    ];
    const total = parts.reduce((n, p) => n + p[0].length, 0);
    li.classList.add('typed');
    li.innerHTML = '<div class="code-win"><div class="bar"><i></i><i></i><i></i><span>' + FILES[idx % FILES.length] + '</span></div>' +
      '<pre><code></code><span class="cur"></span></pre></div><p class="sr-only">' + esc(role + ', ' + where + ', ' + when + '. ' + did) + '</p>';
    const code = li.querySelector('code');
    const spans = parts.map(p => { const s = document.createElement('span'); if (p[1]) s.className = p[1]; code.appendChild(s); return s; });
    const shown = parts.map(() => 0);
    const render = n => { let left = n; parts.forEach((p, i) => { const k = Math.max(0, Math.min(p[0].length, left)); if (k !== shown[i]) { spans[i].textContent = p[0].slice(0, k); shown[i] = k; } left -= k; }); };
    if (reduced) { render(total); return; }
    const total_ms = LITE ? Math.min(2200, 500 + total * 7) : Math.min(3200, 700 + total * 11);
    let started = false;
    new IntersectionObserver((es, ob) => es.forEach(e => {
      if (!e.isIntersecting || started) return;
      started = true; ob.disconnect(); li.classList.add('typing');
      const t0 = performance.now();
      const tick = now => {
        const p = Math.min(1, (now - t0) / total_ms);
        render(Math.floor(total * (1 - Math.pow(1 - p, 1.6))));
        if (p < 1) requestAnimationFrame(tick); else { render(total); li.classList.remove('typing'); li.classList.add('typed-done'); }
      };
      requestAnimationFrame(tick);
    }), { threshold: .4 }).observe(li);
  });
})();

/* ---------- project screenshots: fade in once loaded, then slowly cycle like a screen recording ---------- */
(() => {
  document.querySelectorAll('.shots').forEach(box => {
    const imgs = [...box.querySelectorAll('img')];
    let loaded = 0, cur = 0, timer = 0, vis = true;
    new IntersectionObserver(es => { vis = es[0].isIntersecting; }, { threshold: .15 }).observe(box);
    const show = i => imgs.forEach((im, n) => im.classList.toggle('on', n === i));
    const ready = () => {
      if (++loaded < imgs.length) return;
      box.classList.add('ready'); show(0);
      if (imgs.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches)
        timer = setInterval(() => { if (!document.hidden && vis) show(cur = (cur + 1) % imgs.length); }, 3600);
    };
    imgs.forEach(im => { if (im.complete && im.naturalWidth) ready(); else { im.addEventListener('load', ready); im.addEventListener('error', () => { im.remove(); imgs.splice(imgs.indexOf(im), 1); }); } });
  });
})();

/* ---------- chatbot: a draggable, throwable robot. Tap it to ask about Harsh ---------- */
(() => {
  const root = document.createElement('div');
  root.className = 'chat';
  root.innerHTML = `
    <div class="chat-shadow" aria-hidden="true"></div>
    <button class="chat-fab idle" type="button" aria-label="Ask me anything about Harsh. Drag or throw me around." aria-expanded="false" aria-controls="chat-panel">
      <span class="bot-body"><img src="shots/bot.webp" alt="" width="360" height="328" decoding="async" draggable="false"></span>
      <span class="chat-tip">Ask me</span>
    </button>
    <section class="chat-panel" id="chat-panel" role="dialog" aria-label="Chat with Harsh's assistant" hidden>
      <header><img class="chat-av" src="shots/bot.webp" alt="" width="36" height="33"><div><b>Ask me</b><small>Harsh's AI assistant · answers from his profile</small></div>
        <button type="button" class="chat-x" aria-label="Close chat">&times;</button></header>
      <div class="chat-log" role="log" aria-live="polite"></div>
      <div class="chat-sugg"></div>
      <form class="chat-form" autocomplete="off">
        <input type="text" maxlength="300" placeholder="Ask me anything about Harsh…" aria-label="Your question" required>
        <button type="submit" aria-label="Send"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z"/></svg></button>
      </form>
    </section>`;
  document.body.appendChild(root);
  const fab = root.querySelector('.chat-fab'), body = root.querySelector('.bot-body'), shadow = root.querySelector('.chat-shadow');
  const panel = root.querySelector('.chat-panel'), log = root.querySelector('.chat-log');
  const form = root.querySelector('form'), input = form.querySelector('input'), sugg = root.querySelector('.chat-sugg');

  /* ----- chat ----- */
  const history = [];
  let busy = false;
  const add = (who, text) => {
    const d = document.createElement('div'); d.className = 'msg ' + who; d.textContent = text;
    log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
  };
  function placePanel() {
    const vw = innerWidth, vh = innerHeight, bm = vw < 768 ? 84 : 12;
    const W = Math.min(380, vw - 24), H = Math.min(540, vh - (vw < 768 ? 150 : 110));
    panel.style.width = W + 'px'; panel.style.height = H + 'px';
    const cx = x + S / 2;
    const left = Math.max(12, Math.min(vw - W - 12, cx - W / 2));
    let top = y - H - 12;
    if (top < 8) top = y + S + 12;
    top = Math.max(8, Math.min(vh - H - bm, top));
    panel.style.left = left + 'px'; panel.style.top = top + 'px';
  }
  const open = (on) => {
    if (on) placePanel();
    panel.hidden = !on; root.classList.toggle('open', on); fab.setAttribute('aria-expanded', on);
    if (on) { if (!log.children.length) greet(); setTimeout(() => input.focus({ preventScroll: true }), 50); }
  };
  function greet() {
    add('bot', "Hi! I'm Harsh's AI assistant. Ask me about his experience, projects, skills or how to get in touch.");
    ['What does Harsh do?', 'Tell me about Navrist AI', 'Which tech does he use?', 'How can I contact him?'].forEach(q => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = q; b.onclick = () => send(q); sugg.appendChild(b);
    });
  }
  function goBtn() {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'msg-go';
    b.innerHTML = 'Take me there (Contact) <span aria-hidden="true">→</span>';
    b.onclick = () => { open(false); const c = document.getElementById('contact'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    log.appendChild(b); log.scrollTop = log.scrollHeight;
  }
  async function send(q) {
    q = q.trim(); if (!q || busy) return;
    busy = true; sugg.hidden = true; input.value = '';
    add('user', q); history.push({ role: 'user', content: q });
    const t = add('bot typing', '…');
    try {
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: history }) });
      if (!r.ok) throw new Error('x');
      let text = '';
      const ct = r.headers.get('content-type') || '';
      if (ct.includes('event-stream') && r.body) {
        const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '';
        t.className = 'msg bot'; t.textContent = '';
        for (;;) {
          const { value, done } = await rd.read(); if (done) break;
          buf += dec.decode(value, { stream: true });
          const lines = buf.split(/\r?\n/); buf = lines.pop();
          for (const ln of lines) {
            if (!ln.startsWith('data:')) continue;
            const p = ln.slice(5).trim(); if (p === '[DONE]') continue;
            try { const j = JSON.parse(p); const c = j.response || (j.choices && j.choices[0] && j.choices[0].delta && j.choices[0].delta.content) || ''; if (c) { text += c; t.textContent = text; log.scrollTop = log.scrollHeight; } } catch {}
          }
        }
      } else { const j = await r.json(); text = j.reply || ''; t.className = 'msg bot'; t.textContent = text; }
      if (!text.trim()) throw new Error('x');
      history.push({ role: 'assistant', content: text });
      if (/contact|whatsapp|e-?mail|phone|reach|message/i.test(text)) goBtn();
    } catch {
      t.className = 'msg bot'; t.textContent = "I can't answer right now. You can reach Harsh from the Contact section below.";
      history.pop(); goBtn();
    }
    log.scrollTop = log.scrollHeight; busy = false;
  }
  root.querySelector('.chat-x').addEventListener('click', () => { open(false); fab.focus({ preventScroll: true }); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) { open(false); fab.focus({ preventScroll: true }); } });
  form.addEventListener('submit', e => { e.preventDefault(); send(input.value); });
  fab.addEventListener('click', e => { if (e.detail === 0) open(panel.hidden); });
  document.addEventListener('pointerdown', e => { if (!panel.hidden && !panel.contains(e.target)) open(false); }, true);

  /* ----- physics: the robot is a ball you can drag, throw and tap ----- */
  let S = innerWidth < 768 ? 64 : 76;
  const bottomGap = () => (innerWidth < 768 ? 84 : 14);
  const floorY = () => innerHeight - S - bottomGap();
  const maxX = () => innerWidth - S;
  let x = maxX() - 14, y = floorY(), vx = 0, vy = 0;
  let rz = 0, ry = 0, rx = 0, sq = 0, grab = 0;
  let dragging = false, raf = 0, last = 0, offX = 0, offY = 0, samples = [], moved = 0, downT = 0, onFloor = true;
  fab.style.width = fab.style.height = S + 'px';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function draw() {
    fab.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
    body.style.transform = `perspective(500px) rotateZ(${rz.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) rotateX(${rx.toFixed(1)}deg) scale(${(1 + sq + grab * .08).toFixed(3)}, ${(1 - sq + grab * .08).toFixed(3)})`;
    const h = clamp((floorY() - y) / 420, 0, 1);
    shadow.style.transform = `translate3d(${(x + S * .12).toFixed(1)}px,${(floorY() + S - 4).toFixed(1)}px,0) scale(${(1 - h * .55).toFixed(3)})`;
    shadow.style.opacity = (.7 - h * .5).toFixed(2); shadow.style.width = S * .76 + 'px';
  }
  function step(t) {
    raf = 0;
    const dt = Math.min((t - (last || t)) / 16.67, 2); last = t;
    if (!dragging) {
      vy += 1.15 * dt; x += vx * dt; y += vy * dt;
      const fl = floorY(), mx = maxX();
      if (x < 0) { x = 0; vx = -vx * .78; sq = Math.min(.25, Math.abs(vx) / 50); }
      if (x > mx) { x = mx; vx = -vx * .78; sq = Math.min(.25, Math.abs(vx) / 50); }
      if (y < 0) { y = 0; vy = -vy * .7; }
      onFloor = false;
      if (y >= fl) {
        y = fl; onFloor = true;
        if (Math.abs(vy) > 1.6) { sq = Math.min(.4, Math.abs(vy) / 38); vy = -vy * .74; onFloor = false; } else vy = 0;
        vx *= Math.pow(.94, dt);
      } else vx *= Math.pow(.998, dt);
      if (Math.abs(vx) < .05) vx = 0;
    }
    // tilt follows motion, springs back upright
    const tz = clamp(vx * 1.6, -28, 28), ty = clamp(vx * 3, -32, 32), tx = clamp(-vy * 1.1, -24, 24);
    rz += (tz - rz) * .16 * dt; ry += (ty - ry) * .16 * dt; rx += (tx - rx) * .16 * dt;
    sq *= Math.pow(.8, dt); if (sq < .004) sq = 0;
    grab += ((dragging ? 1 : 0) - grab) * .25 * dt;
    window.__bot = { x: x + S / 2, y: y + S / 2, r: S / 2, vx, vy, moving: dragging || !onFloor || vx !== 0 };
    if (window.__reflex) window.__reflex();
    draw();
    const still = !dragging && onFloor && vx === 0 && vy === 0 && sq === 0 && Math.abs(rz) + Math.abs(ry) + Math.abs(rx) < .3 && grab < .01;
    if (still) { rz = ry = rx = 0; grab = 0; draw(); fab.classList.add('idle'); last = 0; window.__bot.moving = false; return; }
    raf = requestAnimationFrame(step);
  }
  const wake = () => { fab.classList.remove('idle'); if (!raf) { last = 0; raf = requestAnimationFrame(step); } };

  fab.addEventListener('pointerdown', e => {
    if (e.button !== undefined && e.button > 0) return;
    dragging = true; moved = 0; downT = performance.now(); samples = [];
    offX = e.clientX - x; offY = e.clientY - y; vx = vy = 0;
    try { fab.setPointerCapture(e.pointerId); } catch {} root.classList.add('dragging'); wake();
  });
  fab.addEventListener('pointermove', e => {
    if (!dragging) return;
    const nx = clamp(e.clientX - offX, 0, maxX()), ny = clamp(e.clientY - offY, 0, innerHeight - S);
    moved += Math.abs(nx - x) + Math.abs(ny - y);
    const dx = nx - x, dy = ny - y; x = nx; y = ny;
    vx = dx * .6; vy = dy * .6;          // lets the tilt react while held
    const now = performance.now(); samples.push([now, x, y]); while (samples.length && now - samples[0][0] > 90) samples.shift();
  });
  const release = e => {
    if (!dragging) return;
    dragging = false; root.classList.remove('dragging');
    try { fab.releasePointerCapture(e.pointerId); } catch {}
    const isTap = moved < 8 && performance.now() - downT < 450;
    if (isTap) { vx = vy = 0; wake(); open(true); return; }
    const nowR = performance.now(); while (samples.length && nowR - samples[0][0] > 90) samples.shift();
    if (samples.length > 1) {
      const a = samples[0], b = samples[samples.length - 1], dt = Math.max(b[0] - a[0], 16);
      vx = clamp((b[1] - a[1]) / dt * 16.67, -48, 48); vy = clamp((b[2] - a[2]) / dt * 16.67, -48, 48);
    } else { vx = vy = 0; }
    onFloor = false; wake();
  };
  fab.addEventListener('pointerup', release); fab.addEventListener('pointercancel', release);
  fab.addEventListener('dragstart', e => e.preventDefault());
  addEventListener("resize", () => { S = innerWidth < 768 ? 64 : 76; fab.style.width = fab.style.height = S + "px"; x = clamp(x, 0, maxX()); y = Math.min(y, floorY()); if (!panel.hidden) placePanel(); wake(); });
  window.__bot = { x: x + S / 2, y: y + S / 2, r: S / 2, vx: 0, vy: 0, moving: false };
  draw();
})();

/* ---------- reflex: icons and buttons dodge the robot when it flies past, then settle back ---------- */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const els = [...document.querySelectorAll('.icon-btn, .btns a, .more, .live-clock')];
  const st = new Map(els.map(el => [el, { x: 0, y: 0, vx: 0, vy: 0, rot: 0, vr: 0 }]));
  let raf = 0, lastT = 0;
  function update() {
    const now = performance.now(); if (now - lastT < 4) { if (!raf) raf = requestAnimationFrame(again); return; } lastT = now;
    const b = window.__bot; let busy = false;
    const sp = b ? Math.min(Math.hypot(b.vx, b.vy), 40) : 0, R = b ? b.r + 64 : 0;
    st.forEach((s, el) => {
      const calm = !s.x && !s.y && !s.vx && !s.vy && !s.rot && !s.vr;
      if (calm && (!b || !b.moving)) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < -80 || r.top > innerHeight + 80) { if (!calm) { s.x = s.y = s.vx = s.vy = s.rot = s.vr = 0; el.style.removeProperty('--rxo'); el.style.removeProperty('--ryo'); el.style.removeProperty('rotate'); } return; }
      if (b && b.moving) {
        const cx = r.left + r.width / 2 - s.x, cy = r.top + r.height / 2 - s.y;
        const dx = cx - b.x, dy = cy - b.y, d = Math.hypot(dx, dy) || 1;
        if (d < R) {
          const k = (1 - d / R) ** 1.4, push = k * (2.2 + sp * .45);
          s.vx += dx / d * push + b.vx * .05 * k; s.vy += dy / d * push + b.vy * .05 * k;
          s.vr += (dx / d) * push * .9;
        }
      }
      s.vx = (s.vx + (0 - s.x) * .16) * .8; s.vy = (s.vy + (0 - s.y) * .16) * .8; s.vr = (s.vr + (0 - s.rot) * .14) * .78;
      s.x += s.vx; s.y += s.vy; s.rot += s.vr;
      if (Math.abs(s.x) + Math.abs(s.y) + Math.abs(s.vx) + Math.abs(s.vy) + Math.abs(s.rot) + Math.abs(s.vr) < .05) {
        s.x = s.y = s.vx = s.vy = s.rot = s.vr = 0; el.style.removeProperty('--rxo'); el.style.removeProperty('--ryo'); el.style.removeProperty('rotate');
      } else {
        busy = true;
        el.style.setProperty('--rxo', s.x.toFixed(2) + 'px'); el.style.setProperty('--ryo', s.y.toFixed(2) + 'px'); el.style.rotate = Math.max(-22, Math.min(22, s.rot)).toFixed(1) + 'deg';
      }
    });
    if (busy && !raf) raf = requestAnimationFrame(again);
  }
  function again() { raf = 0; update(); }
  window.__reflex = update;
})();
