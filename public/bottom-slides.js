(() => {
  const panel = document.getElementById('bottom-slides');
  const stage = panel.querySelector('[data-slide-stage]');
  const previous = panel.querySelector('[data-slide-prev]');
  const next = panel.querySelector('[data-slide-next]');

  createPhotoSlides({
    panel,
    endpoint: '/api/photo-slides',
    label: 'Meri photo',
    starter: {
      src: '/images/slide-showroom.webp',
      alt: 'Grey suit aur blue tie mein ek vyakti jewellery showroom mein khade hain, haath mein ring ka box hai.',
    },
  });

  // Swipe on phones, arrow keys on keyboards. A disabled button ignores click().
  let start = null;
  stage.addEventListener('touchstart', (event) => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  stage.addEventListener('touchend', (event) => {
    if (!start) return;
    const x = event.changedTouches[0].clientX - start.clientX;
    const y = event.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.5) (x < 0 ? next : previous).click();
  }, { passive: true });
  stage.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') previous.click();
    if (event.key === 'ArrowRight') next.click();
  });
})();
