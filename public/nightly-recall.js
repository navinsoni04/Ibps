(() => {
  const notice = document.getElementById('nightly-recall');
  const message = 'ONLY  RECALL WHOLE DAY COMPULSORY';
  const startMinutes = 22 * 60 + 30;
  let timer;

  function updateNotice() {
    clearTimeout(timer);
    const now = new Date();
    const minutes = now.getHours() * 60 + now.getMinutes();
    const text = minutes >= startMinutes ? message : '';
    if (notice.textContent !== text) notice.textContent = text;

    // Recheck at the next minute boundary and on return from a background tab.
    timer = setTimeout(updateNotice, 60_000 - now.getSeconds() * 1000 - now.getMilliseconds());
  }

  document.addEventListener('visibilitychange', updateNotice);
  window.addEventListener('pageshow', updateNotice);
  updateNotice();
})();
