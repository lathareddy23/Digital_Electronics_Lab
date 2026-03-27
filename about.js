// ===== HAMBURGER MENU =====
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
});

// ===== STAR RATING =====
let selectedRating = 0;
const stars = document.querySelectorAll('.star');

stars.forEach(star => {
  // Hover effect
  star.addEventListener('mouseenter', () => {
    const val = parseInt(star.dataset.val);
    stars.forEach(s => {
      s.classList.toggle('active', parseInt(s.dataset.val) <= val);
    });
  });

  // Mouse leave — revert to selected
  star.addEventListener('mouseleave', () => {
    stars.forEach(s => {
      s.classList.toggle('active', parseInt(s.dataset.val) <= selectedRating);
    });
  });

  // Click to select
  star.addEventListener('click', () => {
    selectedRating = parseInt(star.dataset.val);
    document.getElementById('frating').value = selectedRating;
    stars.forEach(s => {
      s.classList.toggle('active', parseInt(s.dataset.val) <= selectedRating);
    });
  });
});

// ===== CONTACT FORM SUBMISSION =====
function handleSubmit(e) {
  e.preventDefault();

  const name    = document.getElementById('fname').value.trim();
  const email   = document.getElementById('femail').value.trim();
  const subject = document.getElementById('fsubject').value;
  const message = document.getElementById('fmessage').value.trim();
  const rating  = document.getElementById('frating').value;

  // Basic validation
  if (!name || !email || !message) {
    showFormError('Please fill in all required fields.');
    return;
  }
  if (!isValidEmail(email)) {
    showFormError('Please enter a valid email address.');
    return;
  }

  // Simulate submission (replace with real API call if needed)
  const submitBtn = document.querySelector('.submit-btn');
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;

  setTimeout(() => {
    // Reset form
    document.getElementById('contactForm').reset();
    selectedRating = 0;
    stars.forEach(s => s.classList.remove('active'));
    document.getElementById('frating').value = 0;

    // Show success
    const success = document.getElementById('formSuccess');
    success.style.display = 'block';
    success.style.animation = 'fadeUp 0.4s ease forwards';

    submitBtn.textContent = 'Send Message →';
    submitBtn.disabled = false;

    // Hide success after 6 seconds
    setTimeout(() => {
      success.style.display = 'none';
    }, 6000);

    console.log('Form submitted:', { name, email, subject, message, rating });
  }, 1200);
}

function showFormError(msg) {
  // Remove any existing error
  const existing = document.querySelector('.form-error');
  if (existing) existing.remove();

  const err = document.createElement('div');
  err.className = 'form-error';
  err.style.cssText = `
    background: rgba(193,73,83,0.12);
    border: 1px solid var(--red);
    border-radius: 8px;
    padding: 10px 14px;
    font-size: 0.85rem;
    color: #c14953;
    margin-bottom: 4px;
  `;
  err.textContent = '⚠ ' + msg;
  document.querySelector('.submit-btn').before(err);
  setTimeout(() => err.remove(), 4000);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll(
  '.mv-card, .feature-card, .team-card, .contact-item, .stat-item, .timeline-item'
);
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => observer.observe(el));

// ===== STATS COUNTER ANIMATION =====
function animateCounter(el, target, isInfinity = false) {
  if (isInfinity) { el.textContent = '∞'; return; }
  let current = 0;
  const increment = Math.ceil(target / 30);
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      el.textContent = target + (el.dataset.suffix || '');
      clearInterval(timer);
    } else {
      el.textContent = current + (el.dataset.suffix || '');
    }
  }, 40);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.stat-item .stat-num').forEach(el => {
        const text = el.textContent.trim();
        if (text === '∞') return;
        const num = parseInt(text);
        const suffix = text.replace(/[0-9]/g, '');
        el.dataset.suffix = suffix;
        animateCounter(el, num);
      });
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

const statsSection = document.querySelector('.stats-section');
if (statsSection) statsObserver.observe(statsSection);

// ===== INJECT FADE-UP KEYFRAMES =====
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);