/* ============================================
   ALAGAR & HARSHA WEDDING - JAVASCRIPT
   ============================================ */

// ---- Countdown Timer ----
function initCountdown() {
  const weddingDate = new Date('2026-02-22T07:30:00+05:30').getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const diff = weddingDate - now;

    if (diff <= 0) {
      document.getElementById('days').textContent = '00';
      document.getElementById('hours').textContent = '00';
      document.getElementById('minutes').textContent = '00';
      document.getElementById('seconds').textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// ---- Hero Canvas Animation (Floating Gold Particles) ----
function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height;
  const particles = [];
  const particleCount = 60;

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 3 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.3 - 0.2;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.fadeSpeed = Math.random() * 0.005 + 0.002;
      this.growing = Math.random() > 0.5;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.growing) {
        this.opacity += this.fadeSpeed;
        if (this.opacity >= 0.6) this.growing = false;
      } else {
        this.opacity -= this.fadeSpeed;
        if (this.opacity <= 0.05) this.reset();
      }

      if (this.x < -10 || this.x > width + 10 || this.y < -10 || this.y > height + 10) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 215, 0, ${this.opacity})`;
      ctx.fill();

      // Glow
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(184, 134, 11, ${this.opacity * 0.15})`;
      ctx.fill();
    }
  }

  function init() {
    resize();
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resize);
  init();
  animate();
}

// ---- Scroll Reveal ----
function initScrollReveal() {
  const elements = document.querySelectorAll('.scroll-reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

// ---- RSVP Modal ----
function openRSVP() {
  document.getElementById('rsvp-modal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeRSVP() {
  document.getElementById('rsvp-modal').classList.remove('active');
  document.body.style.overflow = '';
}

function submitRSVP(e) {
  e.preventDefault();
  const form = document.getElementById('rsvp-form');
  const success = document.getElementById('rsvp-success');
  form.style.display = 'none';
  success.style.display = 'block';

  // Reset after 3 seconds
  setTimeout(() => {
    form.reset();
    form.style.display = 'block';
    success.style.display = 'none';
    closeRSVP();
  }, 3000);
}

// Close modal on overlay click
document.getElementById('rsvp-modal').addEventListener('click', function(e) {
  if (e.target === this) closeRSVP();
});

// ---- Add to Calendar ----
function addToCalendar(e) {
  e.preventDefault();
  const title = 'Alagar & Harsha Wedding Muhurtham';
  const startDate = '20260222T020000Z'; // 7:30 AM IST = 2:00 AM UTC
  const endDate = '20260222T063000Z';   // 12:00 PM IST = 6:30 AM UTC
  const location = 'Durai Appa Nadar Mahal, Theni, Tamil Nadu';
  const details = 'Wedding Muhurtham of Alagar & Harsha at Durai Appa Nadar Mahal, Theni.';

  const url = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startDate}/${endDate}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;
  window.open(url, '_blank');
}

// ---- Music Toggle ----
let musicPlaying = false;

function toggleMusic() {
  const audio = document.getElementById('bg-music');
  const iconOn = document.getElementById('music-icon-on');
  const iconOff = document.getElementById('music-icon-off');
  const btn = document.getElementById('music-toggle');

  if (!audio.src || audio.src === '') {
    // No music file loaded yet
    return;
  }

  if (musicPlaying) {
    audio.pause();
    iconOn.style.display = 'none';
    iconOff.style.display = 'block';
    btn.classList.remove('playing');
  } else {
    audio.play().catch(() => {});
    iconOn.style.display = 'block';
    iconOff.style.display = 'none';
    btn.classList.add('playing');
  }
  musicPlaying = !musicPlaying;
}

// ---- Smooth Scroll for scroll indicator ----
document.querySelector('.scroll-indicator')?.addEventListener('click', () => {
  document.getElementById('countdown').scrollIntoView({ behavior: 'smooth' });
});

// ---- Initialize Everything ----
document.addEventListener('DOMContentLoaded', () => {
  initCountdown();
  initHeroCanvas();
  initScrollReveal();
});
