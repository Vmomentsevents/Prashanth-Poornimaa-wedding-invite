/* ============================================
   ALAGAR & HARSHA WEDDING - WESTERN GHATS JS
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

// ---- Hero Canvas Animation (Fireflies + Mist) ----
function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height;
  const fireflies = [];
  const mistParticles = [];
  const fireflyCount = 30;
  const mistCount = 8;

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }

  // --- Fireflies ---
  class Firefly {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height * 0.75;
      this.size = Math.random() * 3 + 1;
      this.speedX = (Math.random() - 0.5) * 0.6;
      this.speedY = (Math.random() - 0.5) * 0.4;
      this.opacity = 0;
      this.maxOpacity = Math.random() * 0.7 + 0.3;
      this.glowPhase = Math.random() * Math.PI * 2;
      this.glowSpeed = Math.random() * 0.03 + 0.015;
      this.wanderAngle = Math.random() * Math.PI * 2;
      this.wanderSpeed = Math.random() * 0.02 + 0.005;
    }

    update() {
      // Gentle glow pulsing
      this.glowPhase += this.glowSpeed;
      this.opacity = this.maxOpacity * (0.4 + 0.6 * Math.abs(Math.sin(this.glowPhase)));

      // Wandering movement
      this.wanderAngle += (Math.random() - 0.5) * 0.1;
      this.x += Math.cos(this.wanderAngle) * 0.5 + this.speedX;
      this.y += Math.sin(this.wanderAngle) * 0.3 + this.speedY;

      // Wrap around edges
      if (this.x < -20) this.x = width + 20;
      if (this.x > width + 20) this.x = -20;
      if (this.y < -20) this.y = height * 0.75;
      if (this.y > height * 0.75) this.y = -20;
    }

    draw() {
      // Outer glow
      const gradient = ctx.createRadialGradient(
        this.x, this.y, 0,
        this.x, this.y, this.size * 8
      );
      gradient.addColorStop(0, `rgba(200, 220, 100, ${this.opacity * 0.5})`);
      gradient.addColorStop(0.3, `rgba(180, 210, 80, ${this.opacity * 0.2})`);
      gradient.addColorStop(1, 'rgba(180, 210, 80, 0)');

      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 8, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      // Core bright point
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(230, 250, 150, ${this.opacity})`;
      ctx.fill();

      // Tiny bright center
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 0.4, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 220, ${this.opacity * 1.2})`;
      ctx.fill();
    }
  }

  // --- Mist Clouds ---
  class MistCloud {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width * 1.5 - width * 0.25;
      this.y = height * 0.5 + Math.random() * height * 0.35;
      this.width = Math.random() * 400 + 200;
      this.height = Math.random() * 80 + 40;
      this.speedX = (Math.random() * 0.3 + 0.1) * (Math.random() > 0.5 ? 1 : -1);
      this.opacity = Math.random() * 0.08 + 0.03;
    }

    update() {
      this.x += this.speedX;

      // Wrap
      if (this.speedX > 0 && this.x > width + this.width) {
        this.x = -this.width;
        this.y = height * 0.5 + Math.random() * height * 0.35;
      }
      if (this.speedX < 0 && this.x < -this.width) {
        this.x = width + this.width;
        this.y = height * 0.5 + Math.random() * height * 0.35;
      }
    }

    draw() {
      const gradient = ctx.createRadialGradient(
        this.x + this.width / 2, this.y, 0,
        this.x + this.width / 2, this.y, this.width / 2
      );
      gradient.addColorStop(0, `rgba(255, 255, 255, ${this.opacity})`);
      gradient.addColorStop(0.7, `rgba(230, 240, 230, ${this.opacity * 0.5})`);
      gradient.addColorStop(1, 'rgba(230, 240, 230, 0)');

      ctx.beginPath();
      ctx.ellipse(
        this.x + this.width / 2, this.y,
        this.width / 2, this.height / 2,
        0, 0, Math.PI * 2
      );
      ctx.fillStyle = gradient;
      ctx.fill();
    }
  }

  function init() {
    resize();
    for (let i = 0; i < fireflyCount; i++) {
      const f = new Firefly();
      f.glowPhase = Math.random() * Math.PI * 2;
      fireflies.push(f);
    }
    for (let i = 0; i < mistCount; i++) {
      mistParticles.push(new MistCloud());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Mist first (behind fireflies)
    mistParticles.forEach(m => {
      m.update();
      m.draw();
    });

    // Fireflies
    fireflies.forEach(f => {
      f.update();
      f.draw();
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
  const startDate = '20260222T020000Z';
  const endDate = '20260222T063000Z';
  const location = 'Durai Appa Nadar Mahal, Theni, Tamil Nadu';
  const details = 'Wedding Muhurtham of Alagar & Harsha at Durai Appa Nadar Mahal, Theni.';

  const url = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startDate}/${endDate}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;
  window.open(url, '_blank');
}

// ---- Music Toggle (Safari + Chrome compatible) ----
let musicPlaying = false;
let audioReady = false;

function toggleMusic() {
  const audio = document.getElementById('bg-music');
  const iconOn = document.getElementById('music-icon-on');
  const iconOff = document.getElementById('music-icon-off');
  const btn = document.getElementById('music-toggle');

  // Safari fix: unlock AudioContext on first user gesture
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (AudioContext) {
    const ctx = new AudioContext();
    if (ctx.state === 'suspended') ctx.resume();
  }

  if (musicPlaying) {
    audio.pause();
    iconOn.style.display = 'none';
    iconOff.style.display = 'block';
    btn.classList.remove('playing');
    musicPlaying = false;
  } else {
    // Safari requires load() before first play
    if (!audioReady) {
      audio.load();
      audioReady = true;
    }
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        iconOn.style.display = 'block';
        iconOff.style.display = 'none';
        btn.classList.add('playing');
        musicPlaying = true;
      }).catch((err) => {
        console.log('Audio play failed:', err);
        // Retry after a short delay (Safari sometimes needs this)
        setTimeout(() => {
          audio.play().then(() => {
            iconOn.style.display = 'block';
            iconOff.style.display = 'none';
            btn.classList.add('playing');
            musicPlaying = true;
          }).catch(() => {});
        }, 100);
      });
    }
  }
}

// ---- Smooth Scroll ----
document.querySelector('.scroll-indicator')?.addEventListener('click', () => {
  document.getElementById('countdown').scrollIntoView({ behavior: 'smooth' });
});

// ---- Initialize ----
document.addEventListener('DOMContentLoaded', () => {
  initCountdown();
  initHeroCanvas();
  initScrollReveal();
});
