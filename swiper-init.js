document.addEventListener('DOMContentLoaded', () => {
  new Swiper('.products-swiper', {
    slidesPerView: 1,
    spaceBetween: 22,
    // Змінено селектори для кнопок, щоб вони відповідали вашому HTML
    navigation: { 
      nextEl: '.swiper-next-custom', 
      prevEl: '.swiper-prev-custom' 
    },
    breakpoints: {
      480:  { slidesPerView: 2 },
      768:  { slidesPerView: 3 },
      1200: { slidesPerView: 4 },
    },
  });

  // Решта коду (для кнопки "Show more" та модалки) залишається без змін...

  const btn = document.getElementById('toggleBtn');
  const txt = document.getElementById('expandText');
  if (btn && txt) {
    btn.addEventListener('click', () => {
      const expanded = txt.classList.toggle('is-expanded');
      btn.textContent = expanded ? 'Show less ▲' : 'Show more ▼';
    });
  }

  const overlay = document.getElementById('modalOverlay');
  const openBtn = document.getElementById('openModal');
  const closeBtn = document.getElementById('modalClose');
  if (overlay && openBtn) {
    openBtn.addEventListener('click', () => overlay.classList.add('is-open'));
    closeBtn.addEventListener('click', () => overlay.classList.remove('is-open'));
    overlay.addEventListener('click', e => { if (e.target === overlay) overlay.classList.remove('is-open'); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') overlay.classList.remove('is-open'); });
  }
});