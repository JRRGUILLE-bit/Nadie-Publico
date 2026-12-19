(() => {
  const viewport = document.querySelector('.about-carousel__viewport');
  if (!viewport) return;
  let start;
  viewport.addEventListener('touchstart', event => {
    if (event.touches.length !== 1 || event.target.closest('a, button, input')) {
      start = null;
      return;
    }
    const touch = event.touches[0];
    start = { x: touch.clientX, y: touch.clientY };
  }, { passive: true });
  viewport.addEventListener('touchend', event => {
    if (!start || !document.body.classList.contains('about-open')) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    start = null;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    event.preventDefault();
    document.querySelector(dx < 0 ? '#about-next' : '#about-prev')?.click();
  }, { passive: false });
  viewport.addEventListener('touchcancel', () => { start = null; });
})();
