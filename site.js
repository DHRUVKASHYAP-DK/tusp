/* =====================================================================
   ThriveUp Studios · site script (index.html + booking.html)

   ✎ EDIT THESE: everything on the site updates from here
   ===================================================================== */
window.SITE = {
  // Google Calendar appointment-schedule link (gives every booking a Google Meet link).
  // Google Calendar → Create → Appointment schedule → Save → Share → copy the booking page link.
  booking: '',
  // WhatsApp number with country code, digits only, e.g. '919876543210'. Leave '' to hide WhatsApp.
  whatsapp: '',
  email: 'hello@thriveupstudios.com',
  linkedin: '',            // e.g. 'https://www.linkedin.com/company/thriveupstudios'
  // Studio anthem (Spotify track / playlist link)
  spotify: 'https://open.spotify.com/track/4OigMohZdysiJr7oiwu1IL' // 100 Million · DIVINE & Karan Aujla
};
/* ===================================================================== */

{
const root = document.documentElement;
const $ = s => document.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- light / dark ---------- */
const modeBtn = $('#modeBtn'), themeMeta = $('meta[name="theme-color"]');
function paintMode(){
  const light = root.dataset.mode === 'light';
  if (modeBtn){ modeBtn.querySelector('.ic').textContent = light ? '☀' : '☾'; modeBtn.setAttribute('aria-label', 'Switch to ' + (light ? 'dark' : 'light') + ' mode'); }
  if (themeMeta) themeMeta.setAttribute('content', light ? '#f5f0e6' : '#100e0e');
  dispatchEvent(new Event('modechange'));
}
if (modeBtn) modeBtn.addEventListener('click', () => {
  const light = root.dataset.mode !== 'light';
  if (light) root.dataset.mode = 'light'; else delete root.dataset.mode;
  try { localStorage.setItem('tu-mode', light ? 'light' : 'dark'); } catch (e) {}
  paintMode();
});
paintMode();

/* ---------- loader ---------- */
const loader = $('#loader');
if (loader){
  const hide = () => setTimeout(() => loader.classList.add('gone'), 500);
  if (document.readyState === 'complete') hide(); else addEventListener('load', hide);
  setTimeout(() => loader.classList.add('gone'), 3000);
}

/* ---------- marquee ---------- */
const marq = $('#marq');
if (marq){
  const words = ['performance marketing','shopify websites','retention','systems building','meta + google ads','landing pages','made in surat'];
  marq.innerHTML = [...words, ...words].map(w => `<span>${w}</span>`).join('');
}

/* ---------- client proof (kept compact) ---------- */
const proof = $('#proof');
const scrollers = [];
if (proof){
  const tiles = [
    { name:'Yellow Melons', dom:'yellowmelons.in', url:'https://yellowmelons.in', shot:'previews/scroll-yellowmelons.jpg', did:'website + performance' },
    { name:'Berry Babe', dom:'berrybabe.in', url:'https://berrybabe.in', shot:'previews/scroll-berrybabe.jpg', did:'website + performance' },
    { name:'Gag Me Studios', dom:'gagmestudios.com', url:'https://gagmestudios.com', shot:'previews/scroll-gagmestudios.jpg', did:'full stack' },
    { name:'Alankrit', dom:'alankritbystf.com', url:'https://alankritbystf.com', shot:'', tone:'#e8c37a', line:'objects of desire.', did:'jewellery · growth' },
    { name:'Miso by Sonia', dom:'misobysonia.com', url:'https://misobysonia.com', shot:'previews/scroll-misobysonia.jpg', did:'retention + systems' }
  ];
  proof.innerHTML = tiles.map((t, i) => `<a class="tile reveal" href="${t.url}" target="_blank" rel="noopener" aria-label="${t.name} website (opens in new tab)">
      <div class="frame" style="--tone:${t.tone || '#d4ff4d'}"><div class="bar"><i></i><i></i><i></i><span>${t.dom}</span></div>
        ${t.shot ? `<img class="shot" data-i="${i}" src="${t.shot}" alt="${t.name} homepage">` : `<div class="card"><b>${t.name}</b><span>${t.line}</span></div>`}
      </div>
      <div class="cap"><b>${t.name}</b><span>${t.did}</span></div></a>`).join('')
    + `<div class="tile next reveal"><div class="frame"><b>your brand<br><em>next.</em></b><a class="btn" href="#book"><span class="dot"></span> be next</a></div><div class="cap"><b>this slot is open</b><span>we take a few brands at a time</span></div></div>`;
  proof.insertAdjacentHTML('afterend', '<p class="lbl" style="margin-top:22px">also on file · <b style="color:var(--muted);font-weight:400">nishorama · retention + systems</b></p>');

  function build(img){
    const frame = img.parentNode;
    if (img.anim){ img.anim.cancel(); img.anim = null; }
    const d = img.clientHeight - (frame.clientHeight - img.offsetTop);
    if (calm || d <= 8) return;
    const ms = Math.max(14000, (2 * d / 110) / 0.8 * 1000);
    img.anim = img.animate([
      { transform:'translateY(0)', offset:0 }, { transform:'translateY(0)', offset:.08, easing:'ease-in-out' },
      { transform:`translateY(${-d}px)`, offset:.48 }, { transform:`translateY(${-d}px)`, offset:.56, easing:'ease-in-out' },
      { transform:'translateY(0)', offset:.96 }, { transform:'translateY(0)', offset:1 }
    ], { duration: ms, iterations: Infinity });
    img.anim.currentTime = (+img.dataset.i || 0) * 2200;
    if (frame.dataset.vis === '1' && !frame.matches(':hover')) img.anim.play(); else img.anim.pause();
  }
  proof.querySelectorAll('.shot').forEach(img => {
    const ok = () => { if (img.naturalWidth){ scrollers.push(img); build(img); } };
    if (img.complete) ok(); else img.addEventListener('load', ok);
    const frame = img.parentNode;
    frame.addEventListener('mouseenter', () => img.anim && img.anim.pause());
    frame.addEventListener('mouseleave', () => img.anim && frame.dataset.vis === '1' && img.anim.play());
  });
  const frameObs = new IntersectionObserver(es => es.forEach(e => {
    const f = e.target, img = f.querySelector('.shot'); f.dataset.vis = e.isIntersecting ? '1' : '0';
    if (img && img.anim){ if (e.isIntersecting && !f.matches(':hover')) img.anim.play(); else img.anim.pause(); }
  }), { threshold: .05 });
  proof.querySelectorAll('.frame').forEach(f => frameObs.observe(f));
  let rt; const proofRO = new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => scrollers.forEach(build), 150); });
  proofRO.observe(proof);
}

