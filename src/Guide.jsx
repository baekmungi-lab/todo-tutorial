const SECTIONS = [
  {
    title: "할 일 추가",
    items: [
      "맨 위 입력창에 내용을 쓰고 Enter를 누르면 목록 맨 위에 추가됩니다.",
      "공백만 입력하면 추가되지 않습니다.",
      "추가하면 '전체' 탭으로 바뀌어 새 항목이 바로 보입니다.",
    ],
  },
  {
    title: "완료 표시",
    items: [
      "항목 왼쪽 체크박스를 누르면 완료로 바뀌고 취소선이 그어집니다.",
      "다시 누르면 진행중으로 돌아갑니다.",
    ],
  },
  {
    title: "내용 수정",
    items: [
      "항목 글자를 더블클릭하면 그 자리에서 수정할 수 있습니다.",
      "Enter나 다른 곳 클릭은 저장, Esc는 취소입니다.",
      "내용을 모두 지우고 저장하면 원래 글이 유지됩니다.",
    ],
  },
  {
    title: "삭제",
    items: [
      "항목 오른쪽 ✕ 버튼으로 하나씩 지웁니다.",
      "'완료한 항목 지우기' 버튼은 완료한 항목을 한꺼번에 지웁니다. 완료한 항목이 없으면 비활성화됩니다.",
    ],
  },
  {
    title: "필터로 보기",
    items: [
      "'전체 / 진행중 / 완료' 탭으로 목록을 나눠 볼 수 있습니다.",
    ],
  },
  {
    title: "저장",
    items: [
      "모든 내용은 이 브라우저에 자동 저장되어 새로고침해도 유지됩니다.",
      "서버에는 저장되지 않으므로 다른 기기나 브라우저에서는 보이지 않습니다.",
    ],
  },
];

export default function Guide() {
  return (
    <main className="app">
      <h1>사용법 안내</h1>
      <p className="guide-lead">오늘의 할 일 앱으로 할 수 있는 일을 알려 드립니다.</p>
      {SECTIONS.map((section) => (
        <section key={section.title} className="guide-section">
          <h2>{section.title}</h2>
          <ul>
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
      <a className="guide-link" href="#/">
        ← 할 일 목록으로 돌아가기
      </a>
    </main>
  );
}
