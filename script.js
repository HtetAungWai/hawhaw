// ============================================================
// THEME TOGGLE (dark by default, remembers choice for the session)
// ============================================================
const themeToggle = document.getElementById('navToggle');
const root = document.documentElement;

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
}

// Respect a saved preference if present, otherwise default to dark.
const savedTheme = sessionStorage.getItem('portfolio-theme');
applyTheme(savedTheme || 'dark');

themeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  const next = current === 'light' ? 'dark' : 'light';
  applyTheme(next);
  sessionStorage.setItem('portfolio-theme', next);
});

// ============================================================
// MOBILE MENU
// ============================================================
const navBurger = document.getElementById('navBurger');
const mobileMenu = document.getElementById('mobileMenu');

function closeMobileMenu() {
  navBurger.classList.remove('is-open');
  mobileMenu.classList.remove('is-open');
  document.body.style.overflow = '';
}

navBurger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('is-open');
  navBurger.classList.toggle('is-open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

document.querySelectorAll('.mobile-menu__link').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

// ============================================================
// SCROLL REVEAL — fade/slide elements in as they enter the viewport
// ============================================================
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

// ============================================================
// NAVBAR — subtle background shift once the page has scrolled
// ============================================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.style.boxShadow = window.scrollY > 10
    ? '0 8px 24px -16px rgba(0,0,0,0.4)'
    : 'none';
}, { passive: true });

// ============================================================
// CONTACT FORM — basic client-side handling
// Swap the fetch call below for your real form endpoint if you
// need custom success/error handling beyond a normal form POST.
// ============================================================
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    // If you've set a real Formspree/EmailJS endpoint in the form's
    // "action" attribute, you can let this submit normally by removing
    // e.preventDefault(). Left here as a friendly fallback message.
    const action = contactForm.getAttribute('action') || '';
    if (action.includes('yourFormID')) {
      e.preventDefault();
      formStatus.textContent = 'Connect this form to Formspree, EmailJS, or your own backend to start receiving messages.';
    } else {
      formStatus.textContent = 'Sending…';
    }
  });
}

// ============================================================
// FOOTER YEAR
// ============================================================
document.getElementById('year').textContent = new Date().getFullYear();
