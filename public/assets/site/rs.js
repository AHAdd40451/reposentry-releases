/* RepoSentry landing: smooth scroll (Lenis), the hero's entrance, and the scroll-driven story. */
(function () {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) root.classList.add('rs-still');

  // the hero enters once the fonts are in, so no line jumps as the face swaps
  const enter = () => requestAnimationFrame(() => {
    document.querySelectorAll('.rs-hero .rs-w, .rs-hero .rs-dot').forEach((w, i) => { w.style.transitionDelay = (0.08 + i * 0.08).toFixed(2) + 's'; });
    document.querySelectorAll('.rs-hero .rs-pill').forEach((p, i) => {
      const d = (0.3 + i * 0.3) + 's'; p.style.transitionDelay = d; const im = p.firstElementChild; if (im) im.style.transitionDelay = d;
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
    { shot: 'milestones', r: [0.01, 0.32, 0.62, 0.42], m: [0.01, 0.33, 0.36, 0.4] },   // the price, what's approved and the timeline (a phone: the price and the timeline)
    { shot: 'security', r: [0.108, 0.205, 0.78, 0.24], m: [0.108, 0.205, 0.4, 0.2] },   // the four protections, all on (a phone: the first two)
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
      if (FW / FH < 1.4) {                                   // phones: a tall window; the 16:10 shot fills its height and the camera pans across it
        const CW = cam.offsetWidth, CH = cam.offsetHeight;
        const s = clamp(Math.min(0.9 * FW / (w * CW), 0.9 * FH / (h * CH)), FW / CW, 2.6);   // never narrower than the window: a wide part shows whole
        const sw = CW * s, sh = CH * s;
        const tx = sw <= FW ? (FW - sw) / 2 : clamp(FW / 2 - (x + w / 2) * sw, FW - sw, 0);
        const ty = sh <= FH ? (FH - sh) / 2 : clamp(FH / 2 - (y + h / 2) * sh, FH - sh, 0);
        cam.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${s.toFixed(4)})`;
        cam.style.setProperty('--s', s.toFixed(3));
        ring.style.left = (x * 100).toFixed(2) + '%'; ring.style.top = (y * 100).toFixed(2) + '%';
        ring.style.width = (w * 100).toFixed(2) + '%'; ring.style.height = (h * 100).toFixed(2) + '%';
        ring.style.opacity = settled ? '1' : '0';
        return;
      }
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
      const tall = frame.clientWidth / frame.clientHeight < 1.4, R = (st) => (tall && st.m) || st.r;   // a phone's tall window looks at a smaller part
      const cur = { shot: STEPS[i].shot, r: R(STEPS[i]) }, prev = i ? { shot: STEPS[i - 1].shot, r: R(STEPS[i - 1]) } : { shot: cur.shot, r: FULL };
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
    const ans = threat.querySelector('.rs-ans');
    const ins = [...threat.querySelectorAll('.rs-ans [data-in]')];
    const cards = [...threat.querySelectorAll('.rs-card')];
    const points = [...threat.querySelectorAll('.rs-tp')];
    const navs = [...threat.querySelectorAll('.rs-ans__nav li')];
    const sm = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };
    // each point types out as its picture comes in, and unwrites as you scroll back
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
      o.h.innerHTML = esc(o.full[0].slice(0, a)) + (b === 0 ? caret : '');
      o.q.innerHTML = esc(o.full[1].slice(0, b)) + (b > 0 ? caret : '');
    };
    function upd() {
      const r = threat.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - innerHeight));
      // 1. the words ink in, one after another, then leave upward
      const w = clamp(p / 0.24) * words.length;
      words.forEach((el, n) => el.style.setProperty('--i', clamp(w - n).toFixed(3)));
      const out = sm(p, 0.26, 0.33);
      say.style.opacity = (1 - out).toFixed(3);
      say.style.transform = `translate3d(0, ${(-140 * out).toFixed(1)}px, 0) scale(${(1 - 0.06 * out).toFixed(4)})`;
      ans.style.visibility = p > 0.3 ? 'visible' : 'hidden';
      // 2. the answer: the heading, the steps, the panel come in one after another
      ins.forEach((el, n) => el.style.setProperty('--o', sm(p, 0.32 + n * 0.035, 0.4 + n * 0.035).toFixed(3)));
      // 3. the steps: each picture comes in from below while its words type, and leaves upward
      const D0 = 0.42, span = (0.99 - D0) / cards.length;
      let top = 0;
      cards.forEach((c, n) => {
        const st = D0 + n * span;
        const e = sm(p, st, st + span * 0.25);
        const l = n === cards.length - 1 ? 0 : sm(p, st + span * 0.82, st + span);
        if (p >= st) top = n;
        c.style.transform = `translate3d(0, ${((1 - e) * 120 - l * 80).toFixed(1)}px, 0) scale(${(0.97 + 0.03 * e).toFixed(4)})`;
        c.style.opacity = (e * (1 - l)).toFixed(3);
        const f = clamp((p - st) / span);
        navs[n].style.setProperty('--f', (p >= st + span ? 1 : f).toFixed(3));
      });
      navs.forEach((el, n) => { el.classList.toggle('is-on', n === top); el.classList.toggle('is-past', n < top); });
      points.forEach((el, n) => el.classList.toggle('is-on', n === top));
      typed.forEach((o, n) => typeTo(o, n === top ? sm(p, D0 + n * span + span * 0.12, D0 + n * span + span * 0.75) : n < top ? 1 : 0));
    }
    const lp = () => { upd(); requestAnimationFrame(lp); };
    requestAnimationFrame(lp);
  }

  // ---------------------------------------------------------------- clients: the dark ground grows out of the panel above, then the track runs sideways
  const cl = document.querySelector('.rs-cl');
  if (cl && !reduced) {
    const ground = cl.querySelector('.rs-cl__ground');
    const track = cl.querySelector('.rs-cl__track');
    const intro = cl.querySelector('.rs-cl__intro');
    const slides = [...cl.querySelectorAll('.rs-slide')];
    cl.querySelectorAll('.rs-ts__h').forEach((h) => {
      h.setAttribute('aria-label', h.textContent);
      let i = 0;
      const wrap = (node) => {
        [...node.childNodes].forEach((ch) => {
          if (ch.nodeType === 3) {
            const frag = document.createDocumentFragment();
            ch.textContent.split(/(\s+)/).forEach((w) => {
              if (!w) return;
              if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
              const o = document.createElement('span'); o.className = 'wd'; o.setAttribute('aria-hidden', 'true');
              const inn = document.createElement('span'); inn.textContent = w; inn.style.transitionDelay = (i++ * 0.055).toFixed(3) + 's';
              o.appendChild(inn); frag.appendChild(o);
            });
            ch.replaceWith(frag);
          } else wrap(ch);
        });
      };
      wrap(h);
    });
    const bar = cl.querySelector('.rs-cl__bar');
    const wordsRow = cl.querySelector('.rs-cl__words');
    const count = cl.querySelector('.rs-cl__count');
    const strip = cl.querySelector('.rs-cl__strip');
    const sm = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };
    function upd() {
      const r = cl.getBoundingClientRect(), vh = innerHeight, vw = innerWidth;
      // the ground: from the size of the security panel as the section comes up, to the whole screen as it docks
      const enter = sm(1 - r.top / vh, 0.15, 1);
      const gut = parseFloat(getComputedStyle(root).getPropertyValue('--gut')) || 80;
      const k = 1 - enter;
      ground.style.setProperty('--ct', (k * vh * 0.3).toFixed(1) + 'px');
      ground.style.setProperty('--cb', (k * 32).toFixed(1) + 'px');
      ground.style.setProperty('--cx', (k * gut).toFixed(1) + 'px');
      ground.style.setProperty('--cr', (k * 28).toFixed(1) + 'px');
      // the track: across, from the title to the last slide
      const p = clamp(-r.top / (r.height - vh));
      // stops: the title, then each screen at the middle of the window; the track moves between them and rests on each
      const stops = [0, ...slides.map((sl) => sl.offsetLeft + sl.offsetWidth / 2 - vw * 0.5)];
      const MOVE = 0.55, REST = 0.45, segs = stops.length - 1;     // each leg: move for 55% of it, rest for 45%
      const q = clamp((p - 0.04) / 0.94) * segs;
      const i = Math.min(segs - 1, Math.floor(q)), f = q - i;
      const x = stops[i] + (stops[i + 1] - stops[i]) * sm(f, 0, MOVE);
      const t = x / Math.max(1, stops[segs]);
      track.style.transform = `translate3d(${(-x).toFixed(1)}px, 0, 0)`;
      // each slide's word runs under it along the bottom, a little slower than the slide, so it slides across with its own part
      const owners = [intro, ...slides];
      [...wordsRow.children].forEach((w, n) => {
        const o = owners[n]; if (!o) return;
        const left = o.offsetLeft - x;                       // the slide's left edge on screen, before its own scale
        w.style.transform = `translate3d(${(left - vw * 0.02).toFixed(1)}px, 0, 0)`;
      });
      // the title steps back and blurs as the first screen comes in
      const go = sm(p, 0.1, 0.3);
      intro.style.transform = `scale(${(1 - 0.12 * go).toFixed(4)})`;
      intro.style.opacity = (1 - 0.85 * go).toFixed(3);
      intro.style.filter = go > 0.01 ? `blur(${(go * 6).toFixed(1)}px)` : '';
      // each slide: its screen turns toward you as it reaches the middle and away as it leaves; its words rise in
      let near = 0, best = 9;
      slides.forEach((sl, n) => {
        const b = sl.getBoundingClientRect();
        const c = clamp((b.left + b.width / 2 - vw * 0.5) / (vw * 0.7), -1.5, 1.5);
        const a = Math.abs(c);
        // the slide in the middle is whole and sharp; the ones beside it sit back, smaller, dim and soft
        sl.style.transform = `scale(${(1 - Math.min(0.2, a * 0.18)).toFixed(4)})`;
        sl.style.opacity = (1 - Math.min(0.75, a * 0.7)).toFixed(3);
        sl.style.filter = a > 0.04 ? `blur(${Math.min(6, a * 6).toFixed(1)}px)` : '';
        const on = a < 0.3 ? 1 : 0;
        sl.style.setProperty('--wr', on); sl.style.setProperty('--ul', on); sl.style.setProperty('--fo', on);
        if (a < best) { best = a; near = n; }
      });
      count.style.setProperty('--co', sm(p, 0.14, 0.24).toFixed(3));
      strip.style.transform = `translate3d(0, ${(-near * 56)}px, 0)`;
      strip.style.transition = 'transform .6s cubic-bezier(.16, 1, .3, 1)';
      bar.style.setProperty('--f', t.toFixed(3));
    }
    const lp = () => { upd(); requestAnimationFrame(lp); };
    requestAnimationFrame(lp);
  }

  // ---------------------------------------------------------------- the nav: a capsule once you scroll, dark over the dark ground, a light that follows the section
  const nav = document.querySelector('header.nav');
  if (nav) {
    nav.querySelectorAll('.nav__links .nav__link, .nav__aside').forEach((a) => {
      const t = a.textContent.trim();
      a.innerHTML = `<span class="roll" aria-hidden="true"><span>${t}</span><span>${t}</span></span>`;
      a.setAttribute('aria-label', t);
    });
    const ind = nav.querySelector('.nav__ind');
    const links = [...nav.querySelectorAll('[data-spy]')];
    const prog = nav.querySelector('.nav__progress');
    const dark = [...document.querySelectorAll('.rs-cl, .rs-atk')];
    let lastActive = null;
    const navTick = () => {
      const y = scrollY, H = document.documentElement.scrollHeight - innerHeight;
      nav.style.setProperty('--k', (() => { const t = clamp(y / 140); return (t * t * (3 - 2 * t)).toFixed(4); })());
      // dark while the dark ground fills the top of the window
      const mb = document.querySelector('main#top').getBoundingClientRect().bottom;
      const overDark = mb <= 60 || dark.some((d) => { const r = d.getBoundingClientRect(); return r.top <= 10 && r.bottom >= 60; });
      root.classList.toggle('rs-dark-nav', overDark);
      prog.style.setProperty('--sp', clamp(y / Math.max(1, H)).toFixed(4));
      // the section under the middle of the window
      let act = null;
      for (const a of links) { const el = document.getElementById(a.dataset.spy); if (!el) continue; const r = el.getBoundingClientRect(); if (r.top <= innerHeight * 0.5 && r.bottom > innerHeight * 0.5) act = a; }
      if (act !== lastActive) {
        lastActive = act;
        links.forEach((a) => a.toggleAttribute('data-on', a === act));
      }
      if (act) {
        const lb = act.getBoundingClientRect(), pb = act.parentElement.parentElement.getBoundingClientRect();
        ind.style.width = lb.width + 'px';
        ind.style.transform = `translateX(${(lb.left - pb.left).toFixed(1)}px)`;
        ind.style.setProperty('--on', '1');
      } else ind.style.setProperty('--on', '0');
      requestAnimationFrame(navTick);
    };
    requestAnimationFrame(navTick);
  }

  // ---------------------------------------------------------------- pricing: the calculator, and the dark ground folding into its card
  const price = document.querySelector('.rs-price');
  if (price) {
    const range = price.querySelector('#seats'), outP = price.querySelector('#seats-out'), odo = price.querySelector('#price-out');
    const bubble = price.querySelector('.rs-calc__bubble'), sum = price.querySelector('#price-sum'), each = price.querySelector('#price-each');
    const monthly = (n) => 10 + Math.max(0, n - 5) * 3;
    // the price as an odometer: one strip of digits per place, each turning to its digit
    const setOdo = (v) => {
      const str = String(v);
      while (odo.children.length < str.length) { const d = document.createElement('span'); d.className = 'rs-odo__d'; d.innerHTML = '<span class="rs-odo__s">' + [...'0123456789'].map((c) => `<span>${c}</span>`).join('') + '</span>'; odo.prepend(d); }
      while (odo.children.length > str.length) odo.firstElementChild.remove();
      [...odo.children].forEach((d, i) => { d.firstElementChild.style.transform = `translateY(-${(+str[i] * 10)}%)`; });
      odo.setAttribute('aria-label', '$' + v);
    };
    odo.textContent = '';
    const setCalc = () => {
      const n = +range.value, m = monthly(n), pos = (n - 1) / 59;
      outP.textContent = n; bubble.textContent = n;
      range.setAttribute('aria-valuetext', `${n} ${n === 1 ? 'person' : 'people'}, $${m} a month`);
      range.style.setProperty('--v', (pos * 100).toFixed(1) + '%');
      bubble.style.setProperty('--pos', `calc(${(pos * 100).toFixed(2)}% + ${(15 - pos * 30).toFixed(1)}px)`);
      sum.textContent = n <= 5 ? `$10 covers up to 5 people` : `$10 for 5 people + ${n - 5} × $3`;
      each.textContent = `$${(m / n).toFixed(2)} per person`;
      setOdo(m);
    };
    const card = price.querySelector('.rs-calc');
    card.addEventListener('pointermove', (e) => { const r = card.getBoundingClientRect(); card.style.setProperty('--mx', (e.clientX - r.left) + 'px'); card.style.setProperty('--my', (e.clientY - r.top) + 'px'); card.style.setProperty('--sp-o', 1); });
    card.addEventListener('pointerleave', () => card.style.setProperty('--sp-o', 0));
    range.addEventListener('input', setCalc); setCalc();
    // marquee rows run on two copies of their words
    price.querySelectorAll('.rs-marq__row').forEach((row) => { row.innerHTML += row.innerHTML.replace(/<span>/g, '<span aria-hidden="true">'); });
    const dark = price.querySelector('.rs-price__dark'), calc = price.querySelector('.rs-calc');
    const sm = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };
    const tick = () => {
      const pr = price.getBoundingClientRect(), cb = calc.getBoundingClientRect();
      // 0 while the section's top is at the bottom of the window, 1 once the card sits in place
      const k = reduced ? 1 : sm((90 - pr.top) / (innerHeight * 0.5), 0, 1);
      price.style.setProperty('--pk', k.toFixed(3));
      const l = cb.left - pr.left, t = cb.top - pr.top, r = pr.right - cb.right, b = pr.bottom - cb.bottom;
      dark.style.setProperty('--dl', (l * k).toFixed(1) + 'px'); dark.style.setProperty('--dr', (r * k).toFixed(1) + 'px');
      dark.style.setProperty('--dt', (t * k).toFixed(1) + 'px'); dark.style.setProperty('--db', (b * k).toFixed(1) + 'px');
      dark.style.setProperty('--drr', (32 * k).toFixed(1) + 'px');
      calc.style.setProperty('--co', reduced ? 1 : sm(k, 0.7, 1).toFixed(3));
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // ---------------------------------------------------------------- meetings: the drawn call changes scene with the scroll
  const meet = document.querySelector('.rs-meet');
  if (meet && !reduced) {
    const mv = meet.querySelector('.rs-mv');
    const steps = [...meet.querySelectorAll('.rs-ms')];
    const lines = [...meet.querySelectorAll('[data-line]')].map((li) => ({ li, full: li.textContent, last: -1 }));
    lines.forEach((o) => { o.li.setAttribute('aria-label', o.full); o.li.textContent = ''; });
    const items = [...meet.querySelectorAll('.rs-mv__item')];
    const evs = [...meet.querySelectorAll('.rs-mv__ev')];
    const sm = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };
    const N = 4;
    let slotAt = null;
    function upd() {
      const r = meet.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - innerHeight));
      const s = p * N;                                        // 0..4: which scene, and how far into it
      const e = (i) => sm(s, i, i + 0.35);                    // scene i comes in
      const x = (i) => sm(s, i + 0.75, i + 1);                // scene i leaves (to the next)
      mv.style.setProperty('--e1', e(1).toFixed(3)); mv.style.setProperty('--x1', x(1).toFixed(3));
      mv.style.setProperty('--e2', e(2).toFixed(3)); mv.style.setProperty('--x2', x(2).toFixed(3));
      mv.style.setProperty('--e3', e(3).toFixed(3));
      // scene 2: the notes type themselves, line after line
      const typed = sm(s, 1.2, 1.85) * lines.length;
      lines.forEach((o, n) => {
        const f = clamp(typed - n), c = Math.round(f * o.full.length);
        if (c !== o.last) { o.last = c; o.li.innerHTML = o.full.slice(0, c).replace(/&/g, '&amp;').replace(/</g, '&lt;') + (f > 0 && f < 1 ? '<span class="rs-mv__caret"></span>' : ''); }
        o.li.style.setProperty('--lo', f > 0 ? 1 : 0);
      });
      // scene 3: "Make tickets" is pressed, and the action items fly from the summary to the board
      const press = sm(s, 2.4, 2.48) * (1 - sm(s, 2.5, 2.58));
      mv.style.setProperty('--press', press.toFixed(3));
      const fly = sm(s, 2.5, 2.78);
      mv.style.setProperty('--fly', fly.toFixed(3));
      const phone = innerWidth < 700;
      if (phone && (!slotAt || slotAt.w !== mv.clientWidth + 'x' + mv.clientHeight)) {          // phones: read where the summary's rows and the board sit
        const m = mv.getBoundingClientRect(), pc = (v, of) => (v / of) * 100;
        const unz = (el) => { const b = el.getBoundingClientRect(); return { l: b.left - m.left, t: b.top - m.top, w: b.width, h: b.height }; };
        const sumEl = mv.querySelector('.rs-mv__sum'), keep = sumEl.style.transform; sumEl.style.transform = 'none';
        const sl = [...mv.querySelectorAll('.rs-mv__slot')].map(unz); sumEl.style.transform = keep;
        const bd = unz(mv.querySelector('.rs-mv__board')), hd = unz(mv.querySelector('.rs-mv__col'));
        const gap = m.width * 0.014, ih = (bd.t + bd.h - (hd.t + hd.h) - m.width * 0.026 - gap * 3) / 3;
        slotAt = { w: mv.clientWidth + 'x' + mv.clientHeight, from: sl.map((r) => ({ l: pc(r.l, m.width), t: pc(r.t, m.height), w: pc(r.w, m.width), h: pc(r.h, m.height) })),
          to: sl.map((_, n) => ({ l: pc(hd.l, m.width), t: pc(hd.t + hd.h + gap * (n + 1) + ih * n, m.height), w: pc(bd.w - (hd.l - bd.l) * 2, m.width), h: pc(ih, m.height) })) };
      }
      items.forEach((it, n) => {
        const f = sm(s, 2.5 + n * 0.05, 2.72 + n * 0.05);
        const from = phone ? slotAt.from[n] : { l: 7.4, t: 57 + n * 8.9, w: 47, h: 7 };          // a row in the summary
        const to = phone ? slotAt.to[n] : { l: 63.6, t: 22 + n * 15, w: 29.8, h: 12 };          // a card in To do
        it.style.left = (from.l + (to.l - from.l) * f).toFixed(2) + '%';
        it.style.top = (from.t + (to.t - from.t) * f - Math.sin(f * Math.PI) * 6).toFixed(2) + '%';
        it.style.width = (from.w + (to.w - from.w) * f).toFixed(2) + '%';
        it.style.height = (from.h + (to.h - from.h) * f).toFixed(2) + '%';
        it.style.paddingTop = phone ? '0' : (f * 1.6).toFixed(2) + 'cqw';
        it.style.setProperty('--lift', Math.sin(f * Math.PI).toFixed(3));
        it.style.zIndex = f > 0 && f < 1 ? 5 : 2;
      });
      // scene 4: the week fills in, then the reminder
      evs.forEach((ev, n) => ev.style.setProperty('--evo', sm(s, 3.05 + n * 0.05, 3.3 + n * 0.05).toFixed(3)));
      mv.querySelector('.rs-mv__toast').style.setProperty('--to', sm(s, 3.55, 3.75).toFixed(3));
      // the words on the left follow the scene
      const at = Math.min(N - 1, Math.floor(s + 0.1));
      steps.forEach((el, n) => { el.classList.toggle('is-on', n === at); el.classList.toggle('is-past', n < at); });
    }
    const lp = () => { upd(); requestAnimationFrame(lp); };
    requestAnimationFrame(lp);
  }

  // ---------------------------------------------------------------- the end: as the page lifts off the footer, its words rise; the button leans toward the pointer
  const foot = document.querySelector('footer.closing');
  if (foot) {
    const word = [...foot.querySelectorAll('.rs-foot__word span')];
    word.forEach((w, i) => { w.style.transitionDelay = (0.15 + i * 0.04) + 's'; });
    const btn = foot.querySelector('.rs-close__btn');
    // the name is set to the exact width of the page's lines
    const wordEl = foot.querySelector('.rs-foot__word');
    const fitWord = () => { wordEl.style.setProperty('--fs', '100px'); const rg = document.createRange(); rg.selectNodeContents(wordEl); const w = rg.getBoundingClientRect().width, cs = getComputedStyle(wordEl.parentElement), box = wordEl.parentElement.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); wordEl.style.setProperty('--fs', (100 * box / w * 0.995).toFixed(2) + 'px'); };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(fitWord); addEventListener('resize', fitWord);
    const mainEl = document.querySelector('main#top');
    const tickF = () => {
      const m = mainEl.getBoundingClientRect();
      const open = reduced ? 1 : (m.bottom < innerHeight * 0.55 ? 1 : 0);     // most of the footer is uncovered
      foot.style.setProperty('--fr', open);
      word.forEach((w) => w.style.setProperty('--fw', reduced ? 1 : (m.bottom < innerHeight * 0.25 ? 1 : 0)));
      requestAnimationFrame(tickF);
    };
    if (!reduced) foot.style.setProperty('--fr', 0);
    requestAnimationFrame(tickF);
    if (!reduced && btn) {
      btn.addEventListener('pointermove', (e) => { const b = btn.getBoundingClientRect(); btn.style.setProperty('--mx', ((e.clientX - b.left - b.width / 2) * 0.25).toFixed(1) + 'px'); btn.style.setProperty('--my', ((e.clientY - b.top - b.height / 2) * 0.35).toFixed(1) + 'px'); });
      btn.addEventListener('pointerleave', () => { btn.style.setProperty('--mx', '0px'); btn.style.setProperty('--my', '0px'); });
    }
  }
})();
