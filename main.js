/* ============================================
   MAIN.JS - Shared JS for all pages
   ============================================ */

// -------- CYBER CANVAS ANIMATION --------
function initCyberCanvas() {
  const canvas = document.getElementById('cyberCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, nodes = [], animFrame;

  function resize() {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  }

  function createNodes() {
    nodes = [];
    const count = Math.floor((w * h) / 15000);
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2 + 1,
        color: ['#0ea5e9','#a855f7','#22d3ee','#6366f1'][Math.floor(Math.random()*4)]
      });
    }
  }

  function drawGrid() {
    ctx.strokeStyle = 'rgba(14,165,233,0.04)';
    ctx.lineWidth = 1;
    const step = 60;
    for (let x = 0; x < w; x += step) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,h); ctx.stroke(); }
    for (let y = 0; y < h; y += step) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(w,y); ctx.stroke(); }
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);
    drawGrid();
    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = n.color;
      ctx.shadowBlur = 10; ctx.shadowColor = n.color;
      ctx.fill();
      ctx.shadowBlur = 0;
    });
    nodes.forEach((a, i) => {
      nodes.slice(i+1).forEach(b => {
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(14,165,233,${0.15 * (1 - dist/120)})`;
          ctx.lineWidth = 0.5; ctx.stroke();
        }
      });
    });
    animFrame = requestAnimationFrame(animate);
  }

  resize(); createNodes(); animate();
  window.addEventListener('resize', () => { resize(); createNodes(); });
}

// -------- SCROLL REVEAL --------
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
      }
    });
  }, { threshold: 0.1 });
  items.forEach(i => obs.observe(i));
}

// -------- COUNTER ANIMATION --------
function animateCounter(el, target, suffix='', prefix='') {
  let current = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = prefix + Math.floor(current).toLocaleString() + suffix;
    if (current >= target) clearInterval(timer);
  }, 25);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting && !e.target.dataset.counted) {
        e.target.dataset.counted = true;
        const target = parseInt(e.target.dataset.count);
        const suffix = e.target.dataset.suffix || '';
        const prefix = e.target.dataset.prefix || '';
        animateCounter(e.target, target, suffix, prefix);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
}

// -------- LOADING BARS --------
function initLoadingBars() {
  const bars = document.querySelectorAll('.loading-bar-fill[data-width]');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        setTimeout(() => { e.target.style.width = e.target.dataset.width; }, 300);
      }
    });
  }, { threshold: 0.5 });
  bars.forEach(b => obs.observe(b));
}

// -------- EXPANDABLE CARDS --------
function initExpandable() {
  document.querySelectorAll('.expandable-header').forEach(header => {
    header.addEventListener('click', () => {
      const content = header.nextElementSibling;
      const icon = header.querySelector('.expand-icon');
      if (content) content.classList.toggle('open');
      if (icon) icon.style.transform = content?.classList.contains('open') ? 'rotate(180deg)' : '';
    });
  });
}

// -------- SIDE PANEL --------
function initSidePanel() {
  const panel = document.getElementById('sidePanel');
  const overlay = document.getElementById('sidePanelOverlay');
  const closeBtn = document.getElementById('closeSidePanel');
  if (!panel) return;
  if (overlay) overlay.addEventListener('click', closeSidePanel);
  if (closeBtn) closeBtn.addEventListener('click', closeSidePanel);
  function closeSidePanel() {
    panel.classList.remove('open');
    overlay.classList.remove('open');
  }
  window.openSidePanel = function(data) {
    panel.classList.add('open');
    overlay.classList.add('open');
    populateSidePanel(data);
  };
}

function populateSidePanel(data) {
  const el = id => document.getElementById(id);
  const setHTML = (id, html) => { const e = el(id); if (e) e.innerHTML = html; };
  const setTxt = (id, txt) => { const e = el(id); if (e) e.textContent = txt; };

  setTxt('sp-title', data.title);
  setTxt('sp-desc', data.description);

  if (data.critical) {
    const badge = el('sp-critical');
    if (badge) badge.classList.remove('hidden');
  } else {
    const badge = el('sp-critical');
    if (badge) badge.classList.add('hidden');
  }

  ['threats','controls','tools','devResp','secResp','userResp'].forEach(key => {
    const list = el('sp-' + key.toLowerCase());
    if (list && data[key]) {
      list.innerHTML = data[key].map(item => `<li class="flex items-start gap-2 text-gray-300 text-sm"><span class="text-cyan-400 mt-1">▸</span>${item}</li>`).join('');
    }
  });
}

// -------- MOBILE MENU --------
function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (btn && menu) btn.addEventListener('click', () => menu.classList.toggle('hidden'));
}

// -------- NAVBAR SCROLL --------
function initNavbarScroll() {
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (nav) {
      if (window.scrollY > 50) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    }
  });
}

// -------- SIMPLE BAR CHART --------
function drawBarChart(canvasId, labels, data, colors) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width = canvas.offsetWidth || 600;
  const h = canvas.height = canvas.offsetHeight || 200;
  const max = Math.max(...data) * 1.15;
  const barW = (w - 80) / data.length - 8;
  ctx.clearRect(0, 0, w, h);
  
  // Grid lines
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = 20 + ((h - 60) * i / 4);
    ctx.beginPath(); ctx.moveTo(40, y); ctx.lineTo(w - 20, y); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.font = '11px Inter';
    ctx.fillText(Math.round(max * (1 - i/4)).toLocaleString(), 4, y + 4);
  }

  data.forEach((val, i) => {
    const x = 48 + i * (barW + 8);
    const barH = ((h - 60) * val / max);
    const y = h - 36 - barH;
    const grad = ctx.createLinearGradient(0, y, 0, h - 36);
    grad.addColorStop(0, colors[i % colors.length]);
    grad.addColorStop(1, colors[i % colors.length] + '40');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(x, y, barW, barH, [4, 4, 0, 0]);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.font = '11px Inter';
    ctx.textAlign = 'center';
    ctx.fillText(labels[i], x + barW/2, h - 12);
  });
}

// -------- LINE CHART --------
function drawLineChart(canvasId, labels, datasets) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width = canvas.offsetWidth || 600;
  const h = canvas.height = canvas.offsetHeight || 200;
  const allVals = datasets.flatMap(d => d.data);
  const max = Math.max(...allVals) * 1.15;
  ctx.clearRect(0, 0, w, h);

  // Grid
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  for (let i = 0; i <= 4; i++) {
    const y = 20 + ((h - 60) * i / 4);
    ctx.beginPath(); ctx.moveTo(40, y); ctx.lineTo(w - 20, y); ctx.stroke();
  }

  datasets.forEach(ds => {
    const points = ds.data.map((v, i) => ({
      x: 48 + i * ((w - 68) / (ds.data.length - 1)),
      y: 20 + (h - 60) * (1 - v / max)
    }));
    const grad = ctx.createLinearGradient(0, 20, 0, h - 36);
    grad.addColorStop(0, ds.color + '40');
    grad.addColorStop(1, 'transparent');
    ctx.beginPath();
    ctx.moveTo(points[0].x, h - 36);
    points.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.lineTo(points[points.length-1].x, h - 36);
    ctx.fillStyle = grad; ctx.fill();
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    points.slice(1).forEach(p => ctx.lineTo(p.x, p.y));
    ctx.strokeStyle = ds.color; ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round'; ctx.stroke();
    points.forEach(p => {
      ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = ds.color; ctx.fill();
    });
  });

  labels.forEach((l, i) => {
    const x = 48 + i * ((w - 68) / (labels.length - 1));
    ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.font = '11px Inter';
    ctx.textAlign = 'center'; ctx.fillText(l, x, h - 10);
  });
}

// -------- INIT ALL --------
document.addEventListener('DOMContentLoaded', () => {
  initCyberCanvas();
  initScrollReveal();
  initCounters();
  initLoadingBars();
  initExpandable();
  initSidePanel();
  initMobileMenu();
  initNavbarScroll();
  lucide.createIcons();
});
