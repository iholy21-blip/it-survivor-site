// 휴대폰 메뉴: ≡ 버튼으로 열고 닫기 (인테리어 홈피와 같은 방식)
const burger = document.getElementById('burger'), mnav = document.getElementById('mnav');
const setMenu = (open) => {
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  mnav.classList.toggle('open', open);
  document.documentElement.classList.toggle('menu-open', open);
  if (open) mnav.querySelector('a').focus();
};
burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
mnav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && mnav.classList.contains('open')) { setMenu(false); burger.focus(); } });
matchMedia('(min-width: 901px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

// 개업한 달 고르기 → 첫해 일정 (2027년 개업, 일반과세자, 직원 없음)
// 신규 사업자는 첫 과세기간에 예정고지가 없음. 마감일은 법정일 그대로(주말·공휴일 밀림은 안내문으로)
const VAT_NOTE = '지난 신고 세액의 절반. 50만 원 미만이면 고지 없음';
const span = (a, b) => (a === b ? `${a}월분` : `${a}월~${b}월분`);
function schedule(m) {
  const rows = m <= 6
    ? [[2027, 7, 25, '부가세 첫 신고', span(m, 6)], [2027, 10, 25, '부가세 예정고지 납부', VAT_NOTE], [2028, 1, 25, '부가세 신고', '7월~12월분']]
    : [[2028, 1, 25, '부가세 첫 신고', span(m, 12)], [2028, 4, 25, '부가세 예정고지 납부', VAT_NOTE]];
  rows.push([2028, 5, 31, '종합소득세 첫 신고', '2027년 한 해 소득']);
  return rows;
}
const pad = (n) => String(n).padStart(2, '0');
const dot = (d) => `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())}`;
const months = document.getElementById('months'), ledger = document.getElementById('ledger');
const fOpen = document.getElementById('fOpen');

function pick(m, fromUser) {
  months.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', i + 1 === m));
  const rows = schedule(m);
  ledger.innerHTML = '<li class="ledger__head" aria-hidden="true"><span>마감일</span><span>할 일</span><span>안내 도착</span></li>'
    + '<li><span class="ledger__date">개업 후 20일 안</span><span class="ledger__what"><b>사업자등록 신청</b><small>홈택스나 세무서</small></span><span class="ledger__send ledger__send--plain">상담 때 함께</span></li>'
    + rows.map(([y, mo, d, what, note]) => {
      const due = new Date(y, mo - 1, d), send = new Date(y, mo - 1, d - 14);
      return `<li><span class="ledger__date"><span class="ledger__tag">마감 </span>${dot(due)}</span><span class="ledger__what"><b>${what}</b><small>${note}</small></span><span class="ledger__send"><span class="ledger__tag">안내 도착 </span>${dot(send)}</span></li>`;
    }).join('');
  document.getElementById('count').textContent = rows.length;
  if (fromUser) fOpen.value = `2027년 ${m}월`;
}
months.innerHTML = Array.from({ length: 12 }, (_, i) => `<button type="button" aria-pressed="false">${i + 1}월</button>`).join('');
months.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b) pick([...months.children].indexOf(b) + 1, true);
});
pick(3, false);

// 상담 폼: 가상 샘플이라 전송하지 않음
const form = document.getElementById('form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  let first = null;
  [['biz', 'bizErr'], ['tel', 'telErr']].forEach(([name, err]) => {
    const input = form.elements[name], bad = !input.value.trim();
    input.setAttribute('aria-invalid', bad);
    document.getElementById(err).hidden = !bad;
    if (bad && !first) first = input;
  });
  document.getElementById('done').hidden = !!first;
  if (first) first.focus();
});
