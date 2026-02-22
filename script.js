/* ============================================
   ALAGAR & HARSHA WEDDING - SOUTH TAMIL JS
   ============================================ */

// ---- Countdown Timer ----
function initCountdown() {
  const weddingDate = new Date('2026-02-22T07:30:00+05:30').getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const diff = weddingDate - now;

    if (diff <= 0) {
      // Wedding has started — show celebration message
      const timer = document.getElementById('countdown-timer');
      const celebration = document.getElementById('celebration-message');
      if (timer) timer.style.display = 'none';
      if (celebration) celebration.style.display = 'block';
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
  
  // Gather form data for WhatsApp message
  const name = document.getElementById('guest-name').value;
  const guests = document.getElementById('guest-count').value;
  const message = document.getElementById('guest-message').value;
  
  const whatsappText = `Wedding RSVP\nName: ${name}\nGuests: ${guests}${message ? '\nMessage: ' + message : ''}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(whatsappText)}`;
  
  form.style.display = 'none';
  success.style.display = 'block';

  // Open WhatsApp share after a brief delay
  setTimeout(() => {
    window.open(whatsappUrl, '_blank');
  }, 500);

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
function addToCalendar(e, eventType) {
  e.preventDefault();
  const location = 'Durai Appa Nadar Mahal, Theni, Tamil Nadu';

  let title, startDate, endDate, details;

  if (eventType === 'reception') {
    title = 'Alagar & Harsha Wedding Reception';
    startDate = '20260221T133000Z'; // 7:00 PM IST = 1:30 PM UTC
    endDate = '20260221T163000Z';   // 10:00 PM IST = 4:30 PM UTC
    details = 'Wedding Reception of Alagar & Harsha at Durai Appa Nadar Mahal, Theni.';
  } else {
    title = 'Alagar & Harsha Wedding Muhurtham';
    startDate = '20260222T020000Z'; // 7:30 AM IST = 2:00 AM UTC
    endDate = '20260222T063000Z';   // 12:00 PM IST = 6:30 AM UTC
    details = 'Wedding Muhurtham of Alagar & Harsha at Durai Appa Nadar Mahal, Theni.';
  }

  const url = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startDate}/${endDate}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;
  window.open(url, '_blank');
}

// ---- Music Toggle (Safari + Chrome compatible) ----
let musicPlaying = false;
let audioReady = false;
let audioContext = null; // Reuse single AudioContext

function toggleMusic() {
  const audio = document.getElementById('bg-music');
  const iconOn = document.getElementById('music-icon-on');
  const iconOff = document.getElementById('music-icon-off');
  const btn = document.getElementById('music-toggle');

  // Safari fix: unlock AudioContext on first user gesture (create once)
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioContext = new AudioContextClass();
    }
  }
  if (audioContext && audioContext.state === 'suspended') {
    audioContext.resume();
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
  initScrollReveal();
});
