// ===== HAMBURGER =====
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
});

// ===== SCROLL SPY FOR NAV PILLS =====
const sections = ['logic-gates', 'flip-flops', 'counters', 'registers'];
const pills = document.querySelectorAll('.pill');
window.addEventListener('scroll', () => {
  let current = sections[0];
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 200) current = id;
  });
  pills.forEach(p => {
    p.classList.toggle('active', p.getAttribute('href') === `#${current}`);
  });
});

// ===== SCROLL TO SECTION FROM URL HASH =====
window.addEventListener('load', () => {
  const hash = window.location.hash;
  if (hash) {
    setTimeout(() => {
      const target = document.querySelector(hash);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }
});

// ===== WAVEFORM CANVAS =====
function drawWaveform() {
  const canvas = document.getElementById('waveformCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;

  ctx.fillStyle = 'rgba(0,0,0,0)';
  ctx.clearRect(0, 0, W, H);

  const clkColor = '#848fa5';
  const dColor = '#c14953';
  const qColor = '#e5dcc5';
  const labelColor = 'rgba(229,220,197,0.5)';

  // Labels
  ctx.font = '11px Space Mono, monospace';
  ctx.fillStyle = labelColor;
  ctx.fillText('CLK', 10, 40);
  ctx.fillText('D', 10, 90);
  ctx.fillText('Q', 10, 140);

  // Grid
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 1;
  for (let x = 60; x < W; x += 80) {
    ctx.beginPath(); ctx.moveTo(x, 15); ctx.lineTo(x, H - 15); ctx.stroke();
  }

  // Clock
  const periods = [60, 140, 220, 300, 380, 460, 540, 620, 700, 780];
  ctx.strokeStyle = clkColor; ctx.lineWidth = 2;
  ctx.beginPath();
  let clkStates = [];
  let cx = 60, high = true;
  ctx.moveTo(cx, high ? 20 : 50);
  periods.forEach(px => {
    const py = high ? 20 : 50;
    const ny = high ? 50 : 20;
    ctx.lineTo(px, py);
    ctx.lineTo(px, ny);
    clkStates.push({ x: px, rising: high });
    high = !high;
  });
  ctx.lineTo(W - 10, high ? 50 : 20);
  ctx.stroke();

  // D input (sample pattern)
  const dPattern = [1, 0, 1, 1, 0, 0, 1, 0, 1, 1];
  ctx.strokeStyle = dColor; ctx.lineWidth = 2;
  ctx.beginPath();
  let prevD = 0;
  ctx.moveTo(60, 90);
  dPattern.forEach((bit, i) => {
    const x = 60 + i * 80;
    const nx = x + 80;
    const y = bit ? 70 : 100;
    const py = prevD ? 70 : 100;
    if (y !== py) {
      ctx.lineTo(x, py);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(Math.min(nx, W - 10), y);
    prevD = bit;
  });
  ctx.stroke();

  // Q output (follows D on rising edges)
  ctx.strokeStyle = qColor; ctx.lineWidth = 2;
  ctx.beginPath();
  let qBit = 0;
  let prevQ = 0;
  ctx.moveTo(60, 140);
  clkStates.forEach((clk, i) => {
    if (clk.rising) {
      const dIdx = Math.floor((clk.x - 60) / 80);
      if (dIdx < dPattern.length) qBit = dPattern[dIdx];
    }
    const qy = qBit ? 120 : 150;
    const pqy = prevQ ? 120 : 150;
    if (qy !== pqy) {
      ctx.lineTo(clk.x, pqy);
      ctx.lineTo(clk.x, qy);
    }
    ctx.lineTo(Math.min(clk.x + 80, W - 10), qy);
    prevQ = qBit;
  });
  ctx.stroke();

  // Legend
  ctx.font = '10px Space Mono, monospace';
  ctx.fillStyle = clkColor; ctx.fillText('CLK', W - 80, 25);
  ctx.fillStyle = dColor; ctx.fillText('D', W - 80, 75);
  ctx.fillStyle = qColor; ctx.fillText('Q', W - 80, 130);
}
drawWaveform();

// ===== ANIMATED RIPPLE COUNTER =====
let rippleStep = 0;
const bitBoxes = document.querySelectorAll('.bit-box');
setInterval(() => {
  bitBoxes.forEach((b, i) => b.classList.toggle('active', i === rippleStep % bitBoxes.length));
  rippleStep++;
}, 700);

// ===== UP/DOWN COUNTER =====
let udVal = 0;
function changeCount(dir) {
  udVal = (udVal + dir + 16) % 16;
  const display = document.getElementById('udCounter');
  if (display) {
    display.textContent = udVal.toString(2).padStart(4, '0');
    display.style.transform = 'scale(1.1)';
    setTimeout(() => display.style.transform = 'scale(1)', 150);
  }
}

// ===== SISO SHIFT REGISTER =====
let sisoData = [1, 0, 1, 1];
let sisoInput = 0;
function shiftSISO() {
  sisoInput = sisoInput === 0 ? 1 : 0;
  sisoData = [sisoInput, ...sisoData.slice(0, 3)];
  ['s0','s1','s2','s3'].forEach((id, i) => {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = sisoData[i];
      el.style.background = sisoData[i] ? 'rgba(193,73,83,0.5)' : 'rgba(132,143,165,0.3)';
    }
  });
}

// ===== REVEAL ON SCROLL =====
const reveals = document.querySelectorAll('.gate-card, .ff-card, .counter-card, .reg-card');
reveals.forEach(el => el.classList.add('reveal'));
const observer = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) setTimeout(() => e.target.classList.add('visible'), i * 70);
  });
}, { threshold: 0.1 });
reveals.forEach(el => observer.observe(el));