/* The product film: the tile grows with the scroll, and plays with sound once it is large (silently until the browser allows sound). */
(function () {
  const film = document.querySelector('.rs-film');
  if (!film) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wide = matchMedia('(min-width: 900px)');
  const tile = film.querySelector('.rs-film__tile'), say = film.querySelector('.rs-film__say'), stage = film.querySelector('.rs-film__stage');
  const video = film.querySelector('video'), play = film.querySelector('.rs-film__play'), hold = film.querySelector('.rs-film__hold');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (t) => t * t * (3 - 2 * t);

  // ---------------------------------------------------------------- the film: the smaller file on phones and small windows, and nothing loads until it is near
  let loaded = false;
  const load = () => {
    if (loaded) return; loaded = true;
    video.src = innerWidth * Math.min(devicePixelRatio || 1, 2) > 1400 && wide.matches ? video.dataset.large : video.dataset.small;
  };
  const saving = navigator.connection && navigator.connection.saveData;
  let held = reduced || saving;      // stopped by the visitor (or by their settings): it doesn't start by itself again
  let sound = true;                  // on, until the visitor turns it off
  let shown = false, ours = false, over = false, quiet = video.muted;

  const show = () => {
    const loud = !video.muted && !video.paused;
    if (loud) film.classList.add('is-watching');
    film.classList.toggle('is-silent', video.muted && !video.paused && !video.controls);
    hold.classList.toggle('is-held', video.paused); hold.setAttribute('aria-label', video.paused ? 'Play without sound' : 'Pause the film');
  };
  const mute = (m) => { quiet = m; video.muted = m; };
  const stop = () => { if (!video.paused) { ours = true; video.pause(); } };
  const silent = () => { mute(true); video.loop = true; video.controls = false; film.classList.remove('is-watching'); return video.play().catch(() => {}); };
  // With sound wherever the browser lets it. Browsers refuse sound until the visitor has clicked or typed on the page:
  // then it plays silently, and the first click turns the sound on.
  const start = () => {
    load();
    if (!sound) return video.controls ? video.play().catch(() => {}) : silent();
    mute(false); video.loop = false; video.controls = true;
    return video.play().catch((e) => { if (e.name === 'NotAllowedError' && shown && !held) return silent(); });
  };
  hold.hidden = false; show();
  video.addEventListener('play', () => { held = over = false; show(); });
  video.addEventListener('playing', show);
  video.addEventListener('pause', () => { if (!ours && !video.ended && shown && !document.hidden && video.controls) held = true; ours = false; show(); });
  video.addEventListener('volumechange', () => { if (video.muted !== quiet) { quiet = video.muted; sound = !video.muted; } show(); });

  hold.addEventListener('click', (e) => { e.stopPropagation(); if (video.paused) { held = false; load(); silent(); } else { held = true; stop(); } });
  play.addEventListener('click', (e) => {
    e.stopPropagation(); held = false; sound = true; load();
    try { video.currentTime = 0; } catch { /* not loaded yet: it starts at the beginning anyway */ }
    start(); video.focus({ preventScroll: true });
  });
  // the first click or key anywhere on the page: the browser now allows sound. A link that is leaving doesn't start it.
  const allowed = (e) => {
    if (e.type === 'keydown' && (e.key === 'Escape' || e.key === 'Tab' || e.ctrlKey || e.altKey || e.metaKey)) return;
    if (e.target.closest && e.target.closest('a, input, textarea, select, .rsc')) return;
    if (shown && !held && sound && video.muted && !video.paused && !video.controls) { video.currentTime = 0; start(); }      // from the beginning: the voice tells a story
  };
  document.addEventListener('click', allowed); document.addEventListener('keydown', allowed);

  // the end: back to its opening picture. It plays again when you come back to it, or press the button
  video.addEventListener('ended', () => {
    if (document.fullscreenElement === video) document.exitFullscreen().catch(() => {});
    over = true; film.classList.remove('is-watching'); video.controls = false; mute(true); video.load(); show();
  });

  // plays while it is on the screen, stops when you scroll away or change tab, and goes on from there when you come back
  const floating = () => document.fullscreenElement === video || document.pictureInPictureElement === video;
  const seen = (on) => {
    if (on === shown) return; shown = on; film.classList.toggle('is-onscreen', on);
    if (!on) { if (!floating()) stop(); } else if (!held && video.paused) start();
  };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (!floating()) stop(); } else if (shown && !held && video.paused && !over) start();
  });
  new IntersectionObserver(([e]) => { if (e.isIntersecting && !saving && !reduced) load(); }, { rootMargin: '60% 0px' }).observe(film);
  let grown = false, inView = false;
  new IntersectionObserver(([e]) => { inView = e.intersectionRatio >= 0.5; seen(inView && grown); }, { threshold: [0, 0.5, 1] }).observe(tile);

  // ---------------------------------------------------------------- the scroll: from a tile under the question to the whole screen
  if (reduced) { grown = true; return; }
  film.classList.add('rs-film--live');
  let from = 0, last = '';
  const measure = () => {
    if (!wide.matches) return;
    const top = parseFloat(getComputedStyle(tile).top);
    from = say.offsetTop + say.offsetHeight + innerHeight * 0.06 - top;      // how far down the tile starts: just under the words
  };
  measure(); addEventListener('resize', () => { measure(); last = ''; }); if (document.fonts) document.fonts.ready.then(() => { measure(); last = ''; });
  const frame = () => {
    const r = film.getBoundingClientRect(), vh = innerHeight;
    if (r.top < vh && r.bottom > 0) {
      const t = wide.matches ? smooth(clamp(-r.top / (vh * 0.95))) : smooth(clamp((vh - tile.offsetTop - r.top) / (vh * 0.45)));
      const key = t.toFixed(4) + wide.matches;
      if (key !== last) {
        last = key;
        if (wide.matches) {
          film.style.setProperty('--s', (0.5 + 0.5 * t).toFixed(4));
          film.style.setProperty('--y', (from * (1 - t)).toFixed(1) + 'px');
          film.style.setProperty('--up', (-from * t).toFixed(1) + 'px');     // the words leave at the tile's own speed, so it never covers them
          film.style.setProperty('--say', (1 - clamp(t * 1.8)).toFixed(3));
        } else film.style.setProperty('--s', (0.86 + 0.14 * t).toFixed(4));
        grown = t > 0.55; seen(inView && grown);
      }
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
})();
