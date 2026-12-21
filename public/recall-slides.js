const RecallSlides = (() => {
  const panel = document.getElementById('recall-slides-template').content.firstElementChild.cloneNode(true);
  createPhotoSlides({ panel, endpoint: '/api/recall-slides', label: 'Recall photo' });
  return {
    panel,
    mount(anchor) { anchor.after(panel); },
  };
})();
