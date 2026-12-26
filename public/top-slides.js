(() => {
  const panel = document.getElementById('top-slides');
  const image = panel.querySelector('[data-slide-image]');

  // The default photo is already in the page's HTML, so it shows straight away.
  createPhotoSlides({
    panel,
    endpoint: '/api/top-slides',
    label: 'Meri photo',
    starter: { src: image.getAttribute('src'), alt: image.alt },
    starterFirst: true,
  });
  addSlideGestures(panel);
})();
