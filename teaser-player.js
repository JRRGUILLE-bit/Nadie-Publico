(() => {
  const player = document.querySelector('.teaser-player');
  const status = document.querySelector('.teaser-status');
  if (!player || !status) return;

  let timer;
  const stopTimer = () => window.clearTimeout(timer);
  const warnSlow = () => {
    stopTimer();
    timer = window.setTimeout(() => {
      status.textContent = status.dataset.slow;
      status.hidden = false;
    }, 12000);
  };
  const ready = () => {
    stopTimer();
    status.hidden = true;
  };
  player.addEventListener('loadedmetadata', ready);
  player.addEventListener('playing', ready);
  player.addEventListener('waiting', warnSlow);
  player.addEventListener('error', () => {
    stopTimer();
    status.textContent = status.dataset.error;
    status.hidden = false;
  });
  if (player.error) {
    status.textContent = status.dataset.error;
  } else if (player.readyState >= 1) {
    ready();
  } else {
    warnSlow();
  }
})();
