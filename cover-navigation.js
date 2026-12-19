(() => {
  document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('.contact-links');
    const measure = () => {
      if (nav) document.body.style.setProperty('--nav-height', nav.offsetHeight + 'px');
      const notice = document.querySelector('.language-suggestion');
      if (notice) document.body.style.setProperty('--notice-height', notice.offsetHeight + 'px');
      else document.body.style.removeProperty('--notice-height');
    };
    const observer = new ResizeObserver(measure);
    if (nav) observer.observe(nav);
    const watch = () => {
      const notice = document.querySelector('.language-suggestion');
      if (notice) observer.observe(notice);
      measure();
    };
    new MutationObserver(watch).observe(document.body, { childList: true });
    watch();
  });
})();
