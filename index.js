// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// ===== CONCEPT CARDS - NAVIGATE TO CONCEPTS PAGE =====
document.querySelectorAll('.concept-card').forEach(card => {
  card.addEventListener('click', () => {
    const target = card.getAttribute('data-target');
    window.location.href = target;
  });
});

// ===== LAB SELECTOR - OPEN LAB PAGE =====
document.getElementById('openLabBtn').addEventListener('click', () => {
  const selected = document.querySelector('input[name="lab"]:checked');
  if (selected) {
    window.location.href = `lab.html?tab=${selected.value}`;
  }
});

// ===== BINARY RAIN =====
function initBinaryRain() {
  const container = document.getElementById('binaryRain');
  if (!container) return;
  const cols = 12;
  for (let i = 0; i < cols; i++) {
    const col = document.createElement('div');
    col.style.cssText = `
      display: flex;
      flex-direction: column;
      gap: 4px;
      animation: rainDrop ${(Math.random() * 2 + 1.5).toFixed(1)}s ${(Math.random() * 2).toFixed(1)}s linear infinite;
    `;
    for (let j = 0; j < 18; j++) {
      const bit = document.createElement('div');
      bit.textContent = Math.random() > 0.5 ? '1' : '0';
      bit.style.opacity = (Math.random() * 0.7 + 0.3).toFixed(2);
      bit.style.color = Math.random() > 0.7 ? '#c14953' : '#848fa5';
      bit.style.fontSize = '0.8rem';
      col.appendChild(bit);
    }
    container.appendChild(col);
  }

  // Inject animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes rainDrop {
      0% { transform: translateY(-60px); opacity: 0; }
      10% { opacity: 1; }
      90% { opacity: 1; }
      100% { transform: translateY(280px); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}
initBinaryRain();

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.concept-card, .lab-radio-card, .highlight-item');
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ===== RADIO CARD HIGHLIGHT =====
document.querySelectorAll('.lab-radio-card input').forEach(radio => {
  radio.addEventListener('change', () => {
    document.querySelectorAll('.lab-radio-card').forEach(c => c.classList.remove('selected'));
    radio.closest('.lab-radio-card').classList.add('selected');
  });
});