(() => {
  const films = [...document.querySelectorAll('.orientation-film')];
  let active;
  films.forEach(film => {
    const video = film.querySelector('video');
    const button = film.querySelector('button');
    if (!video || !button) return;
    const label = button.getAttribute('aria-label').replace(/^Lire : /, '');
    const word = button.querySelector('span');
    const sync = () => {
      button.firstChild.nodeValue = video.paused ? '▶ ' : 'Ⅱ ';
      word.textContent = video.paused ? 'Voir l’aperçu' : 'Pause';
      button.setAttribute('aria-label', (video.paused ? 'Lire : ' : 'Mettre en pause : ') + label);
    };
    button.addEventListener('click', async () => {
      if (!video.paused) { video.pause(); return; }
      if (active && active !== video) active.pause();
      if (video.ended) video.currentTime = 0;
      active = video;
      try { await video.play(); } catch (_) { sync(); }
    });
    ['play','pause','ended'].forEach(event => video.addEventListener(event,sync));
  });
})();
