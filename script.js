
const intro = document.getElementById('intro');
const envelopeScene = document.getElementById('envelopeScene');
const content = document.getElementById('content');
const music = document.getElementById('music');
const musicToggle = document.getElementById('musicToggle');

document.getElementById('openInvite').addEventListener('click', async () => {
  intro.classList.add('hidden');
  envelopeScene.classList.remove('hidden');
  try { await music.play(); musicToggle.textContent = '♫'; } catch(e) {}
});

document.getElementById('seal').addEventListener('click', () => {
  const env = document.getElementById('envelope');
  env.classList.add('open');
  setTimeout(() => {
    envelopeScene.classList.add('hidden');
    content.classList.remove('hidden');
    window.scrollTo({top:0,behavior:'smooth'});
  }, 2100);
});

musicToggle.addEventListener('click', async () => {
  if (music.paused) { try { await music.play(); musicToggle.textContent='♫'; } catch(e) {} }
  else { music.pause(); musicToggle.textContent='♪'; }
});

const eventDate = new Date('2026-08-08T19:00:00+03:00').getTime();
function tick(){
  const diff = Math.max(0, eventDate - Date.now());
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000)/3600000);
  const m = Math.floor((diff % 3600000)/60000);
  const s = Math.floor((diff % 60000)/1000);
  document.getElementById('days').textContent = String(d).padStart(2,'0');
  document.getElementById('hours').textContent = String(h).padStart(2,'0');
  document.getElementById('minutes').textContent = String(m).padStart(2,'0');
  document.getElementById('seconds').textContent = String(s).padStart(2,'0');
}
tick(); setInterval(tick,1000);

document.getElementById('mediaInput').addEventListener('change', (e) => {
  const grid = document.getElementById('previewGrid');
  grid.innerHTML = '';
  [...e.target.files].slice(0,12).forEach(file => {
    const url = URL.createObjectURL(file);
    const el = file.type.startsWith('video/') ? document.createElement('video') : document.createElement('img');
    el.src = url;
    if (el.tagName === 'VIDEO') el.controls = true;
    grid.appendChild(el);
  });
});
