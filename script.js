window.setLang = function(lang, btn) {
  document.querySelectorAll('.lang-btn').forEach(function(b) { b.classList.remove('active'); });
  btn.classList.add('active');
  document.querySelectorAll('[data-' + lang + ']').forEach(function(el) {
    el.innerHTML = el.getAttribute('data-' + lang);
  });
  var cta = document.querySelector('.nav-cta');
  if (cta) cta.textContent = lang === 'pt' ? 'Contratar' : 'Hire me';
};

window.handleSubmit = function(e) {
  e.preventDefault();
  var btn = e.target.querySelector('button[type=submit]');
  btn.textContent = 'Sent!';
  btn.style.background = '#10B981';
  setTimeout(function() {
    btn.textContent = 'Send message';
    btn.style.background = '';
  }, 3000);
};

document.addEventListener('DOMContentLoaded', function() {
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.project-card, .service-card, .about-grid, .contact-grid').forEach(function(el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
    observer.observe(el);
  });
});