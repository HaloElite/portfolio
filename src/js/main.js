// 1. aria-current on nav links as sections scroll into view
const navLinks = document.querySelectorAll('.nav__link');
const sections = document.querySelectorAll('main > section[id]');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute('href') === `#${entry.target.id}`;
        if (isCurrent) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach((s) => observer.observe(s));

// 2. Contact form — show success state
const form = document.getElementById('contact-form');
const success = document.querySelector('.contact__success');

if (form && success) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.hidden = true;
    success.hidden = false;
    success.focus();
  });
}

// 3. Mobile menu — close panel when a link is clicked
document.querySelectorAll('.nav__mobile-link, .nav__mobile-cta').forEach((link) => {
  link.addEventListener('click', () => {
    const menu = document.querySelector('.nav__mobile');
    if (menu) menu.removeAttribute('open');
  });
});

// 4. Scroll-driven animation fallback for Safari < 18
if (!CSS.supports('animation-timeline', 'scroll()')) {
  const nav = document.querySelector('.nav');
  const updateNav = () =>
    nav.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();
}
