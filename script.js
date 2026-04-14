/* ========== NAVBAR SCROLL ========== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

/* ========== MOBILE MENU ========== */
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ========== SCROLL ANIMATION ========== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

/* ========== HORIZONTAL SLIDER ========== */
function scrollSlider(id, amount) {
  document.getElementById(id).scrollBy({ left: amount, behavior: 'smooth' });
}

/* ========== SERVICES AUTO-SCROLL ========== */
(function() {
  const slider = document.getElementById('services-slider');
  if (!slider) return;
  let autoPlay = true;
  const interval = setInterval(() => {
    if (!autoPlay) return;
    if (slider.scrollLeft >= slider.scrollWidth - slider.clientWidth - 10) {
      slider.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      slider.scrollBy({ left: 380, behavior: 'smooth' });
    }
  }, 3500);
  slider.addEventListener('mouseenter', () => autoPlay = false);
  slider.addEventListener('mouseleave', () => autoPlay = true);
})();

/* ========== CONTACT FORM ========== */
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('.btn-submit');
  btn.disabled = true;
  btn.textContent = 'Sending...';
  setTimeout(() => {
    btn.disabled = false;
    btn.textContent = 'Get a Quote';
    contactForm.reset();
    showToast('Quote Request Sent!', "We'll get back to you within 24 hours.");
  }, 1000);
});

/* ========== TOAST ========== */
function showToast(title, message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = '<h4>' + title + '</h4><p>' + message + '</p>';
  requestAnimationFrame(() => {
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  });
}
