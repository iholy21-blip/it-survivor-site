/* 재취업 준비 점수: 질문, 영역, 결과 문구 */
(function () {
  var AREAS = [
    { name: '경력', good: '해 온 일을 설명할 수 있습니다. 오래 쌓은 경험은 새로 만들 수 없는 자산입니다.' },
    { name: '배움', good: '새로운 것을 받아들이고 있습니다. 배우려는 태도가 가장 오래가는 경쟁력입니다.' },
    { name: '사람', good: '이어진 사람이 있습니다. 일은 뜻밖의 연결에서 오기도 합니다.' },
    { name: '생활', good: '생활의 기준과 리듬을 챙기고 있습니다. 긴 준비를 버티는 힘입니다.' }
  ];

  // a: 영역 번호, o: [보기, 점수(0~3)], next: 이 문항이 가장 약할 때 권하는 일
  var Q = [
    { a: 0, q: '지금까지 한 일을 한 장으로 정리해 두었나요?',
      o: [['최근 것까지 정리했어요', 3], ['예전에 쓴 이력서는 있어요', 2], ['아직 없어요', 0]],
      next: '잘했던 일 세 가지만 먼저 적어 보세요. 한 줄씩이면 충분합니다.' },
    { a: 0, q: '내가 잘하는 것을 한 문장으로 말할 수 있나요?',
      o: [['바로 말할 수 있어요', 3], ['대충은 말해요', 2], ['잘 모르겠어요', 0]],
      next: '함께 일했던 사람 한 명에게 "내가 뭘 잘했던 것 같아?"라고 물어보세요.' },
    { a: 0, q: '보여 줄 수 있는 결과물이나 숫자가 있나요?',
      o: [['모아 두었어요', 3], ['흩어져 있어요', 2], ['없어요', 0]],
      next: '기억나는 성과 하나를 "무엇을 해서, 어떻게 달라졌는지"로 적어 보세요.' },
    { a: 1, q: '하고 싶은 일에 필요한 것이 무엇인지 알아봤나요?',
      o: [['채용 공고를 보고 확인했어요', 3], ['대충 알아요', 2], ['아직 안 알아봤어요', 0]],
      next: '관심 있는 채용 공고 세 개를 읽고, 겹치는 조건을 적어 보세요.' },
    { a: 1, q: '최근 1년 안에 새로 배운 것이 있나요?',
      o: [['배우고 써 보기까지 했어요', 3], ['배우는 중이에요', 3], ['알아보는 중이에요', 1], ['없어요', 0]],
      next: '고용24에서 국민내일배움카드로 들을 수 있는 과정을 한 번 찾아보세요.' },
    { a: 1, q: 'AI나 새 디지털 도구를 일에 써 본 적이 있나요?',
      o: [['자주 써요', 3], ['몇 번 써 봤어요', 2], ['아직이에요', 0]],
      next: '이번 주에 AI에게 내 경력을 한 문단으로 정리해 달라고 해 보세요. 이름과 연락처 같은 개인정보는 빼고 넣으세요.' },
    { a: 2, q: '일 이야기를 나눌 사람이 있나요?',
      o: [['몇 명 있어요', 3], ['한 명 정도 있어요', 2], ['없어요', 0]],
      next: '편하게 연락할 수 있는 한 사람에게 안부를 보내 보세요.' },
    { a: 2, q: '내가 일을 찾고 있다는 걸 주변에 알렸나요?',
      o: [['여러 사람에게 알렸어요', 3], ['가까운 사람만 알아요', 2], ['말하지 않았어요', 1]],
      next: '믿을 만한 한 사람에게 어떤 일을 찾는지 짧게 말해 보세요.' },
    { a: 2, q: '일자리 정보를 어디서 얻는지 정해 두었나요?',
      o: [['두 곳 이상 꾸준히 봐요', 3], ['가끔 찾아봐요', 2], ['정해 둔 곳이 없어요', 0]],
      next: '고용24나 중장년내일센터 중 한 곳을 정해 일주일에 한 번 들러 보세요.' },
    { a: 3, q: '언제까지, 월 얼마가 필요한지 계산해 봤나요?',
      o: [['숫자로 적어 두었어요', 3], ['대충은 알아요', 2], ['아직 안 해 봤어요', 0]],
      next: '한 달에 꼭 필요한 돈만 먼저 적어 보세요. 일을 고르는 기준이 생깁니다.' },
    { a: 3, q: '일을 찾는 데 쓰는 시간이 정해져 있나요?',
      o: [['일주일 계획이 있어요', 3], ['생각날 때 해요', 2], ['손을 못 대고 있어요', 0]],
      next: '일주일에 두 번, 30분만 정해 두세요. 짧아도 꾸준한 것이 낫습니다.' },
    { a: 3, q: '요즘 마음과 체력은 어떤가요?',
      o: [['해 볼 힘이 있어요', 3], ['오르내려요', 2], ['많이 지쳤어요', 0]],
      next: '오늘은 20분 걷기만 하세요. 많이 힘들면 가까운 사람이나 상담의 도움을 받아도 됩니다.' }
  ];

  var STAGES = [
    { min: 80, name: '나설 준비가 된 상태', text: '고르게 챙기셨습니다. 이제 지원하고 사람을 만나는 횟수를 늘려 보세요.' },
    { min: 60, name: '뼈대가 선 단계', text: '기본은 갖추셨습니다. 아래 점수가 낮은 영역 하나를 채우면 훨씬 단단해집니다.' },
    { min: 40, name: '하나씩 채워 가는 단계', text: '있는 것과 비어 있는 것이 분명히 보입니다. 이번 주에는 아래 한 가지만 먼저 해 보세요.' },
    { min: 0, name: '지금이 시작점', text: '점수는 지금 위치일 뿐입니다. 이 점검을 끝까지 해 보신 것부터가 시작입니다.' }
  ];

  var $ = App.$;

  App.initQuiz({
    questions: Q,
    label: function (q, i) { return AREAS[q.a].name + ' · 질문 ' + (i + 1); },
    onDone: function (answers) {
      var areaSum = [0, 0, 0, 0], areaMax = [0, 0, 0, 0], total = 0, weakest = -1;
      Q.forEach(function (q, i) {
        var p = q.o[answers[i]][1];
        areaSum[q.a] += p; areaMax[q.a] += 3; total += p;
      });
      var areaScore = areaSum.map(function (s, i) { return Math.round(s / areaMax[i] * 100); });
      var totalScore = Math.round(total / (Q.length * 3) * 100);

      // 가장 약한 문항: 점수가 가장 낮고, 같으면 영역 점수가 더 낮은 쪽
      Q.forEach(function (q, i) {
        if (weakest < 0) { weakest = i; return; }
        var p = q.o[answers[i]][1], wp = Q[weakest].o[answers[weakest]][1];
        if (p < wp || (p === wp && areaScore[q.a] < areaScore[Q[weakest].a])) weakest = i;
      });
      var best = 0;
      areaScore.forEach(function (s, i) { if (s > areaScore[best]) best = i; });

      var stage = STAGES.filter(function (s) { return totalScore >= s.min; })[0];
      var good = areaScore[best] >= 34
        ? AREAS[best].good
        : '이 점검을 끝까지 해 보신 것 자체가 좋은 출발입니다. 내 상황을 아는 것이 준비의 첫걸음입니다.';
      var next = Q[weakest].o[answers[weakest]][1] === 3
        ? '지금처럼 이어 가세요. 한 달 뒤에 다시 점검해서 점수를 비교해 보세요.'
        : Q[weakest].next;

      $('totalNum').textContent = totalScore;
      $('stage').textContent = stage.name;
      $('stageText').textContent = stage.text;
      $('mini').innerHTML = AREAS.map(function (a, i) {
        return App.miniRow(a.name, areaScore[i], areaScore[i], areaScore[i] < 50);
      }).join('');
      $('goodText').textContent = good;
      $('nextText').textContent = next;

      App.setShare('[재취업 준비 점수] ' + totalScore + '점 · ' + stage.name + '\n' +
        AREAS.map(function (a, i) { return a.name + ' ' + areaScore[i]; }).join(' · ') +
        '\n\n이번 주에 해 볼 일: ' + next);
    }
  });
})();
