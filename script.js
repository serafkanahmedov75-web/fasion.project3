// ===== ПЕРЕХОД МЕЖДУ СТРАНИЦАМИ =====
const transitionEl = document.querySelector('.page-transition');

// При загрузке страницы — эффект «выезда» занавеса
window.addEventListener('load', () => {
  if (transitionEl) {
    transitionEl.classList.add('active');
    setTimeout(() => transitionEl.classList.remove('active'), 700);
  }
});

// При клике на ссылку — эффект «закрытия занавеса» перед переходом
document.querySelectorAll('nav a, .hero-btn, .nav-card').forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if (href && href.endsWith('.html') && transitionEl) {
      e.preventDefault();
      transitionEl.classList.add('active');
      setTimeout(() => { window.location.href = href; }, 650);
    }
  });
});

// ===== ПОЯВЛЕНИЕ БЛОКОВ ПРИ ПРОКРУТКЕ =====
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

reveals.forEach(el => observer.observe(el));

// ===== КНОПКА «НАВЕРХ» =====
const toTop = document.getElementById('toTop');
if (toTop) {
  window.addEventListener('scroll', () => {
    toTop.classList.toggle('show', window.scrollY > 400);
  });
  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== СЧЁТЧИКИ ЦИФР =====
const counters = document.querySelectorAll('.stat-num');
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = +el.dataset.target;
      let current = 0;
      const step = Math.max(1, Math.floor(target / 60));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = current;
      }, 25);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

counters.forEach(el => counterObserver.observe(el));

// ===== ПАРАЛЛАКС ДЛЯ ШАПКИ =====
const hero = document.querySelector('.hero');
if (hero) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      hero.style.backgroundPositionY = `${y * 0.4}px`;
      const content = hero.querySelector('.hero-content');
      if (content) content.style.transform = `translateY(${y * 0.2}px)`;
    }
  });
}