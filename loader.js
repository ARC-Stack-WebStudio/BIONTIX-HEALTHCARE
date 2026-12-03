(() => {
  const loader = document.querySelector('.page-loader');
  if (!loader) return;

  const hideLoader = () => {
    window.setTimeout(() => loader.classList.add('is-hidden'), 450);
  };

  if (document.readyState === 'complete') {
    hideLoader();
  } else {
    window.addEventListener('load', hideLoader, { once: true });
  }
})();