/* ---------- reveal + kinetic headlines ---------- */
const revealObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); revealObs.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal,.kin').forEach(el => revealObs.observe(el));

/* ---------- cursor ---------- */
const cur = $('#cursor'), trail = $('#trail');
if (cur && trail && matchMedia('(pointer:fine)').matches){
  let mx = -99, my = -99, tx = -99, ty = -99;
  addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cur.style.left = mx + 'px'; cur.style.top = my + 'px'; });
  (function tick(){ tx += (mx - tx) * .18; ty += (my - ty) * .18; trail.style.left = tx + 'px'; trail.style.top = ty + 'px'; requestAnimationFrame(tick); })();
  document.addEventListener('mouseover', e => cur.classList.toggle('hot', !!e.target.closest('a,button,summary,label,.pain,.step,.tile,input,select')));
}

/* ---------- sticky mobile CTA ---------- */
const sticky = $('#sticky'), heroEl = $('#hero'), bookEl = $('#book');
if (sticky && heroEl){
  const seen = { hero: true, book: false };
  const upd = () => sticky.classList.toggle('show', !seen.hero && !seen.book);
  const stickyObs = new IntersectionObserver(es => es.forEach(e => { seen[e.target === heroEl ? 'hero' : 'book'] = e.isIntersecting; upd(); }), { threshold: .05 });
  stickyObs.observe(heroEl); if (bookEl) stickyObs.observe(bookEl);
}

/* ---------- footer contact links ---------- */
const foot = $('#footLinks');
if (foot){
  const links = [];
  if (SITE.email) links.push([`mailto:${SITE.email}`, SITE.email]);
  if (SITE.whatsapp) links.push([`https://wa.me/${SITE.whatsapp}`, 'whatsapp']);
  if (SITE.linkedin) links.push([SITE.linkedin, 'linkedin']);
  links.push([document.body.classList.contains('bk-page') ? 'index.html' : 'booking.html', document.body.classList.contains('bk-page') ? 'main site' : 'booking page']);
  links.forEach(([href, text]) => { const a = document.createElement('a'); a.href = href; a.textContent = text; if (/^https?:/.test(href)){ a.target = '_blank'; a.rel = 'noopener'; } foot.appendChild(a); });
}

