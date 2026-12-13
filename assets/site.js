/* 사이트 공통 문구와 동작.
   - 앱은 APPS에 한 블록씩. 새 앱은 블록 하나만 추가하면 홈·Work에 모두 나와요.
   - home: true 인 앱만 홈에 나와요(묶음마다 3개).
   - detail 이 있는 앱(노견 케어)은 카드를 누르면 소개 창이 열리고, 없는 앱(생활 테스트)은 바로 실행돼요.
     detail: { when: '이런 때 쓰세요', how: [이렇게 쓰세요], result: '결과는 이렇게(없으면 생략)', note: [알아두세요] } */
var CATS = {
  dog: { name: '노견 케어', desc: '기록·검사·식단·마음 돌봄 도구입니다. 진단이 아닌 참고용입니다.' },
  life: { name: '생활 도구', desc: '노후 준비부터 운세까지 해 보는 테스트와, 모임에서 꺼내 쓰는 도구입니다.' },
  web: { name: '웹사이트', desc: '손님 말 조사부터 설계, 제작까지 해 본 가상 회사 홈페이지입니다.' }
};

var APPS = [
  {
    id: 'journal', cat: 'dog', home: true, name: '간병 일지', url: 'dog/journal.html',
    img: 'img/dog-journal.jpg', alt: '태블릿 간병 기록 화면 옆 담요 위의 말티즈',
    line: '매일 케어를 기록하고, 병원 갈 때 최근 7일을 복사합니다', tag: '기록은 이 기기에만 저장',
    detail: {
      when: '호흡수·음수량·식사·투약을 기억이 아니라 기록으로 남기고 싶을 때. 수치가 갑자기 달라졌을 때 “그날 무엇이 달랐는지” 찾고 싶을 때.',
      how: [
        '아이 이름·나이·몸무게·품종을 처음 한 번 입력합니다.',
        '날짜를 고르고 그날 기록을 저장합니다. (호흡수, 음수량, 피하수액, 식사, 대소변, 투약, 특이사항)',
        '[주간 그래프]에서 최근 7일 변화를 보고, 병원 갈 때 [최근 7일 복사]나 그래프 화면을 수의사 선생님께 보여 드립니다.'
      ],
      note: [
        '기록은 이 기기의 브라우저에만 저장됩니다. 기기를 바꾸거나 브라우저 기록을 지우면 사라지니, 가끔 [CSV]로 내려받아 백업하세요.',
        '같은 날짜에 다시 저장하면 앞의 기록이 덮어써집니다.',
        '앱 기록만 보고 보조제나 수액 양을 직접 바꾸면 안 됩니다. 진단·처방이 아닙니다.'
      ]
    }
  },
  {
    id: 'blood-test', cat: 'dog', home: true, name: '혈액 검사지 보는 법', url: 'dog/blood-test.html',
    img: 'img/dog-blood-test.jpg', alt: '혈액 검사지 보는 법 대표 사진',
    line: '검사지 사진이나 수치를 넣으면 쉬운 말로 풀어 줍니다', tag: '진단이 아닌 참고용',
    detail: {
      when: '병원에서 받은 검사지를 집에서 다시 보면 숫자가 무슨 뜻인지 가물가물할 때.',
      how: [
        '검사지 사진을 올리거나(최대 5장) 숫자를 직접 입력합니다. 사진이 여러 장 섞이면 틀리기 쉬워서 직접 입력이 가장 정확합니다.',
        '읽어 낸 숫자를 검사지와 맞춰 보고 틀린 곳을 고칩니다. 구김이나 빛 반사로 틀릴 수 있습니다.',
        '[지금 해독하기]를 누르면 장기별 결과가 나옵니다.'
      ],
      result: '신장(SDMA·CREA·BUN·인), 심장(proBNP), 간(ALP), 영양(ALB) 수치를 정상 · 주의 · 위험으로 나눠 보여 줍니다. 모든 판단은 담당 수의사 선생님과 함께 하세요.',
      note: [
        '병원마다 정상 범위가 달라서, 큰 방향을 잡는 용도로만 쓰세요. 칼륨은 상태에 따라 쉽게 변해 일부러 뺐습니다.',
        '진단·처방이 아닙니다. 결과지를 들고 담당 수의사 선생님과 상담하세요.'
      ]
    }
  },
  {
    id: 'food-light', cat: 'dog', home: true, name: '식단 신호등', url: 'dog/food-light.html',
    img: 'img/dog-food-light.jpg', alt: '식단 신호등 대표 사진',
    line: '관리 중인 질환에 맞춰 음식별 적합도를 신호등으로 보여 줍니다', tag: '급여는 수의사와 상의',
    detail: {
      when: '이 음식을 줘도 되는지 판단하기 어려울 때. 질환이 둘 이상이면 더 그렇습니다.',
      how: [
        '아이 정보와 먹이는 형태(찐·삶은 것 / 말린 것)를 고릅니다. 말리면 영양소가 진해져서 한 단계 높게 계산합니다.',
        '관리 중인 질환(신부전·췌장염·심장병·당뇨·쿠싱·갑상선 저하증)을 고릅니다. 중복 선택됩니다.',
        '신부전이면 최근 혈액검사 수치를 넣을 수 있습니다. 비워 두면 일반 기준으로 봅니다.'
      ],
      result: '하루 참고 에너지량(kcal)과 재료별 적합 · 주의 · 비권장, 그 이유를 보여 줍니다. 질환을 여러 개 고르면 기준이 함께 적용돼서 적합한 재료가 줄어드는 게 정상입니다.',
      note: [
        '자연식 재료 27종 기준입니다. 사료와 캔은 제조사마다 성분이 달라 다루지 않습니다.',
        '일반 식품 영양 성분을 바탕으로 한 참고 정보입니다. 실제 급여는 담당 수의사와 상의하세요.'
      ]
    }
  },
  {
    /* 펫로스 상세는 클로드 초안(은성님 확인 필요) */
    id: 'petloss', cat: 'dog', name: '펫로스', url: 'dog/petloss.html',
    img: 'img/dog-petloss.jpg', alt: '담요와 촛불 옆 액자 속 강아지 사진',
    line: '지난 2주의 마음을 날수로 골라 지금 마음의 위치를 돌아봅니다', tag: '진단이 아닙니다',
    detail: {
      when: '아이를 보낸 뒤 내 마음이 지금 어디쯤인지 한 번 돌아보고 싶을 때.',
      how: [
        '지난 2주 동안 그런 마음이 든 날이 얼마나 되는지 “없었어요 / 며칠 / 일주일 넘게 / 거의 매일” 가운데 고릅니다. 고르면 바로 다음 질문으로 넘어갑니다.',
        '정답이 없으니 편하게 골라 주세요.',
        '결과를 복사해 가까운 사람에게 보여 줄 수도 있습니다.'
      ],
      note: [
        '반려동물 애도 척도(PBQ)를 바탕으로 만든 자가 점검입니다. 진단이 아닙니다.',
        '마음이 많이 힘들면 가까운 사람이나 전문 상담에 도움을 청하세요.'
      ]
    }
  },
  {
    id: 'noho', cat: 'life', home: true, name: '노후 준비 점수', url: 'life/noho.html',
    img: 'img/noho.jpg', alt: '노후 준비 점수 테스트 대표 사진',
    line: '돈·건강·관계·일상·보람 다섯 영역의 준비 정도를 보여 줍니다', tag: '12문항 · 3분'
  },
  {
    id: 'digital', cat: 'life', name: '디지털 생활 점수', url: 'life/digital.html',
    img: 'img/digital.jpg', alt: '디지털 생활 점수 테스트 대표 사진',
    line: '휴대폰·결제·은행 앱부터 사기 대처까지 점검합니다', tag: '12문항 · 3분'
  },
  {
    id: 'money', cat: 'life', home: true, name: '돈 쓰는 스타일', url: 'life/money.html',
    img: 'img/money.jpg', alt: '돼지저금통, 여행 가방, 선물 상자, 가계부가 놓인 사진',
    line: '여섯 가지 유형 가운데 나의 소비 습관을 알려 줍니다', tag: '10문항'
  },
  {
    id: 'talk', cat: 'life', name: '말투 유형', url: 'life/talk.html',
    img: 'img/talk.jpg', alt: '말투 유형 테스트 대표 사진',
    line: '내 말투의 강점과 바꿔 말하기 예시를 보여 줍니다', tag: '10문항'
  },
  {
    id: 'job', cat: 'life', name: '재취업 준비 점수', url: 'life/job.html',
    img: 'img/job.jpg', alt: '창가 나무 책상 위 노트, 펜, 안경, 노트북, 찻잔과 화분',
    line: '경력·배움·사람·생활 네 영역의 재취업 준비 정도를 보여 줍니다', tag: '12문항 · 3분'
  },
  {
    id: 'rest', cat: 'life', name: '나의 휴식 유형', url: 'life/rest.html',
    img: 'img/rest.jpg', alt: '창가 안락의자 위 니트 담요와 펼친 책, 옆 탁자의 찻잔',
    line: '네 가지 유형 가운데 나에게 맞는 쉬는 방법을 알려 줍니다', tag: '10문항'
  },
  {
    id: 'fridge', cat: 'life', name: '냉장고 음식 만들기', url: 'life/fridge.html',
    img: 'img/fridge.jpg', alt: '나무 식탁 위에 놓인 계란, 양파, 대파, 두부',
    line: '있는 재료를 고르면 지금 만들 수 있는 요리를 찾아 줍니다', tag: '요리 20가지 · 재료만 고르면 끝'
  },
  {
    id: 'saju', cat: 'life', home: true, name: '신년운세', url: 'life/saju.html',
    img: 'img/saju.jpg', alt: '한옥 창살 그림자가 드리운 탁자 위 새 달력과 붉은 도자기 양',
    line: '재물·직업·사업·연애·건강 다섯 가지 점수로 2027년 운세를 봅니다', tag: '이름·생년월일 · 재미로'
  },
  {
    id: 'achim', cat: 'web', home: true, name: '아침결 (가상 샘플)', url: 'web/achim/',
    img: 'img/web-achim.jpg', alt: '사무실 사진 위에 큰 제목이 있는 청소 회사 홈페이지 첫 화면',
    line: '사무실 정기청소 회사 홈페이지. 같은 담당자가 출근 전에 끝냅니다', tag: '실제 회사가 아닙니다'
  },
  {
    id: 'salim', cat: 'web', home: true, name: '살림도면 (가상 샘플)', url: 'web/salim/',
    img: 'img/web-salim.jpg', alt: '거실 사진 위에 큰 제목이 있는 인테리어 회사 홈페이지 첫 화면',
    line: '24평 부분 인테리어 회사 홈페이지. 견적서 빈칸이 채워지고, 타일을 걷어 방수층을 봅니다', tag: '실제 회사가 아닙니다'
  },
  {
    id: 'miri', cat: 'web', home: true, name: '미리세무회계 (가상 샘플)', url: 'web/miri/',
    img: 'img/web-miri.jpg', alt: '꽃집 사진 위에 큰 제목이 있는 세무사무소 홈페이지 첫 화면',
    line: '1인 사업자 세무사무소 홈페이지. 개업한 달을 고르면 첫해 세금 일정이 나옵니다', tag: '실제 회사가 아닙니다'
  },
  {
    id: 'card', cat: 'life', name: '내 명함', url: 'tool/card/',
    img: 'img/tool-card.jpg', alt: '명함과 휴대폰이 놓인 책상 사진',
    line: '정보를 넣으면 명함과 QR이 바로 만들어집니다', tag: '정보는 이 기기에만 저장',
    detail: {
      when: '종이 명함이 없거나 떨어졌을 때. 강의나 모임에서 여러 사람과 연락처를 빠르게 주고받을 때.',
      how: [
        '이름, 하는 일, 전화처럼 보여 줄 칸만 채우고 [명함 만들기]를 누릅니다.',
        '마주 보고 있으면 QR을 보여 주고, 떨어져 있으면 [명함 공유하기]로 링크를 보냅니다.',
        '받은 사람은 앱을 깔지 않고 [내 연락처에 저장]을 누르면 됩니다.'
      ],
      note: [
        '입력한 정보는 이 기기의 브라우저에만 저장됩니다.',
        '링크와 QR에는 명함 내용이 그대로 담깁니다. 공개해도 되는 연락처만 넣으세요.',
        '내용을 바꾸면 새로 공유하세요. 예전에 보낸 링크는 예전 내용으로 보입니다.'
      ]
    }
  },
  {
    id: 'live', cat: 'life', name: '클래스 라이브', url: 'tool/live/',
    img: 'img/tool-live.jpg', alt: '강의실에서 휴대폰을 든 수강생들 사진',
    line: '수업 중 질문과 출석을 실시간으로 주고받습니다', tag: '가입 없이 코드·QR로 입장',
    detail: {
      when: '손 들고 묻기 어려운 질문을 받고 싶을 때. 종이 출석부 없이 출석을 기록하고 싶을 때.',
      how: [
        '강사: 수업 이름을 넣고 방을 만든 뒤, 입장 QR을 화면에 띄우거나 코드·링크를 단톡방에 올립니다.',
        '수강생: QR을 찍거나 방 코드와 이름을 넣고 들어옵니다.',
        '수강생이 질문을 올리고 공감을 누르면, 강사는 공감 많은 질문부터 답합니다. 출석 탭에서 출석합니다.'
      ],
      note: [
        '질문은 이름을 숨기고 올릴 수 있습니다.',
        '인터넷 연결이 필요하고, 동시 접속은 100명까지입니다.',
        '브라우저 데이터를 지우면 강사 권한이 사라집니다. 수업 중에는 같은 브라우저를 쓰세요.'
      ]
    }
  }
];

