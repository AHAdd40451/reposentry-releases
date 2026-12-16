/* RepoSentry landing: the phone apps. The phone's screen follows the feature picked; on its own it moves on every few
 * seconds while the section is in view. On a phone, the page's Download buttons go to this phone's app. */
(function () {
  const APP_STORE = 'https://apps.apple.com/us/app/reposentry/id6845284352';
  const APK = 'https://api.reposentry.coderivals.ltd/downloads/apk';

  // ---------------------------------------------------------------- Download buttons on a phone: its own app
  const ua = navigator.userAgent || '';
  const ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(ua);
  if (ios || android) {
    document.querySelectorAll('a[data-dl]').forEach((a) => { a.href = ios ? APP_STORE : APK; });
    // The Windows and Mac pairs: one button for this phone instead.
    document.querySelectorAll('.rs-dl').forEach((box) => {
      const [first, ...rest] = box.querySelectorAll('a.rs-dl__btn');
      if (!first) return;
      first.href = ios ? APP_STORE : APK;
      // The store button's own icon and words (the Apple or Android one, not Windows').
      const store = document.querySelector(ios ? '.rs-store--ios' : '.rs-store--apk');
      if (store) first.innerHTML = store.innerHTML;
      rest.forEach((a) => { a.hidden = true; });
      const note = box.querySelector('.rs-dl__note');
      if (note) note.textContent = ios ? 'Free with your company’s plan. On a computer? Download for Windows or Mac.' : 'Free with your company’s plan. Open the file and allow installs from your browser when asked.';
    });
    // The phone's own store button first.
    const get = document.querySelector('.rs-mob__get');
    const mine = get && get.querySelector(ios ? '.rs-store--ios' : '.rs-store--apk');
    if (mine) get.prepend(mine);
  }

  // ---------------------------------------------------------------- the feature list and the phone's screen
  const sec = document.querySelector('.rs-mob');
  if (!sec) return;
  const items = [...sec.querySelectorAll('.rs-mf')];
  const screens = [...sec.querySelectorAll('.rs-scr')];
  const screenBox = sec.querySelector('.rs-phone__screen');
  const tabs = [...sec.querySelectorAll('.rs-tabs span')];
  const TAB = [2, 1, 3, 0, 4, 4]; // which tab of the bar each screen belongs to
  const DARK = new Set([2]);
  const STEP = 2600;
  const FIRST = 900; // coming into view: the first change comes quickly
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  sec.style.setProperty('--mob-t', `${STEP}ms`);

  let at = 0, timer = 0, held = 0, inView = false;

  function show(i) {
    if (i === at) return;
    screens[at].classList.remove('is-on');
    screens[at].classList.add('is-off');
    const prev = screens[at];
    setTimeout(() => prev.classList.remove('is-off'), 700);
    at = i;
    // Restart the screen's own animations.
    const s = screens[at];
    s.classList.remove('is-off');
    void s.offsetWidth;
    s.classList.add('is-on');
    items.forEach((li, k) => {
      li.classList.toggle('is-on', k === at);
      li.querySelector('button').setAttribute('aria-pressed', String(k === at));
      const bar = li.querySelector('.rs-mf__bar');
      if (k === at && bar) { bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; }
    });
    screenBox.classList.toggle('is-dark', DARK.has(at));
    tabs.forEach((t, k) => t.classList.toggle('on', k === TAB[at]));
  }

  function play(first) {
    clearTimeout(timer);
    const on = inView && !held && !reduced;
    sec.classList.toggle('is-playing', on);
    if (on) timer = setTimeout(() => { show((at + 1) % items.length); play(); }, first ? FIRST : STEP);
  }

  items.forEach((li, k) => li.querySelector('button').addEventListener('click', () => {
    show(k);
    // Picked by hand: stay on it a while before moving on again.
    sec.classList.add('is-held');
    clearTimeout(held);
    held = setTimeout(() => { held = 0; sec.classList.remove('is-held'); play(); }, 12000);
    play();
  }));

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => es.forEach((e) => { const was = inView; inView = e.isIntersecting; play(inView && !was); }), { threshold: 0.2 }).observe(sec);
  } else { inView = true; play(); }
})();
