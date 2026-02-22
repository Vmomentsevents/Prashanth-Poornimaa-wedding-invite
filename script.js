/* ============================================
   ALAGAR & HARSHA WEDDING - SOUTH TAMIL JS
   Gold particles, deepam glow, traditional feel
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

// ---- Hero Canvas Animation (Gold Particles + Deepam Sparkles) ----
function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width, height;
  const particles = [];
  const sparkles = [];
  const particleCount = 40;
  const sparkleCount = 15;

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }

  // --- Floating Gold Particles ---
  class GoldParticle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2.5 + 0.5;
      this.speedY = -(Math.random() * 0.4 + 0.1);
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.6 + 0.2;
      this.glowPhase = Math.random() * Math.PI * 2;
      this.glowSpeed = Math.random() * 0.02 + 0.01;
    }

    update() {
      this.glowPhase += this.glowSpeed;
      this.opacity = (0.3 + 0.4 * Math.abs(Math.sin(this.glowPhase)));
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.y < -10) {
        this.y = height + 10;
        this.x = Math.random() * width;
      }
      if (this.x < -10) this.x = width + 10;
      if (this.x > width + 10) this.x = -10;
    }

    draw() {
      // Gold glow
      const gradient = ctx.createRadialGradient(
        this.x, this.y, 0,
        this.x, this.y, this.size * 6
      );
      gradient.addColorStop(0, `rgba(240, 192, 64, ${this.opacity * 0.4})`);
      gradient.addColorStop(0.5, `rgba(212, 160, 23, ${this.opacity * 0.15})`);
      gradient.addColorStop(1, 'rgba(212, 160, 23, 0)');

      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 6, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      // Core
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 230, 150, ${this.opacity})`;
      ctx.fill();
    }
  }

  // --- Deepam Sparkles (brighter, twinkling) ---
  class Sparkle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height * 0.7;
      this.size = Math.random() * 1.5 + 0.5;
      this.phase = Math.random() * Math.PI * 2;
      this.speed = Math.random() * 0.05 + 0.02;
      this.maxOpacity = Math.random() * 0.8 + 0.2;
    }

    update() {
      this.phase += this.speed;
    }

    draw() {
      const opacity = this.maxOpacity * Math.abs(Math.sin(this.phase));
      if (opacity < 0.1) return;

      // Star shape using lines
      const len = this.size * 3;
      ctx.strokeStyle = `rgba(255, 240, 180, ${opacity})`;
      ctx.lineWidth = 0.5;
      
      ctx.beginPath();
      ctx.moveTo(this.x - len, this.y);
      ctx.lineTo(this.x + len, this.y);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(this.x, this.y - len);
      ctx.lineTo(this.x, this.y + len);
      ctx.stroke();

      // Center dot
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 0.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 250, 220, ${opacity})`;
      ctx.fill();
    }
  }

  function init() {
    resize();
    for (let i = 0; i < particleCount; i++) {
      particles.push(new GoldParticle());
    }
    for (let i = 0; i < sparkleCount; i++) {
      sparkles.push(new Sparkle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    sparkles.forEach(s => {
      s.update();
      s.draw();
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