function card(a) {
  return '<a class="card" href="' + (a.detail ? '#app-' + a.id : a.url) + '"' + (a.detail ? ' data-pop="' + a.id + '"' : '') + ' data-cat="' + a.cat + '">' +
    '<div class="thumb"><img src="' + a.img + '" alt="' + a.alt + '" loading="lazy"></div>' +
    '<div class="txt"><h3 class="name">' + a.name + '</h3><p class="desc">' + a.line + '</p>' +
    '<p class="tag">' + a.tag + '</p><span class="go">' + (a.detail ? '자세히 보기' : a.cat === 'web' ? '구경하기' : '해 보기') + ' &gt;</span></div></a>';
}

function list(arr, cls) {
  return '<' + cls + '>' + arr.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</' + cls + '>';
}

(function () {
  var page = document.body.dataset.page;
  var home = page === 'home';
  var nav = [['About', 'about.html', 'about', ''], ['Work', 'work.html', 'work', ''], ['Contact', '#contact', '', ''], ['Making', 'making.html', 'making', 'alt']];

  document.body.insertAdjacentHTML('afterbegin',
    '<header class="site-head"><div class="wrap"><a class="logo" href="' + (home ? '#' : 'index.html') + '">25년차 IT생존러</a><nav>' +
    nav.map(function (n) { return '<a href="' + n[1] + '"' + (n[3] ? ' class="' + n[3] + '"' : '') + (n[2] === page ? ' aria-current="page"' : '') + '>' + n[0] + '</a>'; }).join('') +
    '</nav></div></header>');

  document.body.insertAdjacentHTML('beforeend',
    '<section class="sec contact wrap" id="contact">' +
      '<div class="sec-head"><span>Contact</span></div>' +
      '<h2>홈페이지가 필요하면<br>편하게 물어보세요</h2><p class="info">홈페이지 제작 문의, 앱 오류 제보, 있었으면 하는 앱 제안 모두 메일로 받습니다.</p>' +
      '<a class="btn" href="mailto:itsurvivaldata@gmail.com">메일 보내기 &gt;</a>' +
    '</section>' +
    '<footer class="site-foot wrap"><p>© 2026 25년차 IT생존러</p><p>이 사이트는 AI의 도움을 받아 만들었고, 이미지는 AI로 생성했습니다.</p><p>건강 관련 앱은 진단이 아닌 참고용입니다.</p>' +
      '<p><a class="foot-link" href="mailto:itsurvivaldata@gmail.com">itsurvivaldata@gmail.com</a></p></footer>' +
    '<a class="to-top" href="#" aria-label="맨 위로"><svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg></a>' +
    '<dialog class="pop" aria-label="앱 소개"></dialog>');

  var top = document.querySelector('.to-top'), head = document.querySelector('.site-head');
  addEventListener('scroll', function () {
    top.classList.toggle('show', scrollY > 400);
    head.classList.toggle('scrolled', scrollY > 8);
  }, { passive: true });

  document.querySelectorAll('[data-cards]').forEach(function (el) {
    el.innerHTML = APPS.filter(function (a) { return a.cat === el.dataset.cards && (!home || a.home); }).map(card).join('');
  });

  if (page === 'work') {
    var btns = document.querySelectorAll('.filter button');
    var pick = function (cat) {
      btns.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.cat === cat); });
      document.querySelectorAll('.group').forEach(function (g) { g.hidden = cat !== 'all' && g.dataset.cat !== cat; });
    };
    btns.forEach(function (b) { b.onclick = function () { pick(b.dataset.cat); }; });
    var q = new URLSearchParams(location.search).get('cat');
    pick(CATS[q] ? q : 'all');
  }

  /* 첫 화면 영상: 커튼이 흔들리는 영상을 계속 반복한다. 움직임 줄이기·데이터 절약 모드면 사진 그대로. */
  var heroImg = document.querySelector('.hero-img');
  if (heroImg && !matchMedia('(prefers-reduced-motion: reduce)').matches && !(navigator.connection && navigator.connection.saveData)) {
    var vid = document.createElement('video');
    vid.className = 'hero-img hero-video';
    vid.muted = true; vid.playsInline = true; vid.loop = true; vid.preload = 'auto';
    vid.setAttribute('muted', ''); vid.setAttribute('aria-hidden', 'true');
    vid.poster = 'img/hero-start.jpg?v=3'; vid.src = 'img/hero.mp4?v=3'; // 영상을 바꾸면 v 숫자를 올린다(브라우저가 옛 영상을 기억하지 않게)
    vid.onerror = function () { vid.replaceWith(heroImg); heroImg.parentNode.classList.remove('has-video'); };
    heroImg.replaceWith(vid);
    vid.parentNode.classList.add('has-video');
    var p = vid.play(); if (p && p.catch) p.catch(function () {});
  }

  /* 스크롤하면 글과 카드가 아래에서 살짝 올라오며 나타난다. 움직임 줄이기 설정이면 CSS가 끈다. */
  var rv = document.querySelectorAll('.page-head, .sec-head, .sec h2, .lead-p, .group-head, .card, .points li, .split, .dark .eyebrow, .dark h2, .dark .sub, .dark li, .contact .info, .contact .btn');
  rv.forEach(function (el) {
    el.classList.add('rv');
    if (el.classList.contains('card') || el.tagName === 'LI') el.style.transitionDelay = (Array.prototype.indexOf.call(el.parentNode.children, el) % 3) * 90 + 'ms';
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  /* 노견 케어 소개 창(레이어 팝업). 주소 #app-아이디 로 열리고, 뒤로 가기·Esc·바깥·X로 닫혀요. */
  var pop = document.querySelector('.pop');
  var show = function (id) {
    var a = APPS.filter(function (x) { return x.id === id && x.detail; })[0];
    if (!a) return false;
    var d = a.detail;
    pop.innerHTML =
      '<button class="pop-close" type="button" aria-label="닫기"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<div class="pop-img"><img src="' + a.img + '" alt="' + a.alt + '"></div>' +
      '<div class="pop-body">' +
        (a.cat === 'dog' ? '<p class="notice">건강 정보를 다루는 앱입니다. 진단이 아니라 참고용입니다.</p>' : '') +
        '<p class="eyebrow">' + CATS[a.cat].name + '</p><h2>' + a.name + '</h2><p class="lead">' + a.line + '</p>' +
        '<a class="btn" href="' + a.url + '">앱 열어 보기 &gt;</a>' +
        '<h3>이런 때 쓰세요</h3><p>' + d.when + '</p>' +
        '<h3>이렇게 쓰세요</h3>' + list(d.how, 'ol') +
        (d.result ? '<h3>결과는 이렇게</h3><p>' + d.result + '</p>' : '') +
        '<h3>알아두세요</h3>' + list(d.note, 'ul') +
      '</div>';
    pop.querySelector('.pop-close').onclick = close;
    if (!pop.open) pop.showModal();
    pop.scrollTop = 0;
    return true;
  };
  var hide = function () { if (pop.open) pop.close(); };
  var close = function () {
    if (history.state && history.state.pop) history.back();
    else { hide(); history.replaceState(null, '', location.pathname + location.search); }
  };
  var fromHash = function () { var m = location.hash.match(/^#app-(.+)$/); return m ? m[1] : ''; };

  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-pop]');
    if (!c) return;
    e.preventDefault();
    if (show(c.dataset.pop)) history.pushState({ pop: c.dataset.pop }, '', '#app-' + c.dataset.pop);
  });
  pop.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
  pop.addEventListener('click', function (e) { if (e.target === pop) close(); });
  addEventListener('popstate', function () { if (!show(fromHash())) hide(); });
  if (fromHash()) show(fromHash());
})();
