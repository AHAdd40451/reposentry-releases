/* RepoSentry landing: smooth scroll (Lenis), the hero's entrance, and the scroll-driven story. */
(function () {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) root.classList.add('rs-still');

  // the hero enters once the fonts are in, so no line jumps as the face swaps
  const enter = () => requestAnimationFrame(() => {
    document.querySelectorAll('.rs-hero .rs-w, .rs-hero .rs-dot').forEach((w, i) => { w.style.transitionDelay = (0.08 + i * 0.08).toFixed(2) + 's'; });
    document.querySelectorAll('.rs-hero .rs-pill').forEach((p, i) => {
      const d = (0.3 + i * 0.3) + 's'; p.style.transitionDelay = d; const im = p.querySelector('img'); if (im) im.style.transitionDelay = d;
    });
    document.querySelectorAll('.rs-hero [data-rise]').forEach((el, i) => { el.style.transitionDelay = (0.1 + i * 0.35) + 's'; });
    root.classList.add('rs-in');
  });
  (document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 900))]) : Promise.resolve()).then(enter);

  // smooth scroll: the wheel eases, anchors glide; native scroll under reduced motion
  if (!reduced && window.Lenis) {
    const lenis = new window.Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      const el = a && a.getAttribute('href').length > 1 && document.querySelector(a.getAttribute('href'));
      if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: 0 }); }
    });
  }

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const mix = (a, b, t) => a + (b - a) * t;

  // ---------------------------------------------------------------- the story: the camera on one window
  // each step: the screen it shows and the part of it to look at (x, y, w, h as fractions of the screenshot)
  const STEPS = [
    { shot: 'board', r: [0.012, 0.385, 0.185, 0.54] },     // the To do column, where new tickets land
    { shot: 'board', r: [0.372, 0.395, 0.182, 0.235] },    // the ticket moved to review without code
    { shot: 'milestones', r: [0.01, 0.32, 0.62, 0.42] },   // the price, what's approved and the timeline
    { shot: 'security', r: [0.108, 0.205, 0.78, 0.24] },   // the four protections, all on
  ];
  const FULL = [0, 0, 1, 1];
  const story = document.querySelector('.rs-story');
  if (story && !reduced) {
    const frame = story.querySelector('.rs-story__frame');
    const cam = story.querySelector('.rs-story__cam');
    const ring = story.querySelector('.rs-ring');
    const shots = [...story.querySelectorAll('.rs-shot')];
    const steps = [...story.querySelectorAll('.rs-step')];
    const bars = [...story.querySelectorAll('.rs-story__bar i')];
    let shown = 'board', active = 0;

    const lerpR = (a, b, t) => a.map((v, i) => mix(v, b[i], t));
    const place = (r, settled) => {
      const FW = frame.clientWidth, FH = frame.clientHeight;
      const [x, y, w, h] = r;
      const s = clamp(Math.min(0.88 / w, 0.88 / h), 1, 2.6);
      const cx = x + w / 2, cy = y + h / 2;
      const lim = (s - 1) / 2;
      const tx = clamp((0.5 - cx) * s, -lim, lim) * FW, ty = clamp((0.5 - cy) * s, -lim, lim) * FH;
      cam.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${s.toFixed(4)})`;
      cam.style.setProperty('--s', s.toFixed(3));
      ring.style.left = (x * 100).toFixed(2) + '%'; ring.style.top = (y * 100).toFixed(2) + '%';
      ring.style.width = (w * 100).toFixed(2) + '%'; ring.style.height = (h * 100).toFixed(2) + '%';
      ring.style.opacity = settled ? '1' : '0';
    };
    const show = (id) => { if (id === shown) return; shown = id; shots.forEach((im) => im.classList.toggle('is-on', im.dataset.shot === id)); };

    function update() {
      const r = story.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - innerHeight));
      const N = STEPS.length, f = Math.min(p * N, N - 0.0001);
      const i = Math.floor(f), t = f - i;
      const cur = STEPS[i], prev = i ? STEPS[i - 1] : { shot: cur.shot, r: FULL };
      const k = ease(clamp(t / 0.45));
      let rect;
      if (prev.shot !== cur.shot) {        // another screen: out to the whole window, swap, in again
        if (k < 0.5) { rect = lerpR(prev.r, FULL, k * 2); show(prev.shot); }
        else { rect = lerpR(FULL, cur.r, (k - 0.5) * 2); show(cur.shot); }
      } else { rect = lerpR(prev.r, cur.r, k); show(cur.shot); }
      place(rect, k >= 1);
      if (i !== active) active = i;
      steps.forEach((el, n) => { el.classList.toggle('is-on', n === i); el.classList.toggle('is-past', n < i); });
      bars.forEach((b, n) => b.style.setProperty('--f', n < i ? 1 : n === i ? t.toFixed(3) : 0));
    }
    const loop = () => { update(); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }
  // ---------------------------------------------------------------- the threat: words ink in, then the alert that stopped it
  const threat = document.querySelector('.rs-threat');
  if (threat && !reduced) {
    const line = threat.querySelector('[data-words]');
    const HOT = /^(malware|gone\.?|passwords,|keys|wallets)$/;
    line.innerHTML = line.textContent.split(' ').map((w) => `<span class="w${HOT.test(w) ? ' is-hot' : ''}">${w}</span>`).join(' ');
    const words = [...line.querySelectorAll('.w')];
    const say = threat.querySelector('.rs-threat__say');
    const grid = threat.querySelector('.rs-threat__grid');
    const textParts = [...threat.querySelectorAll('.rs-threat__text > *:not(.rs-threat__title)')];
    const cards = [...threat.querySelectorAll('.rs-card')];
    const points = [...threat.querySelectorAll('.rs-tp')];
    const title = threat.querySelector('.rs-threat__title');
    const strip = threat.querySelector('.rs-tnum__strip');
    // each point types out as its card comes in, and unwrites as you scroll back
    const typed = points.map((li) => {
      const h = li.querySelector('h3'), q = li.querySelector('p');
      const full = [h.textContent, q.textContent];
      li.setAttribute('aria-label', full.join(' '));
      h.setAttribute('aria-hidden', 'true'); q.setAttribute('aria-hidden', 'true');
      return { h, q, full, last: -1 };
    });
    const caret = '<span class="rs-caret"></span>';
    const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const typeTo = (o, f) => {
      const total = o.full[0].length + o.full[1].length, n = Math.round(f * total);
      if (n === o.last) return; o.last = n;
      const a = Math.min(n, o.full[0].length), b = Math.max(0, n - o.full[0].length);
      const done = n >= total;
      o.h.innerHTML = esc(o.full[0].slice(0, a)) + (a < o.full[0].length || (!b && !done) ? caret : '');
      o.q.innerHTML = esc(o.full[1].slice(0, b)) + (b > 0 && !done ? caret : '') + (done ? caret : '');
    };
    const sm = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };
    function upd() {
      const r = threat.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - innerHeight));
      // 1. the words ink in, one after another
      const w = clamp(p / 0.24) * words.length;
      words.forEach((el, n) => el.style.setProperty('--i', clamp(w - n).toFixed(3)));
      // 2. the words leave upward; the answer comes in
      const out = sm(p, 0.26, 0.33);
      say.style.opacity = (1 - out).toFixed(3);
      say.style.transform = `translate3d(0, ${(-140 * out).toFixed(1)}px, 0) scale(${(1 - 0.06 * out).toFixed(4)})`;
      grid.style.visibility = p > 0.32 ? 'visible' : 'hidden';
      textParts.forEach((el, n) => el.style.setProperty('--o', sm(p, 0.44 + n * 0.02, 0.5 + n * 0.02).toFixed(3)));
      // the answer arrives big in the middle of the screen, then settles into its column
      const h = sm(p, 0.37, 0.46);
      title.style.transform = '';
      const tb = title.getBoundingClientRect(), gb = threat.querySelector('.rs-threat__stage').getBoundingClientRect();
      const tw = Math.max(...[...title.children].map((c) => { const rg = document.createRange(); rg.selectNodeContents(c); return rg.getBoundingClientRect().width; }));
      const S = Math.min(2.1, (innerWidth * 0.8) / tw);
      const cx = (innerWidth - tw * S) / 2 - tb.left, cy = (gb.top + innerHeight / 2 - tb.height * S / 2) - tb.top;
      const k = 1 - h;
      title.style.transform = `translate3d(${(cx * k).toFixed(1)}px, ${(cy * k).toFixed(1)}px, 0) scale(${(1 + (S - 1) * k).toFixed(4)})`;
      title.style.opacity = sm(p, 0.32, 0.36).toFixed(3);
      // 3. the deck: card n rises from below and lands; the ones under it step back
      const D0 = 0.47, span = (0.98 - D0) / cards.length;
      const enter = cards.map((_, n) => sm(p, D0 + n * span, D0 + n * span + span * 0.3));
      const leave = cards.map((_, n) => (n === cards.length - 1 ? 0 : sm(p, D0 + (n + 0.78) * span, D0 + (n + 1) * span)));
      let top = 0;
      enter.forEach((e, n) => { if (e > 0.5) top = n; });
      // one picture at a time: it comes in from below, stays while its words type, and leaves upward
      cards.forEach((c, n) => {
        const e = enter[n], l = leave[n];
        const y = (1 - e) * 90 - l * 110;
        const sc = 0.92 + 0.08 * e - 0.04 * l;
        const rx = (1 - e) * 10 - l * 6;
        c.style.transform = `translate3d(-50%, calc(-50% + ${y.toFixed(1)}px), 0) rotateX(${rx.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        c.style.opacity = (e * (1 - l)).toFixed(3);
        c.style.filter = l > 0.01 ? `blur(${(l * 8).toFixed(1)}px)` : '';
        c.style.setProperty('--dim', '0');
        c.style.zIndex = String(n + 1);
      });
      const pos = Math.max(0, enter.reduce((s, x) => s + x, 0) - 1);
      strip.style.transform = `translate3d(0, ${(-pos * (strip.firstElementChild.offsetHeight || 72)).toFixed(1)}px, 0)`;
      points.forEach((el, n) => { el.classList.toggle('is-on', n === top); el.classList.toggle('is-past', n < top); });
      typed.forEach((o, n) => typeTo(o, n === top ? sm(p, D0 + n * span + span * 0.18, D0 + n * span + span * 0.8) : n < top ? 1 : 0));
    }
    const lp = () => { upd(); requestAnimationFrame(lp); };
    requestAnimationFrame(lp);
  }
})();
