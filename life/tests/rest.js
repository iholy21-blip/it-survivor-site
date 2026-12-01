/* 나의 휴식 유형: 유형, 질문, 결과 문구 */
(function () {
  var T = {
    Q: { name: '고요 충전형', alias: '혼자만의 시간이 보약인 사람',
      like: '조용한 시간에 힘이 다시 차오릅니다. 혼자 있어도 심심하지 않습니다.',
      good: '자기 마음을 잘 살피고, 남에게 기대지 않고 회복합니다.',
      care: '혼자 있는 시간이 길어지면 연락이 뜸해질 수 있습니다.',
      todo: '하루 15분, 휴대폰을 다른 방에 두고 쉬어 보세요.' },
    M: { name: '몸 풀기형', alias: '움직여야 머리가 맑아지는 사람',
      like: '가만히 있으면 더 피곤합니다. 몸을 움직이면 생각이 정리됩니다.',
      good: '움직이면서 기분과 체력을 함께 챙깁니다.',
      care: '지친 날에도 쉬지 않고 움직이면 몸이 상할 수 있습니다.',
      todo: '20분 걷기를 두 번 하고, 하루는 일부러 푹 쉬세요.' },
    P: { name: '사람 충전형', alias: '이야기하고 나면 힘이 나는 사람',
      like: '이야기하고 웃고 나면 힘이 납니다.',
      good: '마음을 나눌 줄 알고, 주변까지 밝게 합니다.',
      care: '남에게 맞추다 정작 내가 쉬지 못할 수 있습니다.',
      todo: '만나고 나면 편해지는 한 사람에게 먼저 연락하세요.' },
    D: { name: '푹 빠지기형', alias: '좋아하는 것에 몰두하며 쉬는 사람',
      like: '좋아하는 것에 몰두하면 걱정이 사라집니다.',
      good: '즐길 거리가 분명하고, 배우는 힘이 있습니다.',
      care: '빠져 있다 보면 잠과 끼니를 놓치기 쉽습니다.',
      todo: '시작하기 전에 끝낼 시간을 정해 두세요.' }
  };
  var ORDER = ['Q', 'M', 'P', 'D'];

  // 보기마다 [문장, 유형]
  var Q = [
    { q: '힘든 일주일이 끝난 저녁에는?', o: [
      ['조용히 혼자 있는다', 'Q'], ['동네를 걷는다', 'M'], ['누군가와 밥을 먹는다', 'P'], ['좋아하는 걸 붙잡는다', 'D'] ]},
    { q: '갑자기 반나절이 비면?', o: [
      ['아무것도 안 하고 눕는다', 'Q'], ['밖에 나가 몸을 움직인다', 'M'], ['연락해 약속을 잡는다', 'P'], ['미뤄 둔 취미를 한다', 'D'] ]},
    { q: '머릿속이 복잡할 때는?', o: [
      ['차 한 잔 놓고 멍하니 있는다', 'Q'], ['청소나 산책을 한다', 'M'], ['털어놓을 사람을 찾는다', 'P'], ['다른 일에 집중해 잊는다', 'D'] ]},
    { q: '기분 좋게 쉬었다고 느끼는 때는?', o: [
      ['푹 자고 일어났을 때', 'Q'], ['땀을 흘리고 씻었을 때', 'M'], ['실컷 웃고 헤어졌을 때', 'P'], ['시간 가는 줄 몰랐을 때', 'D'] ]},
    { q: '가고 싶은 하루 여행은?', o: [
      ['한적한 찻집이나 숲 벤치', 'Q'], ['둘레길 걷기', 'M'], ['친한 사람들과 맛집', 'P'], ['전시나 공방 체험', 'D'] ]},
    { q: '쉬는 날 휴대폰은?', o: [
      ['멀리 두고 싶다', 'Q'], ['걷기 기록을 본다', 'M'], ['안부를 주고받는다', 'P'], ['관심 있는 걸 찾아본다', 'D'] ]},
    { q: '사람이 많은 모임 뒤에는?', o: [
      ['혼자 있을 시간이 꼭 필요하다', 'Q'], ['걸어서 돌아오고 싶다', 'M'], ['아직 아쉽다', 'P'], ['집에서 내 할 일을 하고 싶다', 'D'] ]},
    { q: '잠이 안 오는 밤에는?', o: [
      ['불을 낮추고 가만히 눕는다', 'Q'], ['가볍게 몸을 푼다', 'M'], ['누군가와 짧게 이야기한다', 'P'], ['책이나 영상에 빠진다', 'D'] ]},
    { q: '요즘 가장 필요한 것은?', o: [
      ['아무도 찾지 않는 시간', 'Q'], ['몸을 쓰는 시간', 'M'], ['마음 맞는 사람', 'P'], ['몰두할 거리', 'D'] ]},
    { q: '나에게 좋은 휴식이란?', o: [
      ['비우는 것', 'Q'], ['푸는 것', 'M'], ['나누는 것', 'P'], ['빠져드는 것', 'D'] ]}
  ];

  var $ = App.$;

  App.initQuiz({
    questions: Q,
    label: function (q, i) { return '질문 ' + (i + 1); },
    onDone: function (answers) {
      var score = {}, last = {};
      ORDER.forEach(function (k) { score[k] = 0; last[k] = -1; });
      Q.forEach(function (q, i) {
        var k = q.o[answers[i]][1];
        score[k] += 1; last[k] = i;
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

      App.setShare('[나의 휴식 유형]\n' + t.name + ' - ' + t.alias + '\n' +
        rank.slice(0, 3).map(function (k) { return T[k].name + ' ' + pct[k] + '%'; }).join(' / ') +
        '\n\n이번 주에 해 볼 것: ' + t.todo);
    }
  });
})();
