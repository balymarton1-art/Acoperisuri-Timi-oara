/* script.js — Reparații Acoperișuri Timișoara */

// ==========================================
// HEADER SCROLL BEHAVIOR
// ==========================================
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}, { passive: true });

// ==========================================
// HAMBURGER MENU
// ==========================================
const hamburger = document.getElementById('hamburger');
const mobileOverlay = document.getElementById('mobileOverlay');
const overlayClose = document.getElementById('overlayClose');
const mobileLinks = document.querySelectorAll('.mobile-link');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileOverlay.classList.toggle('open');
  document.body.style.overflow = mobileOverlay.classList.contains('open') ? 'hidden' : '';
});

overlayClose.addEventListener('click', closeMenu);

mobileLinks.forEach(link => {
  link.addEventListener('click', closeMenu);
});

function closeMenu() {
  hamburger.classList.remove('open');
  mobileOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

// ==========================================
// FADE IN ON SCROLL
// ==========================================
const fadeSections = document.querySelectorAll('.fade-in-section');

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      sectionObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

fadeSections.forEach(section => sectionObserver.observe(section));

// ==========================================
// COUNTER ANIMATION
// ==========================================
function animateCounter(el) {
  const target = parseFloat(el.getAttribute('data-target'));
  const decimal = parseInt(el.getAttribute('data-decimal') || '0');
  const duration = 1800;
  const start = performance.now();

  function update(timestamp) {
    const elapsed = timestamp - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = eased * target;
    el.textContent = decimal > 0 ? current.toFixed(decimal) : Math.floor(current);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = decimal > 0 ? target.toFixed(decimal) : target;
  }

  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const counters = entry.target.querySelectorAll('[data-target]');
      counters.forEach(animateCounter);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

// Observe about section and any section with counters
document.querySelectorAll('.about-section, .stats-row').forEach(el => counterObserver.observe(el));

// ==========================================
// CAROUSEL
// ==========================================
const track = document.getElementById('carouselTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentIndex = 0;
let isDragging = false;
let startX = 0;
let scrollLeft = 0;

function getItemWidth() {
  const item = track.querySelector('.carousel-item');
  if (!item) return 360;
  const style = window.getComputedStyle(item);
  return item.offsetWidth + parseInt(style.marginRight || '0') + 20; // gap
}

function getVisibleItems() {
  const wrapper = track.parentElement;
  return Math.floor(wrapper.offsetWidth / getItemWidth());
}

function slideTo(index) {
  const total = track.children.length;
  const visible = getVisibleItems();
  const maxIndex = Math.max(0, total - visible);
  currentIndex = Math.max(0, Math.min(index, maxIndex));
  const offset = currentIndex * getItemWidth();
  track.style.transform = `translateX(-${offset}px)`;
}

prevBtn.addEventListener('click', () => slideTo(currentIndex - 1));
nextBtn.addEventListener('click', () => slideTo(currentIndex + 1));

// Touch/drag support
track.addEventListener('mousedown', (e) => {
  isDragging = true;
  startX = e.clientX;
  track.style.cursor = 'grabbing';
});

track.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
});

window.addEventListener('mouseup', (e) => {
  if (!isDragging) return;
  isDragging = false;
  track.style.cursor = '';
  const diff = e.clientX - startX;
  if (Math.abs(diff) > 50) {
    slideTo(diff < 0 ? currentIndex + 1 : currentIndex - 1);
  }
});

// Touch
let touchStartX = 0;

track.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
}, { passive: true });

track.addEventListener('touchend', (e) => {
  const diff = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(diff) > 50) {
    slideTo(diff < 0 ? currentIndex + 1 : currentIndex - 1);
  }
}, { passive: true });

// ==========================================
// SMOOTH SCROLL NAV
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ==========================================
// FORM SUBMIT HANDLER
// ==========================================
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = e.currentTarget;
  const originalText = btn.innerHTML;

  btn.innerHTML = '✓ Mesaj Trimis!';
  btn.style.background = '#2d6a4f';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.style.background = '';
    btn.disabled = false;
  }, 3000);
}

// ==========================================
// ACTIVE NAV LINK ON SCROLL
// ==========================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY + 100;
  sections.forEach(section => {
    if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${section.id}` ? '#8B2E2E' : '';
      });
    }
  });
}, { passive: true });
