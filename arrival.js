(() => {
  'use strict';

  const root = document.documentElement;
  const loader = document.getElementById('mission-loader');
  if (!loader) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || location.hash || scrollY > 0) {
    loader.remove();
    return;
  }

  const main = document.querySelector('main');
  root.classList.add('mission-loading');
  main.inert = true;

  let finishing = false;
  const deadline = setTimeout(finish, 550);
  loader.querySelector('#arrival-skip').addEventListener('click', finish);
  document.getElementById('opening-aircraft').decode().then(finish, finish);

  function finish() {
    if (finishing) return;
    finishing = true;
    clearTimeout(deadline);
    const restoreFocus = loader.contains(document.activeElement);
    loader.querySelector('#arrival-status').textContent = 'Mission ready.';
    loader.querySelector('#arrival-progress').style.width = '100%';
    loader.classList.add('is-leaving');
    window.setTimeout(() => {
      root.classList.remove('mission-loading');
      main.inert = false;
      loader.remove();
      if (restoreFocus) document.querySelector('.demo-footage-link')?.focus();
    }, 200);
  }
})();
