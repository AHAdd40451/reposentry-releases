/* RepoSentry landing, the opening: the hero's guard card, the attack played step by step, and the stack calculator. */
(function () {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const seen = (el, fn, opts) => {
    if (!('IntersectionObserver' in window)) { fn(true); return; }
    new IntersectionObserver((es) => es.forEach((e) => fn(e.isIntersecting)), opts || { threshold: 0.25 }).observe(el);
  };

  // ---------------------------------------------------------------- Download buttons: straight to this computer's newest installer
  (function () {
    const ua = navigator.userAgent || '';
    const mobile = /iPhone|iPad|Android/i.test(ua);
    const file = mobile ? null : /Mac/i.test(ua) ? 'dmg' : /Win/i.test(ua) ? 'exe' : null;
    if (!file) return;
    document.querySelectorAll('a[data-dl]').forEach((a) => { a.href = `https://api.reposentry.coderivals.ltd/downloads/${file}`; });
  })();

  // ---------------------------------------------------------------- hero: the heist, on a loop: clone, the payload wakes, the keys start to leave, RepoSentry blocks it
  const heist = document.querySelector('.rs-heist');
  if (heist) {
    const term = heist.querySelector('.rs-heist__term'), state = heist.querySelector('.rs-heist__state');
    const set = (c, label) => { heist.className = 'rs-heist' + (c ? ' ' + c : ''); state.textContent = label; };
    const line = (t, c) => { const li = document.createElement('li'); li.textContent = t; if (c) li.className = c; term.appendChild(li); while (term.children.length > 5) term.firstElementChild.remove(); };
    const type = async (t) => { const li = document.createElement('li'); li.className = 'p'; term.appendChild(li); for (let i = 1; i <= t.length; i++) { li.textContent = t.slice(0, i); await wait(22); } };
    async function loop() {
      for (;;) {
        term.textContent = ''; set('', 'RepoSentry · Guarding');
        await wait(700); await type('git clone github.com/talent-hiring-labs/take-home-assessment');
        await wait(300); line("Cloning into 'take-home-assessment'... done.", 'dim');
        await wait(700); await type('npm install');
        await wait(350); set('s-virus', 'Threat found'); line('postinstall: config/setup.js downloads a payload', 'virus');
        await wait(600); set('s-virus s-leak', 'Threat found'); line('→ trying to send your keys to 45.61.x.x', 'bad');
        await wait(1500); set('s-block', 'RepoSentry · Blocked'); line('✓ Install script blocked. Nothing ran, nothing left.', 'good');
        await wait(3200);
      }
    }
    if (reduced) { line('git clone github.com/talent-hiring-labs/take-home-assessment', 'p'); line('npm install', 'p'); line('✓ Install script blocked. Nothing ran, nothing left.', 'good'); set('s-block', 'RepoSentry · Blocked'); }
    else wait(1200).then(loop);
  }

  // the claim's marks sweep in one after another, after the headline
  document.querySelectorAll('.rs-claim mark').forEach((m, i) => m.style.setProperty('--md', (1.4 + i * 0.22).toFixed(2) + 's'));
  document.querySelectorAll('.rs-claim s').forEach((m, i) => m.style.setProperty('--sd', (2.2 + i * 0.25).toFixed(2) + 's'));

  // ---------------------------------------------------------------- the attack
  const stage = document.querySelector('.rs-atk__stage');
  if (stage) {
    const section = stage.closest('.rs-atk');
    const steps = [...section.querySelectorAll('.rs-atk__steps li')];
    const node = (n) => stage.querySelector(`[data-node="${n}"]`);
    const pc = node('pc'), term = pc.querySelector('.rs-pc__term'), state = pc.querySelector('.rs-pc__state');
    const infra = ['github', 'cloud', 'clients', 'vault'].map(node);
    const svg = stage.querySelector('.rs-atk__wires'), wireIn = svg.querySelector('.rs-atk__wire--in'), outs = svg.querySelector('.rs-atk__outs');
    const NS = 'http://www.w3.org/2000/svg';
    const wiresOut = infra.map(() => { const p = document.createElementNS(NS, 'path'); p.setAttribute('class', 'rs-atk__wire rs-atk__wire--out'); outs.appendChild(p); return p; });
    const TONE = { 1: 'warn', 2: 'bad', 3: 'good', 4: 'good', 5: 'good', 6: 'good' };
    steps.forEach((li, i) => { li.dataset.tone = TONE[i + 1]; });

    const box = (el) => { const s = stage.getBoundingClientRect(), r = el.getBoundingClientRect(); return { l: r.left - s.left, t: r.top - s.top, r: r.right - s.left, b: r.bottom - s.top, cx: r.left - s.left + r.width / 2, cy: r.top - s.top + r.height / 2 }; };
    const side = () => box(infra[0]).l > box(pc).r;   // infra to the right of the laptop (wide screens)
    const curve = (a, b) => { const dx = Math.max(40, (b.x - a.x) / 2); return `M${a.x},${a.y} C${a.x + dx},${a.y} ${b.x - dx},${b.y} ${b.x},${b.y}`; };
    function wires() {
      const w = stage.clientWidth, h = stage.clientHeight;
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      const wide = side();
      svg.style.display = wide ? '' : 'none';
      if (!wide) return;
      const a = box(node('attacker')), p = box(pc);
      wireIn.setAttribute('d', curve({ x: a.r, y: a.cy }, { x: p.l, y: p.cy }));
      infra.forEach((n, i) => { const b = box(n); wiresOut[i].setAttribute('d', curve({ x: p.r, y: p.cy }, { x: b.l, y: b.cy })); });
    }
    addEventListener('resize', wires);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(wires);
    wires();

    // a dot that travels from one thing to another (stopping part way, at the shield, when told to)
    function fly(kind, from, to, ms, stopAt) {
      if (reduced) return Promise.resolve();
      const a = box(from), b = box(to);
      let x0 = a.cx, y0 = a.cy, x1 = b.cx, y1 = b.cy;
      if (from === pc && side()) x0 = a.r - 10;
      if (to === pc && side()) x1 = b.l + 10;
      if (stopAt) { x1 = x0 + (x1 - x0) * stopAt; y1 = y0 + (y1 - y0) * stopAt; }
      const dot = document.createElement('span');
      dot.className = 'rs-pkt rs-pkt--' + kind;
      stage.appendChild(dot);
      const anim = dot.animate([
        { transform: `translate(${x0}px, ${y0}px) scale(.6)`, opacity: 0 },
        { transform: `translate(${x0 + (x1 - x0) * 0.1}px, ${y0 + (y1 - y0) * 0.1}px) scale(1)`, opacity: 1, offset: 0.1 },
        { transform: `translate(${x1}px, ${y1}px) scale(1)`, opacity: 1 },
      ], { duration: ms, easing: 'cubic-bezier(.45, 0, .2, 1)', fill: 'forwards' });
      return anim.finished.then(() => {
        if (stopAt) { const burst = document.createElement('span'); burst.className = 'rs-burst'; burst.style.left = x1 + 'px'; burst.style.top = y1 + 'px'; stage.appendChild(burst); setTimeout(() => burst.remove(), 700); }
        dot.remove();
      }).catch(() => dot.remove());
    }
    // where a dot leaving the laptop meets the shield ring
    const shieldAt = (to) => { if (!side()) return 0.3; const p = box(pc), b = box(to), x0 = p.r - 10; return Math.min(0.9, Math.max(0.05, (p.r + 16 - x0) / (b.cx - x0))); };

    let run = 0, cur = 0, timer = 0, startedAt = 0, playing = false, visible = false;
    const DUR = 5600;
    const alive = (id) => id === run;
    function line(text, cls) { const li = document.createElement('li'); li.textContent = text; if (cls) li.className = cls; term.appendChild(li); while (term.children.length > 9) term.firstElementChild.remove(); }
    async function type(id, items) { for (const [t, c, gap] of items) { if (!alive(id)) return; line(t, c); await wait(reduced ? 0 : gap ?? 420); } }
    const setPC = (s, label) => { pc.classList.toggle('is-scan', s === 'scan'); pc.classList.toggle('is-block', s === 'block'); state.textContent = label; };
    const infraState = (cls, which) => infra.forEach((n) => { n.classList.remove('is-risk', 'is-safe', 'is-hit'); if (cls && (!which || which.includes(n))) n.classList.add(cls); });

    const SCENES = {
      async 1(id) {
        setPC('', 'Guarding'); pc.classList.remove('is-shield'); infraState(null);
        wireIn.classList.add('is-hot'); wiresOut.forEach((w) => w.classList.remove('is-hot', 'is-cut'));
        await wait(300); if (!alive(id)) return;
        await fly('bait', node('attacker'), pc, 1400); if (!alive(id)) return;
        await type(id, [['git clone github.com/talent-hiring-labs/take-home-assessment', 'p', 700], ["Cloning into 'take-home-assessment'... done.", 'dim']]);
      },
      async 2(id) {
        setPC('', 'Guarding'); pc.classList.remove('is-shield'); wireIn.classList.remove('is-hot');
        await type(id, [['cd take-home-assessment && npm install', 'p', 600], ['# what its install script is built to do:', 'dim', 500], ['→ postinstall: node config/setup.js', 'bad', 450], ['→ download and run code from 45.61.x.x', 'bad', 450], ['→ read ~/.ssh, .env and saved browser passwords', 'bad', 300]]);
        if (!alive(id)) return;
        wiresOut.forEach((w) => w.classList.add('is-hot')); infraState('is-risk');
        for (let k = 0; k < 2 && alive(id); k++) { infra.forEach((n, i) => setTimeout(() => alive(id) && fly('bad', pc, n, 1100), i * 140)); await wait(1300); }
      },
      async 3(id) {
        wiresOut.forEach((w) => w.classList.remove('is-hot')); infraState('is-risk');
        setPC('scan', 'Checking the repo…');
        await type(id, [['RepoSentry is reading take-home-assessment…', 'dim', 1000]]); if (!alive(id)) return;
        setPC('block', 'Blocked'); pc.classList.add('is-shield'); wiresOut.forEach((w) => w.classList.add('is-cut'));
        infra.forEach((n, i) => setTimeout(() => alive(id) && fly('bad', pc, n, 650, shieldAt(n)), i * 120));
        await type(id, [['RepoSentry ✕ Install script blocked: config/setup.js downloads and runs code from a remote server.', 'rs', 900], ['Nothing ran. The keys never left this laptop.', 'good', 200]]);
        if (!alive(id)) return; infraState('is-safe');
      },
      async 4(id) {
        setPC('', 'Guarding'); pc.classList.add('is-shield'); wiresOut.forEach((w) => w.classList.add('is-cut')); infraState('is-safe');
        await type(id, [['git add . && git commit -m "wip"', 'p', 800], ['RepoSentry ✕ .env holds a cloud secret key. Kept out of the commit.', 'rs', 800], ['Committed 12 files. .env stayed on this laptop.', 'good']]);
      },
      async 5(id) {
        setPC('', 'Guarding'); pc.classList.add('is-shield'); infraState('is-safe', infra.slice(1));
        const gh = infra[0];
        await type(id, [['# someone force-pushes over main on GitHub', 'dim', 300]]); if (!alive(id)) return;
        await fly('bad', node('attacker'), gh, 1300); if (!alive(id)) return;
        gh.classList.add('is-risk', 'is-hit');
        await type(id, [['+ 3f2a9c1...e81d004 main (forced update)', 'bad', 700]]); if (!alive(id)) return;
        await fly('good', pc, gh, 900); if (!alive(id)) return;
        gh.classList.remove('is-risk', 'is-hit'); gh.classList.add('is-safe');
        await type(id, [['RepoSentry ↺ main restored to e81d004. The force-push was undone.', 'rs ok']]);
      },
      async 6(id) {
        setPC('', 'Guarding'); pc.classList.add('is-shield'); infraState('is-safe');
        await type(id, [['Owner alerted · the AI review is ready', 'good', 500], ['Your GitHub, servers and clients: untouched.', 'good']]);
      },
    };

    const SAY = [
      'First, a “recruiter” sends James a take-home test, and he clones it like any other repo.',
      'Then npm install wakes a hidden loader. It goes for his SSH keys, tokens, cloud keys and saved passwords.',
      'But RepoSentry read the repo the moment it landed. The install script is blocked, so nothing ever runs.',
      'Later, James commits a .env with a live cloud key. RepoSentry keeps it out of git.',
      'Someone force-pushes over main on GitHub. RepoSentry puts the history back.',
      'And the owner hears about it at once, with the AI’s review of every line and one click to sign the laptop out.',
    ];
    const sayN = section.querySelector('.rs-atk__stepn'), sayT = section.querySelector('.rs-atk__typed');
    async function narrate(n, id) {
      sayN.textContent = `Step ${n} of 6`;
      const text = SAY[n - 1];
      if (reduced) { sayT.textContent = text; return; }
      sayT.textContent = '';
      sayT.classList.add('is-typing');
      for (let i = 1; i <= text.length; i++) { if (!alive(id)) return; sayT.textContent = text.slice(0, i); await wait(16); }
      sayT.classList.remove('is-typing');
    }
    function show(n) {
      cur = n; run += 1; const id = run;
      stage.dataset.step = String(n);
      stage.querySelectorAll('.rs-pkt, .rs-burst').forEach((d) => d.remove());
      if (n === 1) term.textContent = '';
      steps.forEach((li, i) => { li.classList.toggle('is-on', i === n - 1); li.classList.toggle('is-done', i < n - 1); li.style.setProperty('--p', 0); });
      SCENES[n](id);
      narrate(n, id);
      startedAt = performance.now();
    }
    // jumping to a step replays what led to it on the terminal, quickly, so the story still reads
    function jump(n) {
      term.textContent = '';
      const PRE = { 2: [['git clone github.com/talent-hiring-labs/take-home-assessment', 'p dim']], 3: [['git clone github.com/talent-hiring-labs/take-home-assessment', 'p dim'], ['cd take-home-assessment', 'p dim']], 4: [['Install script blocked earlier: nothing ran.', 'dim']], 5: [['Install script blocked · .env kept out of git', 'dim']], 6: [['Install script blocked · .env kept out · main restored', 'dim']] };
      (PRE[n] || []).forEach(([t, c]) => line(t, c));
      show(n);
    }
    function tick(t) {
      if (!playing) return;
      const p = Math.min(1, (t - startedAt) / DUR);
      const li = steps[cur - 1]; if (li) li.style.setProperty('--p', p.toFixed(3));
      if (p >= 1) { if (cur < 6) show(cur + 1); else if (t - startedAt > DUR + 2400) jump(1); }
      timer = requestAnimationFrame(tick);
    }
    const play = () => { if (playing || reduced) return; playing = true; startedAt = performance.now() - (cur ? 0 : DUR); if (!cur) show(1); timer = requestAnimationFrame(tick); };
    const pause = () => { playing = false; cancelAnimationFrame(timer); };

    steps.forEach((li, i) => li.querySelector('button').addEventListener('click', () => { jump(i + 1); if (visible && !reduced) { pause(); play(); startedAt = performance.now(); } }));
    if (reduced) {
      // no motion: the end of the story, every step listed
      jump(3); steps.forEach((li) => li.classList.add('is-done'));
    } else {
      seen(stage, (v) => { visible = v; if (v) { wires(); play(); } else pause(); }, { threshold: 0.12 });
    }
  }


  // ---------------------------------------------------------------- the story: the app beside the steps acts each one out
  const app = document.querySelector('.rs-app');
  if (app) {
    const story = app.closest('.rs-story');
    const scenes = [...app.querySelectorAll('.rs-app__scene')];
    const $ = (sel) => app.querySelector(sel);
    const act = $('.rs-act'), board = $('.rs-board'), mil = $('.rs-mil'), call = $('.rs-call'), vid = $('.rs-vid'), sec = $('.rs-sec');
    const typed = board.querySelector('.rs-ai-box__t'), pct = board.querySelector('.rs-tk__pct');
    const cursor = mil.querySelector('.rs-cursor'), approve = mil.querySelector('.rs-mil__approve');
    const paid = mil.querySelector('.rs-mil__paid span'), rev = mil.querySelector('.rs-mil__rev span');
    let run = 0;
    const alive = (id) => id === run;
    const cls = (el, list) => { el.className = el.className.split(' ').filter((c) => !c.startsWith('s-')).join(' ') + (list ? ' ' + list : ''); };
    const fmt = (v) => Math.round(v).toLocaleString('en-US');
    const countTo = (el, from, to, d = 900, f = fmt) => { const t0 = performance.now(); const tick = (t) => { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3); el.textContent = f(from + (to - from) * e); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); };
    const each = async (id, list, fn, gap) => { for (const x of list) { if (!alive(id)) return false; fn(x); await wait(gap); } return alive(id); };

    const fin = $('.rs-fin'), notes = $('.rs-notes');
    const proj = $('.rs-proj');
    const PROJ = { 'checkout-app': '#4f46e5', 'rider-app': '#16a34a', 'admin-portal': '#db2777' };
    const WORK = [
      { n: 'Noah Khan', i: 'NK', c: '#7c3aed', p: [['checkout-app', [['a41c9e2', 'order history: date and status filters', '10:42'], ['7be0d13', 'order history: paging and empty state', '12:48'], ['c21f88a', 'order history: tests for the filters', '13:20']]], ['admin-portal', [['9d3e1b0', 'shared table: sticky header', '15:05']]]],
        s: ['Order history filters and paging, with tests', 'Small, clean commits', 'Split the 400-line query helper'] },
      { n: 'Mia Shah', i: 'MS', c: '#d97706', p: [['rider-app', [['e19a4c7', 'rider map: live driver position', '11:05'], ['b72d0f3', 'rider map: smooth marker movement', '14:12']]]],
        s: ['Live driver position on the rider map', 'Clear names, works on weak signal', 'Add a test for lost GPS'] },
      { n: 'Ethan Brooks', i: 'EB', c: '#2563eb', p: [['checkout-app', [['e93f5a0', 'coupons: validate codes on the server', '11:30']]], ['admin-portal', [['5c0a2d9', 'coupons: admin list and search', '16:40']]]],
        s: ['Coupon checks moved to the server', 'Safer than before, good error messages', 'Limit how often a code can be tried'] },
      { n: 'Aisha Raza', i: 'AR', c: '#0f766e', p: [['admin-portal', [['f4b18e2', 'admin: export orders as CSV', '12:10'], ['0ad7c31', 'admin: date range on exports', '15:55']]]],
        s: ['Order exports with a date range', 'Handles large exports in pages', 'Name the files with the dates'] },
    ];
    const esc = (t) => t.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
    function person(w) {
      const total = w.p.reduce((n, [, cs]) => n + cs.length, 0);
      return `<div class="rs-act__who"><i style="--c:${w.c}">${w.i}</i><span><b>${esc(w.n)}</b><em>${total} commits today · ${w.p.length} ${w.p.length === 1 ? 'project' : 'projects'}</em></span><s>✓ Safe</s></div>`
        + w.p.map(([pr, cs]) => `<div class="rs-act__proj"><p><i style="--c:${PROJ[pr]}"></i>${pr}<em>${cs.length} ${cs.length === 1 ? 'commit' : 'commits'}</em></p>${cs.map(([h, m, t]) => `<span class="rs-act__c"><code>${h}</code><span>${esc(m)}</span><em>${t}</em></span>`).join('')}</div>`).join('')
        + `<div class="rs-act__sum"><b>AI summary of ${esc(w.n.split(' ')[0])}’s work</b><span><i>Did</i>${esc(w.s[0])}</span><span><i>How well</i>${esc(w.s[1])}</span><span><i>Improve</i>${esc(w.s[2])}</span></div>`;
    }

    const PLAY = [
      async (id) => {                        // 01: a project is made (name, GitHub, team, client), then its overview opens
        cls(proj, '');
        const name = proj.querySelector('.rs-proj__name'), repos = [...proj.querySelectorAll('.rs-proj__repo')], team = [...proj.querySelectorAll('.rs-proj__team i')], lines = [...proj.querySelectorAll('.rs-proj__line')];
        [...repos, ...team, ...lines].forEach((el) => el.classList.remove('is-on')); name.textContent = '';
        await wait(400);
        const text = name.dataset.type;
        for (let i = 1; i <= text.length && alive(id); i++) { name.textContent = text.slice(0, i); await wait(55); }
        if (!alive(id)) return; cls(proj, 's-gh'); await wait(500);
        if (!await each(id, repos, (r) => r.classList.add('is-on'), 320)) return;
        if (!await each(id, team, (t) => t.classList.add('is-on'), 200)) return;
        await wait(250); if (!alive(id)) return; cls(proj, 's-gh s-client');
        await wait(700); if (!alive(id)) return; cls(proj, 's-gh s-client s-press');
        await wait(300); if (!alive(id)) return; cls(proj, 's-ov');
        await wait(400);
        await each(id, lines, (l) => l.classList.add('is-on'), 450);
      },
      async (id) => {                        // 01: activity: everyone's count, then one person at a time with their projects and commits
        const people = [...act.querySelectorAll('.rs-act__people li')], n = act.querySelector('.rs-act__n'), detail = act.querySelector('.rs-act__detail');
        people.forEach((li) => { li.classList.remove('is-live', 'is-pick'); const em = li.querySelector('em[data-c]'); if (em) em.textContent = em.textContent.replace(/^\d+/, '0'); });
        n.textContent = '0'; detail.innerHTML = '';
        await wait(300);
        let live = 0;
        if (!await each(id, people.filter((li) => !li.classList.contains('is-idle')), (li) => {
          li.classList.add('is-live'); n.textContent = String(++live);
          const em = li.querySelector('em[data-c]'); const to = Number(em.dataset.c), rest = em.textContent.replace(/^\d+/, '');
          countTo({ set textContent(v) { em.textContent = v + rest; } }, 0, to, 500);
        }, 260)) return;
        for (let k = 0; alive(id); k = (k + 1) % WORK.length) {
          people.forEach((li, j) => li.classList.toggle('is-pick', j === k));
          detail.classList.add('is-out'); await wait(250); if (!alive(id)) return;
          detail.innerHTML = person(WORK[k]); detail.classList.remove('is-out');
          if (!await each(id, [...detail.querySelectorAll('.rs-act__c')], (c) => c.classList.add('is-on'), 280)) return;
          await wait(300); if (!alive(id)) return;
          detail.querySelector('.rs-act__sum').classList.add('is-on');
          await wait(2200);
        }
      },
      async (id) => {                        // 03: a ticket dragged straight from In progress to Done without code is flagged; the AI reads the real pushes
        const card = board.querySelector('[data-drag]'), cols = [...board.querySelectorAll('.rs-col')], hand = board.querySelector('.rs-cursor--board');
        cls(board, 's-new'); pct.textContent = '20';
        cols[1].insertBefore(card, cols[1].children[1]);
        hand.style.transition = 'none'; hand.style.opacity = '0';
        const at = (el) => { const s = board.getBoundingClientRect(), r = el.getBoundingClientRect(); return { x: r.left - s.left + r.width * 0.55, y: r.top - s.top + r.height * 0.35 }; };
        async function drag(col) {
          const first = card.getBoundingClientRect(), p0 = at(card);
          hand.style.transition = 'none'; hand.style.transform = `translate(${p0.x}px, ${p0.y}px)`; hand.style.opacity = '1';
          await wait(350); if (!alive(id)) return false;
          col.insertBefore(card, col.children[1]);
          const last = card.getBoundingClientRect(), p1 = at(card);
          card.animate([{ transform: `translate(${first.left - last.left}px, ${first.top - last.top}px) rotate(-2.5deg)`, boxShadow: '0 1.2em 2.4em -1em rgb(18 18 18 / .45)' }, { transform: 'none' }], { duration: 850, easing: 'cubic-bezier(.65, 0, .35, 1)' });
          hand.style.transition = 'transform .85s cubic-bezier(.65, 0, .35, 1)'; hand.style.transform = `translate(${p1.x}px, ${p1.y}px)`;
          await wait(900); return alive(id);
        }
        await wait(400); if (!alive(id)) return;
        if (!await drag(cols[3])) return;
        hand.style.opacity = '0';
        cls(board, 's-new s-push'); await wait(900); if (!alive(id)) return;
        cls(board, 's-new s-push s-read'); countTo(pct, 20, 70, 900);
        await wait(700); if (!alive(id)) return;
        cls(board, 's-new s-push s-read s-flag');
      },
      async (id) => {                        // 03: the client approves, then the invoice is paid
        cls(mil, ''); paid.textContent = '1,250'; rev.textContent = '5,000';
        cursor.style.transition = 'none'; cursor.style.opacity = '0';
        cursor.style.transform = `translate(${mil.clientWidth * 0.82}px, ${mil.clientHeight * 0.92}px)`;
        await wait(600); if (!alive(id)) return;
        const s = mil.getBoundingClientRect(), b = approve.getBoundingClientRect();
        cursor.style.transition = ''; cursor.style.opacity = '1';
        cursor.style.transform = `translate(${b.left - s.left + b.width * 0.55}px, ${b.top - s.top + b.height * 0.45}px)`;
        await wait(1200); if (!alive(id)) return;
        cls(mil, 's-press'); await wait(260); if (!alive(id)) return;
        cls(mil, 's-ok'); cursor.style.opacity = '0';
        await wait(800); if (!alive(id)) return;
        cls(mil, 's-ok s-paid'); countTo(paid, 1250, 6250); countTo(rev, 5000, 0);
      },
      async (id) => {                        // 04: finance: the numbers count up, the months grow, a payment lands
        cls(fin, '');
        const nums = [...fin.querySelectorAll('.rs-fin__stats i[data-to]')];
        nums.forEach((el) => { el.textContent = '0'; });
        await wait(300); if (!alive(id)) return;
        cls(fin, 's-in');
        nums.forEach((el) => countTo(el, 0, Number(el.dataset.to) - (el.dataset.to === '18450' ? 5000 : 0), 1100));
        await wait(1900); if (!alive(id)) return;
        cls(fin, 's-in s-paid'); countTo(nums[0], 13450, 18450, 900); countTo(nums[2], 11250, 6250, 900);
      },
      async (id) => {                        // 05: the call goes on, each action item becomes a suggested ticket with its owner, approved, assigned
        cls(call, '');
        const tiles = [...call.querySelectorAll('.rs-call__tile')], sugs = [...call.querySelectorAll('.rs-sug')], t = call.querySelector('.rs-call__t'), n = call.querySelector('.rs-call__n');
        sugs.forEach((x) => x.classList.remove('is-on', 'is-done')); n.textContent = '0 suggested';
        let sec_ = 724; const clock = setInterval(() => { if (!alive(id)) return clearInterval(clock); sec_ += 1; t.textContent = `${Math.floor(sec_ / 60)}:${String(sec_ % 60).padStart(2, '0')}`; }, 1000);
        const talk = [2, 3, 1];                  // Noah, Mia, James each take something on
        for (let k = 0; k < sugs.length && alive(id); k++) {
          tiles.forEach((x, i) => x.classList.toggle('is-talk', i === talk[k]));
          await wait(650); if (!alive(id)) return;
          sugs[k].classList.add('is-on'); n.textContent = `${k + 1} suggested`;
          await wait(350);
        }
        if (!alive(id)) return; tiles.forEach((x) => x.classList.remove('is-talk'));
        cls(call, 's-make'); await wait(800); if (!alive(id)) return;
        cls(call, 's-make s-press'); await wait(250); if (!alive(id)) return;
        cls(call, 's-make');
        if (!await each(id, sugs, (x) => x.classList.add('is-done'), 260)) return;
        cls(call, 's-done');
      },
      async (id) => {                        // 06: recording: the face talks over the code, the clock runs, then the link and the comments
        cls(vid, 's-talk');
        const clock = vid.querySelector('.rs-vid__clock'), views = vid.querySelector('.rs-vid__views'), cs = [...vid.querySelectorAll('.rs-vid__c')], lines = [...vid.querySelectorAll('.rs-vid__code pre span')];
        cs.forEach((c) => c.classList.remove('is-on')); views.textContent = '0';
        const hot = [1, 2, 3, 4, 4, 6];
        for (let k = 0; k < 24 && alive(id); k++) {
          const secs = k * 4; clock.textContent = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
          const h = hot[Math.floor(k / 4)]; lines.forEach((l, i) => l.classList.toggle('is-hot', i === h));
          await wait(160);
        }
        if (!alive(id)) return; lines.forEach((l) => l.classList.remove('is-hot')); clock.textContent = '1:36';
        cls(vid, 's-sent'); await wait(800); if (!alive(id)) return;
        countTo(views, 0, 12, 1400);
        if (!await each(id, cs, (c) => c.classList.add('is-on'), 700)) return;
        cls(vid, 's-sent s-ai');
      },
      async (id) => {                        // 07: notes: typed, then locked and sealed
        cls(notes, '');
        const t = notes.querySelector('.rs-notes__t'), c = notes.querySelector('.rs-notes__cipher'), text = t.dataset.type;
        t.textContent = ''; c.textContent = '';
        await wait(300);
        for (let i = 1; i <= text.length && alive(id); i += 2) { t.textContent = text.slice(0, i); await wait(18); }
        if (!alive(id)) return; t.textContent = text; await wait(600);
        cls(notes, 's-press'); await wait(250); if (!alive(id)) return;
        cls(notes, 's-sealed');
        const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
        for (let k = 0; k < 14 && alive(id); k++) { let out = ''; for (let j = 0; j < 96; j++) out += ABC[(Math.random() * 64) | 0]; c.textContent = out; await wait(90); }
      },
      async (id) => {                        // 08: the protections on, every running program checked, every repo scanned
        const sws = [...sec.querySelectorAll('.rs-sw')], procs = [...sec.querySelectorAll('.rs-scan__procs li')], repos = [...sec.querySelectorAll('.rs-scan__repos li')];
        const [np, nr] = [...sec.querySelectorAll('.rs-scan__n')];
        sws.forEach((w) => w.classList.remove('is-on'));
        [...procs, ...repos].forEach((li) => { li.classList.remove('is-scan', 'is-done'); const b = li.querySelector('b'); b.textContent = ''; const bar = li.querySelector('s'); if (bar) bar.style.width = '0%'; });
        np.textContent = '0 of 7 checked'; nr.textContent = '0 of 4 scanned';
        await wait(250);
        if (!await each(id, sws, (w) => w.classList.add('is-on'), 180)) return;
        for (let k = 0; k < procs.length && alive(id); k++) {
          const li = procs[k]; li.classList.add('is-scan'); li.querySelector('b').textContent = 'Checking…';
          await wait(230); if (!alive(id)) return;
          li.classList.remove('is-scan'); li.classList.add('is-done');
          li.querySelector('b').textContent = li.classList.contains('bad') ? 'Stopped' : 'Safe';
          np.textContent = `${k + 1} of 7 checked`;
        }
        for (let k = 0; k < repos.length && alive(id); k++) {
          const li = repos[k], bar = li.querySelector('s'), b = li.querySelector('b');
          li.classList.add('is-scan'); b.textContent = 'Scanning…';
          for (let f = 0; f <= 100 && alive(id); f += 20) { bar.style.width = f + '%'; await wait(55); }
          if (!alive(id)) return;
          li.classList.remove('is-scan'); li.classList.add('is-done');
          b.textContent = li.classList.contains('bad') ? 'Malicious · blocked before it ran' : 'Safe';
          nr.textContent = `${k + 1} of 4 scanned`;
        }
      },
    ];

    function go(i) {
      run += 1;
      app.dataset.scene = String(i);
      scenes.forEach((sc) => sc.classList.toggle('is-on', sc.dataset.for.split(' ').includes(String(i))));
      const TAB = ['board', 'activity', 'board', 'milestones', 'finance', 'meetings', 'videos', 'notes', 'security'];
      app.querySelectorAll('[data-tab]').forEach((t) => t.classList.toggle('is-active', t.dataset.tab === TAB[i]));
      PLAY[i] && PLAY[i](run);
    }
    if (reduced) {
      // no motion: the board as it ends, with the checks done
      app.dataset.scene = '2'; scenes[2].classList.add('is-on'); board.querySelector('[data-tab]'); cls(board, 's-new s-push s-read s-flag'); pct.textContent = '70';
    } else {
      story.addEventListener('rs:step', (e) => go(e.detail));
      if (story.dataset.step) go(Number(story.dataset.step));   // the first step was announced before this script loaded
    }
  }

  // ---------------------------------------------------------------- encryption: a message locked on a laptop, carried as noise, opened only on a teammate's phone
  const vault = document.querySelector('.rs-vault');
  const e2e = vault && vault.querySelector('.rs-e2e');
  if (e2e) {
    const q = (sel) => e2e.querySelector(sel);
    const row = q('.rs-e2e__row'), pkt = q('.rs-e2e__pkt'), pIcon = pkt.querySelector('span'), pCode = pkt.querySelector('code');
    const say = q('.rs-e2e__say'), who = q('.rs-e2e__who');
    const lapT = q('.rs-e2e__v--chat .rs-e2e__t'), outC = q('.rs-e2e__out code'), stored = q('.rs-e2e__new');
    const phT = q('.rs-e2e__pv .rs-e2e__t'), spyC = q('.rs-e2e__spy code'), lootC = q('.rs-e2e__loot code');
    const pw = q('.rs-e2e__pw'), box = q('.rs-e2e__box'), chats = [...e2e.querySelectorAll('.rs-e2e__chats li')];
    const parts = { me: q('.rs-e2e__col--me'), srv: q('.rs-e2e__col--srv'), them: q('.rs-e2e__col--them'), wa: q('.rs-e2e__wire--a'), wb: q('.rs-e2e__wire--b') };
    const sees = { me: q('[data-k="me"]'), srv: q('[data-k="srv"]'), them: q('[data-k="them"]') };
    const MSG = 'Stripe live keys are in the vault. Launch call 3 Feb, 4pm.';
    const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    const noise = (n) => { let o = ''; for (let j = 0; j < n; j++) o += ABC[(Math.random() * 64) | 0]; return o; };
    const CIPHER = outC.textContent.trim();
    const SAY = ['James writes in #checkout-launch', 'The locked message crosses the internet', 'It reaches RepoSentry’s server', 'Noah’s phone opens it', 'James signs in', 'Someone breaks into the database', 'James signs in on a new phone'];
    const DIM = [['srv', 'them', 'wa', 'wb'], ['them', 'wb'], ['them', 'wb'], [], ['them', 'wb'], [], ['them', 'wb']];
    let run = 0;
    const alive = (id) => id === run;
    const on = (...c) => e2e.classList.add(...c), off = (...c) => e2e.classList.remove(...c);
    const see = (k, kind, text) => { sees[k].className = 'rs-e2e__sees ' + kind; sees[k].textContent = text; };
    // where the packet sits: a point along a wire, as a share of the row (works whichever way the wires run)
    const pt = (wire, f) => {
      const r = wire.firstElementChild.getBoundingClientRect(), R = row.getBoundingClientRect(), flat = r.width >= r.height;
      const x = flat ? r.left + r.width * f : r.left + r.width / 2, y = flat ? r.top + r.height / 2 : r.top + r.height * f;
      return [((x - R.left) / R.width * 100).toFixed(2) + '%', ((y - R.top) / R.height * 100).toFixed(2) + '%'];
    };
    const AT = { me: [parts.wa, 0.08], wa: [parts.wa, 0.5], srv: [parts.wa, 0.92], out: [parts.wb, 0.08], wb: [parts.wb, 0.5], them: [parts.wb, 0.92] };
    const put = (at) => { const [x, y] = pt(...AT[at]); pkt.style.left = x; pkt.style.top = y; };
    const place = (at, show = true) => { pkt.style.transition = 'none'; put(at); pkt.classList.toggle('is-on', show); void pkt.offsetWidth; pkt.style.transition = ''; };
    const fly = async (id, at, ms = 1150) => { if (!alive(id)) return false; put(at); await wait(ms); return alive(id); };
    const typeIn = async (id, el, text, ms = 30) => { for (let k = 1; k <= text.length && alive(id); k++) { el.textContent = text.slice(0, k); await wait(ms); } return alive(id); };
    const shuffle = async (id, el, n, times, ms = 70) => { for (let k = 0; k < times && alive(id); k++) { el.textContent = noise(n); await wait(ms); } return alive(id); };
    const reveal = async (id, el, text, ms = 28) => { for (let k = 0; k <= text.length && alive(id); k += 2) { el.textContent = text.slice(0, k) + noise(text.length - k); await wait(ms); } if (alive(id)) el.textContent = text; return alive(id); };

    // each step starts from the state the one before it left behind, so scrolling back and forth always makes sense
    function base(i) {
      e2e.className = 'rs-e2e';
      e2e.dataset.scene = String(i);
      e2e.dataset.view = i === 4 ? 'in' : i === 6 ? 'new' : 'chat';
      Object.entries(parts).forEach(([k, el]) => { el.classList.remove('is-live', 'is-back'); el.classList.toggle('is-dim', DIM[i].includes(k)); });
      say.textContent = SAY[i];
      who.textContent = i === 6 ? 'James’s new phone' : 'James’s laptop';
      lapT.textContent = i === 0 ? '' : MSG;
      outC.textContent = CIPHER; stored.textContent = CIPHER; phT.textContent = MSG;
      pw.textContent = ''; box.textContent = '🔒 Your key, locked'; chats.forEach((li) => li.classList.remove('is-on'));
      pkt.className = 'rs-e2e__pkt'; pIcon.textContent = '🔒'; pCode.textContent = CIPHER.slice(0, 8);
      if (i >= 1) on('s-lock');
      if (i >= 3) on('s-stored');
      if (i === 5) on('s-open');
      if (i === 6) on('s-newdev');
      see('me', 'ok', i === 4 ? 'Keeps the key' : 'Reads the message');
      see('srv', i >= 3 ? 'noise' : 'idle', i >= 3 ? 'Sees only noise' : 'Nothing yet');
      see('them', i === 5 ? 'ok' : 'idle', i === 5 ? 'Reads the message' : 'Nothing yet');
    }

    const PLAY = [
      async (id) => {                        // 01: typed, locked, and what leaves the laptop is noise
        await wait(350);
        if (!await typeIn(id, lapT, MSG)) return;
        await wait(400); if (!alive(id)) return;
        on('s-press'); await wait(200); if (!alive(id)) return; off('s-press'); on('s-lock');
        if (!await shuffle(id, outC, CIPHER.length, 12)) return;
        outC.textContent = CIPHER; place('me');
      },
      async (id) => {                        // 02: on the wire; the café Wi-Fi only ever sees noise
        place('me'); parts.wa.classList.add('is-live');
        await wait(350);
        if (!await fly(id, 'wa')) return;
        on('s-spy');
        while (alive(id)) { spyC.textContent = noise(4) + '…' + noise(4); await wait(110); }
      },
      async (id) => {                        // 03: stored on the server, and staff can't open it
        place('wa'); parts.wa.classList.add('is-live');
        await wait(250);
        if (!await fly(id, 'srv', 900)) return;
        pkt.classList.remove('is-on'); parts.wa.classList.remove('is-live'); on('s-stored');
        if (!await shuffle(id, stored, 16, 8)) return;
        stored.textContent = CIPHER; see('srv', 'noise', 'Sees only noise');
        await wait(700); if (!alive(id)) return;
        on('s-try'); await wait(800); if (!alive(id)) return;
        on('s-tap'); await wait(220); if (!alive(id)) return;
        off('s-tap'); on('s-deny');
      },
      async (id) => {                        // 04: delivered; the lock screen says only "New message"; the phone opens it
        phT.textContent = CIPHER;
        place('out'); parts.wb.classList.add('is-live');
        await wait(300);
        if (!await fly(id, 'them')) return;
        pkt.classList.remove('is-on'); parts.wb.classList.remove('is-live');
        on('s-ping'); await wait(1300); if (!alive(id)) return;
        on('s-open'); await wait(600); if (!alive(id)) return;
        if (!await reveal(id, phT, MSG)) return;
        see('them', 'ok', 'Reads the message');
      },
      async (id) => {                        // 05: the password becomes a proof (sent) and a key (kept)
        await wait(300);
        for (let k = 1; k <= 12 && alive(id); k++) { pw.textContent = '•'.repeat(k); await wait(70); }
        if (!alive(id)) return;
        await wait(350); on('s-split'); await wait(700); if (!alive(id)) return;
        pkt.classList.add('is-proof'); pIcon.textContent = '✓'; pCode.textContent = 'proof';
        place('me'); parts.wa.classList.add('is-live'); on('s-gone');
        await wait(250);
        if (!await fly(id, 'srv', 1400)) return;
        pkt.classList.remove('is-on'); parts.wa.classList.remove('is-live');
        on('s-auth'); see('srv', 'proof', 'Gets a proof, never the password');
      },
      async (id) => {                        // 06: the database is copied, and it is all noise
        await wait(400); if (!alive(id)) return;
        on('s-atk'); see('srv', 'noise', 'Leaks only noise');
        while (alive(id)) { lootC.textContent = noise(4) + '…' + noise(4) + ' · ' + noise(4) + '…' + noise(4); await wait(120); }
      },
      async (id) => {                        // 07: a new phone gets the locked key and opens it with the password
        await wait(700); if (!alive(id)) return;
        pIcon.textContent = '🔒'; pCode.textContent = 'your key';
        place('srv'); parts.wa.classList.add('is-live', 'is-back');
        await wait(300);
        if (!await fly(id, 'me', 1300)) return;
        pkt.classList.remove('is-on'); parts.wa.classList.remove('is-live', 'is-back');
        on('s-got'); await wait(900); if (!alive(id)) return;
        box.textContent = '🔓 Opened with your password'; on('s-unlock');
        await wait(500);
        for (const li of chats) { if (!alive(id)) return; li.classList.add('is-on'); await wait(260); }
        see('me', 'ok', 'Opens every chat');
      },
    ];

    function go(i) { run += 1; base(i); PLAY[i] && PLAY[i](run); }

    // it plays by itself. On a wide screen it holds the page the first time it fills the screen, until all the steps have
    // played (Skip, scrolling up or Esc lets go early); then the page moves on and it keeps looping while it's in view
    const steps = [...vault.querySelectorAll('.rs-step')], bars = [...vault.querySelectorAll('.rs-vault__bar button')];
    const skip = vault.querySelector('.rs-vault__skip');
    const HOLD = [8000, 6500, 8000, 8500, 8500, 7000, 9000];
    const wide = matchMedia('(min-width: 900px)');
    let cur = 0, held = 0, last = 0, inView = false, started = false, locked = false, lockedOnce = false, prevTop = Infinity;
    function show(i) {
      cur = i; held = 0;
      steps.forEach((el, n) => { el.classList.toggle('is-on', n === i); el.classList.toggle('is-past', n < i); });
      bars.forEach((b, n) => { b.style.setProperty('--f', n < i ? 1 : 0); b.setAttribute('aria-selected', String(n === i)); });
      go(i);
    }
    const top = () => vault.getBoundingClientRect().top + scrollY;
    function lock() {
      locked = lockedOnce = true; vault.classList.add('is-locked');
      const l = window.__rsLenis;
      if (l) l.scrollTo(top(), { duration: 0.45, lock: true, force: true, onComplete: () => { if (locked) l.stop(); } });
      else { scrollTo(0, top()); document.documentElement.style.overflow = 'hidden'; }
      show(0);
    }
    function unlock(onward) {
      if (!locked) return;
      locked = false; vault.classList.remove('is-locked');
      const l = window.__rsLenis;
      if (l) l.start(); else document.documentElement.style.overflow = '';
      const next = vault.nextElementSibling;
      if (onward && next) { if (l) l.scrollTo(next, { duration: 1 }); else next.scrollIntoView({ behavior: 'smooth' }); }
    }
    if (!reduced) {
      base(0);
      bars.forEach((b, n) => b.addEventListener('click', () => show(n)));
      skip.addEventListener('click', () => unlock(true));
      addEventListener('wheel', (e) => { if (locked && e.deltaY < -4) unlock(false); }, { passive: true });
      addEventListener('keydown', (e) => { if (locked && ['Escape', 'ArrowUp', 'PageUp', 'Home'].includes(e.key)) unlock(false); });
      let y0 = 0;
      addEventListener('touchstart', (e) => { y0 = e.touches[0].clientY; }, { passive: true });
      addEventListener('touchmove', (e) => { if (locked && e.touches[0].clientY - y0 > 24) unlock(false); }, { passive: true });
      // back on screen: the step starts again, so its animation is seen from the start
      seen(vault.querySelector('.rs-story__grid'), (v) => { if (v && !inView && !locked) show(started ? cur : 0); started = started || v; inView = v; }, { threshold: 0.35 });
      const tick = (t) => {
        const dt = last ? Math.min(t - last, 100) : 0; last = t;
        // the first time it comes up from below and fills the screen, the page holds here
        const r = vault.getBoundingClientRect();
        if (!lockedOnce && wide.matches && prevTop > 90 && r.top <= 90 && r.top > -160 && r.height <= innerHeight + 60) lock();
        prevTop = r.top;
        if ((inView || locked) && !document.hidden) {
          held += dt;
          bars[cur].style.setProperty('--f', Math.min(1, held / HOLD[cur]).toFixed(3));
          if (held >= HOLD[cur]) {
            if (locked && cur === steps.length - 1) { unlock(false); bars[cur].style.setProperty('--f', 1); held = HOLD[cur]; }
            else show((cur + 1) % steps.length);
          }
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }

  // ---------------------------------------------------------------- the stack: each app struck out, the total, then the one app
  const stack = document.querySelector('.rs-stack');
  if (stack) {
    const cards = [...stack.querySelectorAll('.rs-kill li')];
    const priced = cards.filter((li) => li.dataset.price);
    const $ = (id) => document.getElementById(id);
    const money = (v) => v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const ours = (n) => 10 + Math.max(0, n - 5) * 3;
    let team = 5, played = false;
    function count(el, from, to) {
      if (reduced) { el.textContent = money(to); return; }
      const t0 = performance.now(), d = 600;
      const f = (t) => { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3); el.textContent = money(Math.round((from + (to - from) * e) * 100) / 100); if (k < 1) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    }
    const total = (n) => Math.round(priced.reduce((t, li) => t + parseFloat(li.dataset.price) * n, 0) * 100) / 100;
    function prices(n) {
      priced.forEach((li) => { li.querySelector('.rs-kill__cost').textContent = `$${money(Math.round(parseFloat(li.dataset.price) * n * 100) / 100)}/mo`; });
      $('bill-team').textContent = `${n} people`;
      $('bill-new').textContent = String(ours(n));
      $('bill-old2').textContent = money(total(n));
      $('bill-per').textContent = n <= 5 ? 'for 5 people. Each extra person is just $3 a month.' : `for ${n} people: $10 for the first 5, then $3 for each of the other ${n - 5}.`;
      stack.querySelectorAll('[data-team]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.team) === n)));
    }
    stack.querySelectorAll('[data-team]').forEach((b) => b.addEventListener('click', () => {
      const n = Number(b.dataset.team), from = total(team); team = n; prices(n); count($('bill-old'), from, total(n));
    }));
    prices(team);
    async function play() {
      if (played) return; played = true;
      if (reduced) { cards.forEach((li) => li.classList.add('is-cut')); stack.classList.add('is-sum', 'is-one'); return; }
      let run = 0; $('bill-old').textContent = '0.00';
      for (const li of cards) {
        li.classList.add('is-cut');
        if (li.dataset.price) { const add = Math.round(parseFloat(li.dataset.price) * team * 100) / 100; count($('bill-old'), run, run + add); run = Math.round((run + add) * 100) / 100; }
        await wait(420);
      }
      await wait(250); stack.classList.add('is-sum');
      await wait(500); stack.classList.add('is-one');
    }
    seen(stack.querySelector('.rs-kill'), (v) => { if (v) play(); }, { threshold: 0.4 });
  }
})();
