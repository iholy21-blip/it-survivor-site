(() => {
  const rm = matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // 휴대폰 메뉴: 열면 첫 항목에 초점, 항목을 누르거나 Esc면 닫힘
  const burger = $('#burger'), mnav = $('#mnav');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    mnav.classList.toggle('open', open);
    document.documentElement.classList.toggle('menu-open', open);
    if (open) $('a', mnav).focus();
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  mnav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && mnav.classList.contains('open')) { setMenu(false); burger.focus(); } });
  matchMedia('(min-width: 961px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  // 스크롤 등장: 움직임 줄이기가 아니면 html.motion을 켜고, 화면 90% 선 위로 올라온 제목·사진에 .in
  // (지나쳐 버린 것도 함께 켜서, 메뉴로 건너뛰어도 덮개가 남지 않음)
  const pend = new Set();
  const reveal = () => pend.forEach((el) => { if (el.getBoundingClientRect().top < innerHeight * 0.9) { el.classList.add('in'); pend.delete(el); } });
  if (!rm.matches) {
    document.documentElement.classList.add('motion');
    $$('main h2').forEach((h) => { h.innerHTML = h.innerHTML.split(/<br\s*\/?>/i).map((t, i) => `<span class="ml" style="--l:${i}"><span>${t}</span></span>`).join(''); });
    $$('main h2, .cov').forEach((el) => pend.add(el));
  }

  // 진해지는 문장: 단어로 나눠 스크롤한 만큼 진하게
  const say = $('#say');
  say.innerHTML = say.textContent.trim().split(/\s+/).map((w) => `<span class="wd">${w}</span>`).join(' ');
  const words = $$('.wd', say);
  const drawSay = () => {
    const r = say.getBoundingClientRect();
    const p = (innerHeight * 0.8 - r.top) / (r.height + innerHeight * 0.35);
    const n = Math.round(Math.min(1, Math.max(0, p)) * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < n));
  };

  // 견적서: 줄이 화면 60% 위로 올라오면 채워짐, 되돌리면 다시 비워짐
  const paper = $('#paper'), rows = $$('.rows li:not(.vague)', paper), cnt = $('#cnt'), bar = $('#bar');
  let lastOn = -1;
  const drawSheet = () => {
    const line = innerHeight * 0.6;
    let on = 0;
    rows.forEach((li) => { const v = li.getBoundingClientRect().top < line; li.classList.toggle('on', v); on += v; });
    paper.classList.toggle('started', paper.getBoundingClientRect().top < line);
    if (on === lastOn) return;
    lastOn = on; cnt.textContent = on; bar.style.width = `${(on / rows.length) * 100}%`;
  };

  // 평면도: 문장보다 조금 먼저 그려짐
  const plan = $('#plan');
  let lastD = -1;
  const drawPlan = () => {
    const r = say.getBoundingClientRect();
    const d = Math.min(1, Math.max(0, (innerHeight * 1.0 - r.top) / (r.height + innerHeight * 0.3)) * 1.3);
    if (Math.abs(d - lastD) < 0.004) return;
    lastD = d; plan.style.setProperty('--d', d.toFixed(3));
  };

  // 첫 화면: 내리면 둥근 사진이 화면 끝까지 넓어짐
  const heroBox = $('#heroBox'), heroWrap = $('#heroWrap');
  let lastHK = -1;
  const setGutter = () => {
    const pad = parseFloat(getComputedStyle(heroWrap).paddingLeft);
    heroBox.style.setProperty('--g', (heroWrap.getBoundingClientRect().left + pad).toFixed(1));
  };
  const drawHero = () => {
    const k = Math.min(1, Math.max(0, scrollY / (innerHeight * 0.6)));
    if (Math.abs(k - lastHK) < 0.004) return;
    lastHK = k; heroBox.style.setProperty('--k', k.toFixed(3));
  };

  let ticking = false;
  const tick = () => { ticking = false; if (!rm.matches) { reveal(); drawHero(); drawSay(); drawPlan(); drawSheet(); } };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(tick); } }, { passive: true });
  addEventListener('resize', () => { setGutter(); lastHK = -1; tick(); });
  setGutter();

  // 숫자 카드: 0에서 올라감
  const cus = $$('.cu');
  if (!rm.matches) cus.forEach((c) => { c.textContent = '0.0'; });
  const cio = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return; cio.disconnect();
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / 1300), eased = 1 - Math.pow(1 - k, 3);
      cus.forEach((c) => { c.textContent = (+c.dataset.to * eased).toFixed(1); });
      if (k < 1) requestAnimationFrame(step);
    };
    if (rm.matches) cus.forEach((c) => { c.textContent = c.dataset.to; }); else requestAnimationFrame(step);
  }, { threshold: 0.5 });
  cio.observe($('#cards'));

  // 끌어내려 타일 걷기: 끈 만큼 걷히고, 절반 못 가서 놓으면 다시 덮임
  const peel = $('#peel'), peelGrid = $('#peelGrid'), grab = $('#grab'), again = $('#again');
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  let p = 0, target = 0, raf = 0, last = 0, drag = null;
  const setP = (v) => { p = v; peel.style.setProperty('--p', p.toFixed(3)); peel.classList.toggle('half', p > 0.5); };
  const finish = () => { setP(1); peel.classList.add('done'); peelGrid.classList.add('done'); again.hidden = false; };
  const ease = (t) => {
    const dt = Math.max(0, t - last) / 1000; last = t;      // 첫 프레임 시각이 앞설 수 있음
    setP(p + (target - p) * Math.min(1, dt * 7));
    if (Math.abs(target - p) > 0.002) { raf = requestAnimationFrame(ease); return; }
    raf = 0; setP(target); if (target === 1) finish();
  };
  const animateTo = (v) => {
    target = v;
    if (rm.matches) { setP(v); if (v === 1) finish(); return; }
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(ease); }
  };
  grab.addEventListener('pointerdown', (e) => {
    if (peel.classList.contains('done')) return;
    e.preventDefault(); grab.setPointerCapture(e.pointerId);
    cancelAnimationFrame(raf); raf = 0;
    drag = { y: e.clientY, p, h: peel.getBoundingClientRect().height };
  });
  grab.addEventListener('pointermove', (e) => {
    if (!drag) return;
    setP(clamp01(drag.p + (e.clientY - drag.y) / drag.h));
    if (p > 0.97) { drag = null; animateTo(1); }
  });
  const release = () => { if (!drag) return; drag = null; animateTo(p > 0.5 ? 1 : 0); };
  grab.addEventListener('pointerup', release);
  grab.addEventListener('pointercancel', release);
  grab.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); animateTo(clamp01(Math.round(target * 4 + 1) / 4)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); animateTo(clamp01(Math.round(target * 4 - 1) / 4)); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); animateTo(1); }
  });
  again.addEventListener('click', () => {
    peel.classList.remove('done'); peelGrid.classList.remove('done'); again.hidden = true;
    animateTo(0); grab.focus();
  });

  // 예산: 고른 곳에 따라 어림 구간 (만 원). 출처는 인테리어_자료정리.md 1-1
  const tips = {
    '도배': '벽이 울퉁불퉁한지 시공 전에 같이 봅니다.',
    '바닥': '바닥이 평평한지 재고, 가구가 기울 수 있으면 먼저 말합니다.',
    '조명·전기': '콘센트와 스위치 위치를 가구 배치 위에 표시합니다.',
    '욕실 1칸': '방수 방식, 배수 경사, 문턱 높이를 적습니다.',
    '주방': '서랍과 여닫이 수, 가전 자리, 콘센트를 정합니다.',
    '중문': '신발장 문, 현관 폭과 겹치는지 봅니다.'
  };
  const DOOR = [62, 250];
  const range = (s) => {
    const wet = s.includes('욕실 1칸') + s.includes('주방');
    if (wet === 2) return [1500, 2500];
    if (wet === 1) return [1000, 2500];
    if (s.includes('바닥')) return [500, 1200];
    if (s.includes('도배') || s.includes('조명·전기')) return [100, 800];
    return null; // 중문만 또는 아무것도 없음
  };
  console.assert(range(['도배'])[1] === 800 && range(['바닥', '주방'])[0] === 1000
    && range(['주방', '욕실 1칸'])[0] === 1500 && range(['중문']) === null, 'budget range');
  const won = ([a, b]) => `${a.toLocaleString('ko-KR')}만~${b.toLocaleString('ko-KR')}만 원`;

  const big = $('#won'), extra = $('#extra'), tipsEl = $('#tips'), warn = $('#warn'), scope = $('#scope');
  const calc = (animate) => {
    const s = $$('#pick input:checked').map((i) => i.value);
    const r = range(s), door = s.includes('중문');
    big.classList.toggle('empty', !s.length);
    big.innerHTML = s.length ? won(r || DOOR).replace(/([\d,]+만( 원)?)/g, '<span class="nw">$1</span>') : '고칠 곳을 고르면 여기에 나옵니다.';
    extra.textContent = r && door ? `+ 중문 ${won(DOOR)} 별도` : '';
    tipsEl.innerHTML = s.map((x) => `<li><b>${x}</b>${tips[x]}</li>`).join('');
    warn.hidden = !(r && r[1] > 1500);
    scope.value = s.join(', ');
    if (animate && !rm.matches) { big.classList.remove('flip'); void big.offsetWidth; big.classList.add('flip'); }
  };
  $('#pick').addEventListener('change', () => calc(true));
  calc(false);

  // 상담 신청: 연결된 곳이 없어 아무것도 보내지 않는다
  const form = $('#form'), help = $('#help');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    for (const [id, msg] of [['area', '지역을 적어 주세요. 예: 마포구'], ['size', '평수를 적어 주세요. 예: 24평']]) {
      const el = $('#' + id), ok = el.value.trim() !== '';
      el.toggleAttribute('aria-invalid', !ok);
      if (!ok) { help.textContent = msg; el.focus(); return; }
    }
    const tel = $('#tel'), telOk = /^[0-9-]{9,13}$/.test(tel.value.trim());
    tel.toggleAttribute('aria-invalid', !telOk);
    if (!telOk) { help.textContent = '연락처를 010-0000-0000 처럼 적어 주세요.'; tel.focus(); return; }
    if (!$('#agree').checked) { help.textContent = '연락처를 받으려면 동의가 필요합니다.'; $('#agree').focus(); return; }
    help.textContent = '가상 샘플이라 아무것도 전송되지 않았습니다. 실제 사이트에서는 이 자리에서 상담 신청이 접수됩니다.';
  });

  // 움직임 줄이기: 켜면 모두 끝난 상태, 끄면 다시 스크롤에 맡김
  const pin = () => {
    words.forEach((w) => w.classList.add('on'));
    rows.forEach((li) => li.classList.add('on'));
    document.documentElement.classList.remove('motion'); paper.classList.add('started'); cnt.textContent = rows.length; bar.style.width = '100%';
    heroBox.style.setProperty('--k', 0); cus.forEach((c) => { c.textContent = c.dataset.to; });
    drag = null; if (p > 0 && p < 1) { cancelAnimationFrame(raf); raf = 0; finish(); }
  };
  rm.addEventListener('change', (e) => (e.matches ? pin() : (lastOn = -1, lastD = -1, lastHK = -1, tick())));
  if (rm.matches) pin(); else tick();
})();
