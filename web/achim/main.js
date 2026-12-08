(() => {
  const rm = matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // 머리말 아래 줄
  const top = $('#top');
  const onTop = () => top.classList.toggle('scrolled', scrollY > 8);

  // 숨은 탭이면 반복 움직임 멈춤
  document.addEventListener('visibilitychange', () => document.body.classList.toggle('paused', document.hidden));

  // 등장: .rv(올라오기), .pl(선 긋기), .vw(체크 그리기)
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add('in'); io.unobserve(el);
    setTimeout(() => el.classList.add('settled'), 1400); // 순서 지연 풀기 (hover가 늦지 않게)
  }), { rootMargin: '0px 0px -12% 0px' });
  $$('.rv, .pl, .vw').forEach((el) => io.observe(el));

  // 07:00 → 09:00 시간 선: 스크롤에 따라 그려지고 되돌리면 지워짐
  const steps = $('.steps'), items = $$('.steps li'), photos = $$('.time-photo img');
  let lastK = -1, lastN = -1;
  const drawTime = () => {
    const r = steps.getBoundingClientRect();
    const k = Math.min(1, Math.max(0, (innerHeight * 0.62 - r.top) / r.height));
    if (Math.abs(k - lastK) < 0.004) return;
    lastK = k;
    steps.style.setProperty('--k', k.toFixed(3));
    let cur = 0;
    items.forEach((li, i) => {
      const on = li.offsetTop / r.height <= k + 0.001;
      li.classList.toggle('on', on);
      if (on) cur = i;
    });
    const n = +items[cur].dataset.n;
    if (n !== lastN) { lastN = n; photos.forEach((p) => p.classList.toggle('on', +p.dataset.n === n)); }
  };

  // 스크롤 한 번에 한 번만 그림
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { ticking = false; onTop(); if (!rm.matches) drawTime(); });
  }, { passive: true });

  // 길게 눌러 닦기
  const pane = $('#pane'), wipe = $('#wipe'), hold = $('#hold');
  let p = 0, holding = false, running = false, last = 0;
  const setP = (v) => { p = v; pane.style.setProperty('--p', p.toFixed(3)); };
  const finish = () => { setP(1); pane.classList.add('done'); wipe.classList.add('done'); holding = false; };
  const loop = (t) => {
    const dt = (t - last) / 1000; last = t;
    if (holding) setP(Math.min(1, p + dt / 1.4));       // 1.4초 누르면 끝
    else setP(Math.max(0, p - dt / 2.2 * (0.4 + p)));    // 떼면 천천히 다시 흐려짐
    if (p >= 1) { finish(); running = false; return; }
    if (!holding && p <= 0) { running = false; return; }
    requestAnimationFrame(loop);
  };
  const start = (e) => {
    if (wipe.classList.contains('done')) return;
    if (e) e.preventDefault();
    if (rm.matches) return finish();
    holding = true;
    if (!running) { running = true; last = performance.now(); requestAnimationFrame(loop); }
  };
  const stop = () => { holding = false; };
  hold.addEventListener('pointerdown', start);
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => hold.addEventListener(ev, stop));
  hold.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) start(e); });
  hold.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') stop(); });
  hold.addEventListener('contextmenu', (e) => e.preventDefault());

  // 비용 숫자: 0에서 20까지
  const count = $('#count');
  const cio = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return; cio.disconnect();
    if (rm.matches) return;
    const t0 = performance.now();
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / 1100), eased = 1 - Math.pow(1 - k, 3);
      count.textContent = Math.round(20 * eased);
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, { threshold: 0.6 });
  count.textContent = rm.matches ? '20' : '0';
  cio.observe(count);

  // 청소 사례: 넓이로 고르기
  const btns = $$('.filter button');
  btns.forEach((b) => b.addEventListener('click', () => {
    btns.forEach((x) => x.setAttribute('aria-pressed', x === b));
    $$('.case').forEach((c) => {
      c.hidden = !(b.dataset.size === 'all' || c.dataset.size === b.dataset.size);
      c.classList.add('in', 'settled');
    });
  }));

  // 견적: 고르면 예상 비용. 연결된 곳이 없어 아무것도 보내지 않는다.
  const form = $('#quote');
  const P = [[20, 34, 46, 68], [24, 40, 55, 82], [32, 54, 72, null], [null, null, null, null]];
  const out = $('#estimate'), help = $('#quote-help');
  const v = (n) => +form.querySelector(`input[name="${n}"]:checked`).value;
  const show = () => { const won = P[v('size')][v('freq')]; out.textContent = won ? `${won}만 원부터` : '방문해서 견적'; };
  form.addEventListener('change', show); show();
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = $('#email'), agree = $('#agree');
    const ok = email.checkValidity(); email.toggleAttribute('aria-invalid', !ok);
    if (!ok) { help.textContent = '이메일 주소를 확인해 주세요. name@company.com 처럼 적어 주세요.'; email.focus(); return; }
    if (!agree.checked) { help.textContent = '이메일을 받으려면 동의가 필요합니다.'; agree.focus(); return; }
    if (!form.dataset.endpoint) help.textContent = '가상 샘플이라 아무것도 전송되지 않았습니다. 실제 사이트에서는 이 자리에서 견적 요청이 접수됩니다.';
  });

  // 움직임 줄이기: 켜면 모두 끝난 상태, 끄면 다시 스크롤에 맡김
  const pin = () => {
    $$('.rv, .pl, .vw').forEach((el) => el.classList.add('in', 'settled'));
    steps.style.setProperty('--k', 1); items.forEach((li) => li.classList.add('on'));
    photos.forEach((ph) => ph.classList.toggle('on', ph.dataset.n === '4'));
    count.textContent = '20';
    if (holding || p > 0) finish();
  };
  const unpin = () => { lastK = -1; lastN = -1; drawTime(); };
  rm.addEventListener('change', (e) => (e.matches ? pin() : unpin()));
  if (rm.matches) pin(); else drawTime();
  onTop();
})();
