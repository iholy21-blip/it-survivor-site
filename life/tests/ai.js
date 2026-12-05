/* 나의 AI 활용 유형: 유형, 질문, 결과 문구 */
(function () {
  var T = {
    E: { name: '먼저 써 보기형', alias: '새 기능이 나오면 일단 눌러 보는 사람',
      like: '새로운 AI 기능이 나오면 궁금해서 먼저 써 봅니다. 써 보면서 배웁니다.',
      good: '겁내지 않고 시도해서, 주변보다 빨리 익숙해집니다.',
      care: '이것저것 써 보다 정작 꾸준히 쓰는 것이 없을 수 있습니다.',
      todo: '이번 주에 써 본 것 가운데 가장 쓸모 있던 하나만 골라 매일 써 보세요.' },
    W: { name: '일 맡기기형', alias: '귀찮은 일을 AI에게 넘기는 사람',
      like: '요약, 글 다듬기, 정리처럼 시간이 드는 일을 AI에게 맡깁니다.',
      good: '아낀 시간을 더 중요한 일에 씁니다. 실속이 있습니다.',
      care: '결과를 그대로 쓰다 보면 틀린 내용을 놓칠 수 있습니다.',
      todo: 'AI가 만든 결과에서 숫자와 이름만이라도 직접 확인해 보세요.' },
    C: { name: '꼼꼼 확인형', alias: '믿기 전에 한 번 더 따져 보는 사람',
      like: 'AI 답을 바로 믿지 않습니다. 출처를 찾고 다른 곳과 비교합니다.',
      good: '잘못된 정보에 잘 속지 않고, 결과의 질이 높습니다.',
      care: '확인하는 데 시간이 걸려 AI를 쓰는 재미를 덜 느낄 수 있습니다.',
      todo: '틀려도 괜찮은 일 하나(메뉴 정하기, 여행 일정)는 AI에게 편하게 맡겨 보세요.' },
    T: { name: '이야기 상대형', alias: 'AI와 묻고 답하며 생각을 넓히는 사람',
      like: '궁금한 것을 묻고, 고민을 털어놓듯 AI와 이야기를 나눕니다.',
      good: '질문을 잘해서 AI에게서 깊이 있는 답을 끌어냅니다.',
      care: '건강·돈처럼 중요한 결정은 AI 말만 듣고 정하면 위험할 수 있습니다.',
      todo: '중요한 고민은 AI와 정리한 뒤 믿을 만한 사람에게도 한 번 물어보세요.' }
  };
  var ORDER = ['E', 'W', 'C', 'T'];

  // 보기마다 [문장, 유형]
  var Q = [
    { q: 'AI 앱에 새 기능이 나왔다는 소식을 들으면?', o: [
      ['바로 들어가서 눌러 본다', 'E'], ['내 일에 쓸모 있는지부터 본다', 'W'], ['후기를 찾아보고 나서 쓴다', 'C'], ['AI에게 직접 뭐가 달라졌는지 묻는다', 'T'] ]},
    { q: 'AI를 가장 많이 쓰는 때는?', o: [
      ['심심할 때 이것저것 해 볼 때', 'E'], ['글이나 문서를 정리할 때', 'W'], ['궁금한 걸 찾아 확인할 때', 'C'], ['생각을 정리하고 싶을 때', 'T'] ]},
    { q: 'AI가 그럴듯한 답을 내놓으면?', o: [
      ['다른 질문도 해 보며 더 놀아 본다', 'E'], ['바로 복사해서 쓴다', 'W'], ['출처나 다른 자료와 맞춰 본다', 'C'], ['왜 그렇게 생각했는지 되묻는다', 'T'] ]},
    { q: '긴 글을 읽어야 할 때는?', o: [
      ['요약 말고 다른 방법도 시험해 본다', 'E'], ['AI에게 세 줄 요약을 맡긴다', 'W'], ['요약을 받고 원문과 비교한다', 'C'], ['읽고 나서 AI와 내용을 이야기한다', 'T'] ]},
    { q: '주변 사람이 AI를 어떻게 쓰냐고 물으면?', o: [
      ['요즘 써 본 신기한 기능을 보여 준다', 'E'], ['시간 아끼는 방법을 알려 준다', 'W'], ['틀릴 수 있으니 확인하라고 말한다', 'C'], ['질문하는 요령을 알려 준다', 'T'] ]},
    { q: 'AI에게 맡기기 가장 편한 일은?', o: [
      ['그림이나 음악 만들기', 'E'], ['메일·문자 초안 쓰기', 'W'], ['자료 찾고 비교하기', 'C'], ['고민 정리하기', 'T'] ]},
    { q: 'AI 답이 틀렸다는 걸 알았을 때는?', o: [
      ['다른 AI 앱도 써 본다', 'E'], ['그 부분만 고쳐서 쓴다', 'W'], ['역시 확인하길 잘했다고 생각한다', 'C'], ['어디가 틀렸는지 알려 주고 다시 묻는다', 'T'] ]},
    { q: '휴대폰에 깔린 AI 앱은?', o: [
      ['여러 개다. 계속 바뀐다', 'E'], ['자주 쓰는 한두 개뿐이다', 'W'], ['믿을 만한 곳 것만 쓴다', 'C'], ['하나를 오래 쓴다', 'T'] ]},
    { q: 'AI를 쓰고 나서 가장 뿌듯할 때는?', o: [
      ['남들보다 먼저 알아냈을 때', 'E'], ['일이 금방 끝났을 때', 'W'], ['틀린 정보를 걸러 냈을 때', 'C'], ['막혔던 생각이 풀렸을 때', 'T'] ]},
    { q: '나에게 AI란?', o: [
      ['신기한 장난감', 'E'], ['손 빠른 비서', 'W'], ['한 번 더 확인할 참고서', 'C'], ['아무 때나 물어볼 대화 상대', 'T'] ]}
  ];

  var $ = App.$;

  App.initQuiz({
    questions: Q,
    multi: 2,
    label: function (q, i) { return '질문 ' + (i + 1) + ' · 2개까지 고를 수 있어요'; },
    onDone: function (answers) {
      var score = {}, last = {};
      ORDER.forEach(function (k) { score[k] = 0; last[k] = -1; });
      // 한 질문은 1점. 2개 골랐으면 0.5점씩 나눈다
      Q.forEach(function (q, i) {
        answers[i].forEach(function (a) {
          var k = q.o[a][1];
          score[k] += 1 / answers[i].length; last[k] = i;
        });
      });
      // 점수가 같으면 더 최근에 고른 유형이 앞
      var rank = ORDER.slice().sort(function (a, b) {
        return (score[b] - score[a]) || (last[b] - last[a]);
      });
      var pct = {};
      ORDER.forEach(function (k) { pct[k] = Math.round(score[k] / Q.length * 100); });
      var t = T[rank[0]];

      $('rName').textContent = t.name;
      $('rAlias').textContent = t.alias;
      $('rLike').textContent = t.like;
      $('rGood').textContent = t.good;
      $('rCare').textContent = t.care;
      $('rTodo').textContent = t.todo;
      $('mini').innerHTML = rank.slice(0, 3).map(function (k) {
        return App.miniRow(T[k].name, pct[k], pct[k] + '%');
      }).join('');
      $('rBalance').hidden = score[rank[0]] - score[rank[1]] > 1;

      // 2위가 여럿이면 함께 보여 줌
      var seconds = rank.slice(1).filter(function (k) { return score[k] === score[rank[1]]; });
      $('rSecond').textContent = seconds.map(function (k) { return T[k].name; }).join(', ');
      $('rSecondLead').textContent = seconds.length > 1 ? '공동 2위는 ' : '두 번째로 가까운 유형은 ';

      $('allBars').innerHTML = rank.map(function (k) {
        return '<div' + (k === rank[0] ? ' class="me"' : '') + '><b>' + T[k].name +
          '</b><div class="track"><i style="width:' + pct[k] + '%"></i></div><span>' + pct[k] + '%</span></div>';
      }).join('');

      App.setShare('[나의 AI 활용 유형]\n' + t.name + ' - ' + t.alias + '\n' +
        rank.slice(0, 3).map(function (k) { return T[k].name + ' ' + pct[k] + '%'; }).join(' / ') +
        '\n\n이번 주에 해 볼 것: ' + t.todo);
    }
  });
})();
