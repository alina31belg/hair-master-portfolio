/* =========================================================
   script.js
   Вся интерактивность сайта:
   1. Шапка меняет фон при прокрутке
   2. Мобильное меню (бургер)
   3. Плавное появление блоков при прокрутке (reveal)
   4. Аккордеон FAQ
   5. Лайтбокс для галереи портфолио
   6. Плавающая кнопка "Записаться" на мобильных
   7. Автоматический год в подвале
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- 1. Шапка при прокрутке ---------- */
  const header = document.getElementById('header');
  function updateHeader() {
    if (window.scrollY > 12) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });


  /* ---------- 2. Мобильное меню ---------- */
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');

  burger.addEventListener('click', function () {
    burger.classList.toggle('is-open');
    nav.classList.toggle('is-open-mobile');

    // Простое мобильное меню: показываем/скрываем список ссылок как оверлей
    if (nav.classList.contains('is-open-mobile')) {
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.position = 'fixed';
      nav.style.top = '76px';
      nav.style.left = '0';
      nav.style.right = '0';
      nav.style.background = '#FBF6EF';
      nav.style.padding = '24px';
      nav.style.gap = '20px';
      nav.style.borderBottom = '1px solid rgba(59,42,31,.12)';
      nav.style.boxShadow = '0 20px 40px -20px rgba(59,42,31,.25)';
    } else {
      nav.removeAttribute('style');
    }
  });

  // Закрываем мобильное меню при клике на ссылку
  nav.querySelectorAll('.nav__link').forEach(function (link) {
    link.addEventListener('click', function () {
      burger.classList.remove('is-open');
      nav.classList.remove('is-open-mobile');
      nav.removeAttribute('style');
    });
  });


  /* ---------- 3. Появление блоков при прокрутке ---------- */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target); // анимируем один раз
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });


  /* ---------- 4. Аккордеон FAQ ---------- */
  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(function (item) {
    const question = item.querySelector('.faq__question');
    const answer = item.querySelector('.faq__answer');

    question.addEventListener('click', function () {
      const isOpen = item.classList.contains('is-open');

      // Закрываем остальные вопросы (аккордеон в один блок)
      faqItems.forEach(function (other) {
        other.classList.remove('is-open');
        other.querySelector('.faq__answer').style.maxHeight = null;
      });

      // Открываем текущий, если он был закрыт
      if (!isOpen) {
        item.classList.add('is-open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });


  /* ---------- 5. Лайтбокс галереи ---------- */
  const galleryItems = document.querySelectorAll('.gallery__item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  galleryItems.forEach(function (item) {
    item.addEventListener('click', function () {
      const fullSrc = item.getAttribute('data-full');
      lightboxImg.src = fullSrc;
      lightboxImg.alt = item.querySelector('img').alt;
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden'; // блокируем скролл фона
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox(); // клик по тёмному фону закрывает
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });


  /* ---------- 6. Плавающая кнопка записи (мобильные) ---------- */
  const floatingCta = document.getElementById('floatingCta');
  const contactSection = document.getElementById('contact');

  function updateFloatingCta() {
    const showAfter = window.innerHeight * 0.8;
    const hideNear = contactSection.getBoundingClientRect().top;

    if (window.scrollY > showAfter && hideNear > window.innerHeight * 0.2) {
      floatingCta.classList.add('is-visible');
    } else {
      floatingCta.classList.remove('is-visible');
    }
  }
  updateFloatingCta();
  window.addEventListener('scroll', updateFloatingCta, { passive: true });


  /* ---------- 7. Год в подвале ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
