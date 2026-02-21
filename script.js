/* ============================================
   ALAGAR & HARSHA WEDDING - BEACH THEME JS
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

// ---- Hero Canvas Animation (Ocean Bubbles + Sparkles) ----
function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height;
  const bubbles = [];
  const sparkles = [];
  const bubbleCount = 35;
  const sparkleCount = 25;

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }

  // --- Floating Bubbles ---
  class Bubble {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = height + Math.random() * 100;
      this.size = Math.random() * 8 + 3;
      this.speedY = -(Math.random() * 0.8 + 0.3);
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.opacity = Math.random() * 0.25 + 0.05;
      this.wobble = Math.random() * Math.PI * 2;
      this.wobbleSpeed = Math.random() * 0.02 + 0.01;
    }

    update() {
      this.y += this.speedY;
      this.wobble += this.wobbleSpeed;
      this.x += Math.sin(this.wobble) * 0.5 + this.speedX;

      if (this.y < -20) this.reset();
    }

    draw() {
      // Bubble body
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 255, 255, ${this.opacity * 0.8})`;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // Bubble shine
      ctx.beginPath();
      ctx.arc(this.x - this.size * 0.3, this.y - this.size * 0.3, this.size * 0.25, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity * 1.2})`;
      ctx.fill();

      // Glow
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(91, 188, 214, ${this.opacity * 0.1})`;
      ctx.fill();
    }
  }

  // --- Twinkling Sparkles (like sea light reflections) ---
  class Sparkle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height * 0.7;
      this.size = Math.random() * 2.5 + 0.5;
      this.opacity = 0;
      this.maxOpacity = Math.random() * 0.6 + 0.2;
      this.fadeSpeed = Math.random() * 0.015 + 0.005;
      this.growing = true;
      this.life = 0;
      this.maxLife = Math.random() * 200 + 100;
    }

    update() {
      this.life++;

      if (this.growing) {
        this.opacity += this.fadeSpeed;
        if (this.opacity >= this.maxOpacity) this.growing = false;
      } else {
        this.opacity -= this.fadeSpeed;
        if (this.opacity <= 0) this.reset();
      }

      if (this.life > this.maxLife) {
        this.growing = false;
      }
    }

    draw() {
      // Star-like sparkle
      ctx.save();
      ctx.translate(this.x, this.y);

      // Center glow
      ctx.beginPath();
      ctx.arc(0, 0, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
      ctx.fill();

      // Cross sparkle
      ctx.strokeStyle = `rgba(255, 255, 255, ${this.opacity * 0.5})`;
      ctx.lineWidth = 0.5;
      const len = this.size * 3;
      ctx.beginPath();
      ctx.moveTo(-len, 0); ctx.lineTo(len, 0);
      ctx.moveTo(0, -len); ctx.lineTo(0, len);
      ctx.stroke();

      ctx.restore();
    }
  }

  function init() {
    resize();
    for (let i = 0; i < bubbleCount; i++) {
      const b = new Bubble();
      b.y = Math.random() * height; // spread initial positions
      bubbles.push(b);
    }
    for (let i = 0; i < sparkleCount; i++) {
      const s = new Sparkle();
      s.life = Math.random() * 100; // stagger start
      sparkles.push(s);
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    sparkles.forEach(s => {
      s.update();
      s.draw();
    });

    bubbles.forEach(b => {
      b.update();
      b.draw();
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
  const endDate = '20260222T063000Z';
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

  if (!audio.src || audio.src === '' || audio.src === window.location.href) {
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