/* ---------- lead form → booking ---------- */
const form = $('#leadForm'), card = $('#bkCard'), slot = $('#slot');
if (form && card && slot){
  const KEY = 'tu-lead';
  try { const saved = JSON.parse(localStorage.getItem(KEY) || 'null'); if (saved){ ['name','brand','site','spend'].forEach(k => { if (saved[k] && form.elements[k]) form.elements[k].value = saved[k]; }); (saved.goals || []).forEach(g => { const c = form.querySelector(`input[name=goal][value="${CSS.escape(g)}"]`); if (c) c.checked = true; }); } } catch (e) {}
  const el = (tag, props = {}, kids = []) => { const n = document.createElement(tag); Object.assign(n, props); kids.forEach(k => n.append(k)); return n; };
  const btn = (href, text, ghost) => { const a = el('a', { href, className: 'btn' + (ghost ? ' ghost' : '') }); if (!ghost) a.append(el('span', { className: 'dot' })); a.append(' ' + text); if (/^https?:/.test(href)){ a.target = '_blank'; a.rel = 'noopener'; } return a; };

  function showSlot(d){
    card.classList.add('step2'); $('#st1').classList.remove('on'); $('#st2').classList.add('on');
    const msg = `Hi ThriveUp! I'd like to book a free growth call.\nName: ${d.name}\nBrand: ${d.brand}\nWebsite: ${d.site || '-'}\nMonthly ad spend: ${d.spend || '-'}\nNeed: ${d.goals.join(', ') || '-'}`;
    const wa = SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}` : '';
    const mail = SITE.email ? `mailto:${SITE.email}?subject=${encodeURIComponent('Growth call · ' + d.brand)}&body=${encodeURIComponent(msg)}` : '';
    slot.replaceChildren();
    const hi = el('p', { className: 'hi' }); hi.append('Nice to meet you, ', el('b', { textContent: d.name }), '. ');
    if (/^https:\/\//.test(SITE.booking)){
      hi.append('Pick a time that suits you:');
      let src = SITE.booking;
      if (/calendar\.google\.com\/calendar\/appointments/.test(src) && !/[?&]gv=true/.test(src)) src += (src.includes('?') ? '&' : '?') + 'gv=true';
      slot.append(hi, el('iframe', { src, title: 'Book a growth call with ThriveUp Studios', loading: 'lazy' }));
      const alts = el('div', { className: 'alts' });
      alts.append(btn(SITE.booking, 'open calendar in a new tab', true));
      if (wa) alts.append(btn(wa, 'prefer whatsapp?', true));
      slot.append(alts);
    } else {
      hi.append('Send us your details and we\'ll reply with a Google Meet link for a time that suits you.');
      const wait = el('div', { className: 'wait' }); wait.append(el('b', { textContent: 'The live calendar is being connected.' }), ' Until then, one tap sends us everything you just filled in.');
      const alts = el('div', { className: 'alts' });
      if (wa) alts.append(btn(wa, 'send on whatsapp'));
      if (mail) alts.append(btn(mail, wa ? 'or email us' : 'send by email', !!wa));
      slot.append(hi, wait, alts);
    }
    const back = el('button', { className: 'back', type: 'button', textContent: '← edit details' });
    back.addEventListener('click', () => { card.classList.remove('step2'); $('#st1').classList.add('on'); $('#st2').classList.remove('on'); });
    slot.append(back);
    card.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = form.elements, err = $('#formErr');
    const d = { name: f.name.value.trim(), brand: f.brand.value.trim(), site: f.site.value.trim(), spend: f.spend.value, goals: [...form.querySelectorAll('input[name=goal]:checked')].map(c => c.value) };
    f.name.setAttribute('aria-invalid', !d.name); f.brand.setAttribute('aria-invalid', !d.brand);
    if (!d.name || !d.brand){ err.textContent = 'Just your name and brand name, and you\'re through.'; (d.name ? f.brand : f.name).focus(); return; }
    err.textContent = '';
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e2) {}
    showSlot(d);
  });
}

/* ---------- hero particle network (three.js) ---------- */
const net = $('#net');
if (net && typeof THREE !== 'undefined' && !calm){
  try{
    const hero = net.parentElement;
    const renderer = new THREE.WebGLRenderer({ canvas: net, alpha: true, antialias: true });
    const size = () => { const w = hero.clientWidth, h = hero.clientHeight; renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(w, h, false); return { w, h }; };
    let { w, h } = size();
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(60, w / h, .1, 1000); camera.position.z = 60;
    const N = 100, pos = new Float32Array(N * 3), vel = [];
    for (let i = 0; i < N; i++){ pos[i*3] = (Math.random()-.5)*120; pos[i*3+1] = (Math.random()-.5)*70; pos[i*3+2] = (Math.random()-.5)*60; vel.push([(Math.random()-.5)*.04,(Math.random()-.5)*.04,(Math.random()-.5)*.04]); }
    const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({ color: 0xd4ff4d, size: .9, transparent: true, opacity: .8 });
    const points = new THREE.Points(pGeo, pMat); scene.add(points);
    const lGeo = new THREE.BufferGeometry(), lMat = new THREE.LineBasicMaterial({ color: 0xff3ea5, transparent: true, opacity: .22 });
    const lines = new THREE.LineSegments(lGeo, lMat); scene.add(lines);
    const recolor = () => { const light = root.dataset.mode === 'light'; pMat.color.setHex(light ? 0x4a6800 : 0xd4ff4d); lMat.color.setHex(light ? 0xc0136f : 0xff3ea5); };
    recolor(); addEventListener('modechange', recolor);
    let nx = 0, ny = 0; addEventListener('mousemove', e => { nx = (e.clientX/innerWidth - .5)*2; ny = (e.clientY/innerHeight - .5)*2; });
    const LIM = [70, 40, 30]; let visible = true;
    const netObs = new IntersectionObserver(es => { visible = es[0].isIntersecting; }); netObs.observe(hero);
    (function loop(){
      requestAnimationFrame(loop); if (!visible) return;
      for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++){ pos[i*3+k] += vel[i][k]; if (Math.abs(pos[i*3+k]) > LIM[k]) vel[i][k] *= -1; }
      pGeo.attributes.position.needsUpdate = true;
      const link = [];
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++){ const dx = pos[i*3]-pos[j*3], dy = pos[i*3+1]-pos[j*3+1], dz = pos[i*3+2]-pos[j*3+2]; if (dx*dx+dy*dy+dz*dz < 196) link.push(pos[i*3],pos[i*3+1],pos[i*3+2],pos[j*3],pos[j*3+1],pos[j*3+2]); }
      lGeo.setAttribute('position', new THREE.Float32BufferAttribute(link, 3));
      camera.position.x += (nx*8 - camera.position.x)*.04; camera.position.y += (-ny*5 - camera.position.y)*.04; camera.lookAt(0, 0, 0);
      points.rotation.y += .0015; lines.rotation.y += .0015; renderer.render(scene, camera);
    })();
    addEventListener('resize', () => { ({ w, h } = size()); camera.aspect = w / h; camera.updateProjectionMatrix(); });
  } catch (err){ console.warn('hero canvas', err); }
}

/* ---------- studio anthem (Spotify) ---------- */
// Browsers never allow sound before a visitor interacts, so it starts on the first click / tap / key press.
const vBtn = $('#vibeBtn'), vLabel = $('#vibeLabel'), anthem = $('#anthem');
if (vBtn){
  const m = (SITE.spotify || '').match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(playlist|album|artist|track|show|episode)\/([A-Za-z0-9]+)/);
  let sp = null, ready = false, want = false, started = false, playing = false, userPaused = false;
  const setVibe = on => { playing = on; vBtn.classList.toggle('off', !on); vLabel.textContent = on ? 'vibe: ON' : 'vibe: off'; document.body.classList.toggle('vibing', on); };
  const play = () => { if (!sp || !ready){ want = true; setVibe(true); return; } if (started) sp.resume(); else { sp.play(); started = true; } setVibe(true); };
  const pause = () => { want = false; if (sp && ready) sp.pause(); setVibe(false); };
  if (m && anthem){
    const holder = document.createElement('div'); holder.id = 'spEmbed'; anthem.append(holder);
    window.onSpotifyIframeApiReady = api => api.createController(holder, { uri: `spotify:${m[1]}:${m[2]}`, width: '100%', height: 80 }, ctl => {
      sp = ctl;
      ctl.addListener('ready', () => { ready = true; if (want && !userPaused) play(); });
      ctl.addListener('playback_update', e => { const d = e.data || {}; if (typeof d.isPaused === 'boolean'){ if (!d.isPaused) started = true; setVibe(!d.isPaused); } });
    });
    const s = document.createElement('script'); s.src = 'https://open.spotify.com/embed/iframe-api/v1'; s.async = true; document.body.append(s);
  }
  const first = e => { if (e.target && e.target.closest && e.target.closest('#vibeBtn,#leadForm')) return; drop(); if (!userPaused) play(); };
  const drop = () => { document.removeEventListener('click', first, true); document.removeEventListener('keydown', first, true); };
  document.addEventListener('click', first, true); document.addEventListener('keydown', first, true);
  vBtn.addEventListener('click', () => { drop(); if (playing){ userPaused = true; pause(); } else { userPaused = false; play(); } });
}
}
