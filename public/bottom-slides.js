(() => {
  const panel = document.getElementById('bottom-slides');

  createPhotoSlides({
    panel,
    endpoint: '/api/photo-slides',
    label: 'Meri photo',
    starter: {
      src: '/images/slide-showroom.webp',
      alt: 'Grey suit aur blue tie mein ek vyakti jewellery showroom mein khade hain, haath mein ring ka box hai.',
    },
  });
  addSlideGestures(panel);
})();
