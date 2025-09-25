// main.js
async function loadResources(){
  const res = await fetch('resources.json');
  const data = await res.json();
  return data;
}

function renderItem(item){
  return `
    <div class="card">
      <img src="${item.thumbnail}" alt="${item.name}" class="thumb"/>
      <div class="card-body">
        <h3>${item.name} <small>${item.version}</small></h3>
        <p>${item.description}</p>
        <p class="meta">نویسنده: ${item.author} • حجم: ${item.filesize || 'نامشخص'}</p>
        <div class="tags">${item.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
        <div class="actions">
          <a class="btn" href="${item.download_url}" target="_blank" rel="noopener">دانلود</a>
          <a class="btn ghost" href="docs.html#${item.id}">دستور نصب</a>
        </div>
      </div>
    </div>
  `;
}

function populateTagFilter(items){
  const set = new Set();
  items.forEach(i => (i.tags || []).forEach(t => set.add(t)));
  const sel = document.getElementById('tagFilter');
  set.forEach(t => {
    const opt = document.createElement('option');
    opt.value = t; opt.textContent = t;
    sel.appendChild(opt);
  });
}

function filterAndRender(items){
  const q = document.getElementById('search').value.trim().toLowerCase();
  const tag = document.getElementById('tagFilter').value;
  const list = document.getElementById('list');
  const filtered = items.filter(i => {
    const text = (i.name + ' ' + (i.description||'') + ' ' + (i.tags||[]).join(' ')).toLowerCase();
    return (!q || text.includes(q)) && (!tag || (i.tags||[]).includes(tag));
  });
  if(!filtered.length) list.innerHTML = '<p>موردی یافت نشد.</p>';
  else list.innerHTML = filtered.map(renderItem).join('');
}

(async ()=>{
  const items = await loadResources();
  populateTagFilter(items);
  filterAndRender(items);
  document.getElementById('search').addEventListener('input', ()=> filterAndRender(items));
  document.getElementById('tagFilter').addEventListener('change', ()=> filterAndRender(items));
})();
// ---- Particles Background (lightweight custom dots) ----
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.createElement('canvas');
  canvas.id = "particles-bg";
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  let w, h;
  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const particles = Array.from({length:80}).map(()=>({
    x: Math.random()*w,
    y: Math.random()*h,
    r: Math.random()*2+1,
    dx: (Math.random()-0.5)*0.3,
    dy: (Math.random()-0.5)*0.3
  }));

  function animate(){
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle = 'rgba(127,90,240,0.5)';
    particles.forEach(p=>{
      p.x += p.dx; p.y += p.dy;
      if(p.x<0||p.x>w) p.dx*=-1;
      if(p.y<0||p.y>h) p.dy*=-1;
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();
});

// ---- Music Player ----
const audio = new Audio('assets/music/background.mp3');
audio.loop = true;
audio.volume = 0.5;

const toggleBtn = document.getElementById('music-toggle');
const panel = document.getElementById('music-panel');

if(toggleBtn){
  toggleBtn.addEventListener('click', ()=>{
    panel.style.display = panel.style.display === 'block' ? 'none' : 'block';
  });
}

const playPause = document.getElementById('play-pause');
const volume = document.getElementById('volume');
const audio = new Audio('assets/music/background.mp3');
audio.loop = true;
audio.volume = 0.5;

if(playPause){
  playPause.addEventListener('click', ()=>{
    if(audio.paused){
      audio.play();
      playPause.innerHTML = '<i class="fa-solid fa-pause"></i>';
    } else {
      audio.pause();
      playPause.innerHTML = '<i class="fa-solid fa-play"></i>';
    }
  });
}

if(volume){
  volume.addEventListener('input', e=>{
    audio.volume = e.target.value;
  });
}
document.querySelectorAll('.image-container img').forEach(img => {
  let isDragging = false;
  let startX, startY, scrollLeft, scrollTop;
  const container = img.parentElement;

  img.addEventListener('mousedown', e => {
    isDragging = true;
    startX = e.pageX - container.offsetLeft;
    startY = e.pageY - container.offsetTop;
    scrollLeft = container.scrollLeft;
    scrollTop = container.scrollTop;
    img.style.cursor = 'grabbing';
    e.preventDefault();
  });

  img.addEventListener('mouseup', () => {
    isDragging = false;
    img.style.cursor = 'grab';
  });

  img.addEventListener('mouseleave', () => {
    isDragging = false;
    img.style.cursor = 'grab';
  });

  img.addEventListener('mousemove', e => {
    if(!isDragging) return;
    const x = e.pageX - container.offsetLeft;
    const y = e.pageY - container.offsetTop;
    const walkX = (x - startX);
    const walkY = (y - startY);
    container.scrollLeft = scrollLeft - walkX;
    container.scrollTop = scrollTop - walkY;
  });
});
