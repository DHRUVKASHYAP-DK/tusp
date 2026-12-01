/* =====================================================================
   ThriveUp Studios · shared site script (used by index.html + booking.html)

   ✎ EDIT THESE TWO LINKS — everything else updates automatically
   ===================================================================== */
window.SITE = {
  // Your Spotify playlist / album / artist link.
  // e.g. 'https://open.spotify.com/playlist/37i9dQZF1DX0XUsuxWHRQd'
  spotify: 'https://open.spotify.com/track/4OigMohZdysiJr7oiwu1IL', // 100 Million · DIVINE & Karan Aujla

  // Your Google Calendar appointment-schedule booking link (creates a Google Meet link for every booking).
  // Google Calendar → Create → Appointment schedule → Save → Share → copy the booking page link.
  // e.g. 'https://calendar.app.google/AbCdEf123'
  booking: ''
};
/* ===================================================================== */

{
const root = document.documentElement;

/* ---------- tape ticker ---------- */
const tape = ['performance × websites × retention','ads that pay rent','websites that sell while you sleep','customers who come back','roas > vibes. (we bring both.)','made in surat · scaling worldwide','grow up. thrive up.'];
const tapeTrack = document.getElementById('tapeTrack');
if (tapeTrack) tapeTrack.innerHTML = [...tape, ...tape].map(t => `<span>${t}</span>`).join('');

/* ---------- light / dark mode ---------- */
const modeBtn = document.getElementById('modeBtn');
const themeMeta = document.querySelector('meta[name="theme-color"]');
function paintMode(){
  const light = root.dataset.mode === 'light';
  if (modeBtn){
    modeBtn.querySelector('.ic').textContent = light ? '☀' : '☾';
    modeBtn.querySelector('.tx').textContent = light ? 'light' : 'dark';
    modeBtn.setAttribute('aria-label', 'Switch to ' + (light ? 'dark' : 'light') + ' mode');
  }
  if (themeMeta) themeMeta.setAttribute('content', light ? '#f5f0e6' : '#0a0a0f');
  window.dispatchEvent(new Event('modechange'));
}
if (modeBtn) modeBtn.addEventListener('click', () => {
  const light = root.dataset.mode !== 'light';
  if (light) root.dataset.mode = 'light'; else delete root.dataset.mode;
  try { localStorage.setItem('tu-mode', light ? 'light' : 'dark'); } catch (e) {}
  paintMode();
});
paintMode();

/* ---------- loader ---------- */
const loader = document.getElementById('loader');
if (loader){
  const hide = () => setTimeout(() => loader.classList.add('gone'), 900);
  if (document.readyState === 'complete') hide(); else window.addEventListener('load', hide);
  setTimeout(() => loader.classList.add('gone'), 4000);
}

/* ---------- cursor ---------- */
const cur = document.getElementById('cursor'), trail = document.getElementById('trail');
if (cur && trail){
  let mx = 0, my = 0, tx = 0, ty = 0;
  window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cur.style.left = mx + 'px'; cur.style.top = my + 'px'; });
  (function tick(){ tx += (mx - tx) * .18; ty += (my - ty) * .18; trail.style.left = tx + 'px'; trail.style.top = ty + 'px'; requestAnimationFrame(tick); })();
  document.querySelectorAll('a,button,summary,.role,.brand-card,.tile,.frame-cell,.portrait,.win,.cat-svg,.kv,.chip,h1,h2,h3,h4,h5,p,.band-track,.eyebrow,.scribble,.callsign,.greet,.hero-bottom .cell,.pill,.agenda li').forEach(el => {
    el.addEventListener('mouseenter', () => cur.classList.add('hot'));
    el.addEventListener('mouseleave', () => cur.classList.remove('hot'));
  });
}

/* ---------- reveal on scroll ---------- */
const revealObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ---------- back to top ---------- */
const toTop = document.getElementById('toTop');
if (toTop){
  window.addEventListener('scroll', () => toTop.classList.toggle('show', scrollY > 600), { passive: true });
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------- hero particle network (three.js) ---------- */
const net = document.getElementById('net');
if (net && typeof THREE !== 'undefined'){
  try{
    const hero = net.parentElement;
    const renderer = new THREE.WebGLRenderer({ canvas: net, alpha: true, antialias: true });
    const size = () => { const w = hero.clientWidth, h = hero.clientHeight; renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(w, h, false); return { w, h }; };
    let { w, h } = size();
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(60, w / h, .1, 1000); camera.position.z = 60;
    const N = 110, pos = new Float32Array(N * 3), vel = [];
    for (let i = 0; i < N; i++){ pos[i*3] = (Math.random()-.5)*120; pos[i*3+1] = (Math.random()-.5)*70; pos[i*3+2] = (Math.random()-.5)*60; vel.push([(Math.random()-.5)*.04, (Math.random()-.5)*.04, (Math.random()-.5)*.04]); }
    const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({ color: 0xd4ff4d, size: .9, transparent: true, opacity: .85 });
    const points = new THREE.Points(pGeo, pMat); scene.add(points);
    const lGeo = new THREE.BufferGeometry();
    const lMat = new THREE.LineBasicMaterial({ color: 0xb285ff, transparent: true, opacity: .35 });
    const lines = new THREE.LineSegments(lGeo, lMat); scene.add(lines);
    const recolor = () => { const light = root.dataset.mode === 'light'; pMat.color.setHex(light ? 0x4a6800 : 0xd4ff4d); lMat.color.setHex(light ? 0x7448d4 : 0xb285ff); lMat.opacity = light ? .28 : .35; };
    recolor(); window.addEventListener('modechange', recolor);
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
}
