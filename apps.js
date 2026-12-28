// ─────────────────────────────────────────────────────────────
// 사이트에 보이는 목록은 모두 이 파일에서 관리합니다.
// 항목을 추가할 때는 { ... }, 한 덩어리를 복사해 내용을 바꾸면 됩니다.
//
// 공통 항목
//   title       이름 (필수)
//   description 한두 줄 설명
//   icon        이모지
//   color       카드 윗부분 배경색 (생략 가능)
// 주소는 둘 중 하나만 적습니다.
//   folder      이 저장소 안의 폴더 이름 (그 안의 index.html이 열립니다)
//   url         다른 곳에 올린 앱의 전체 주소 (https://...)
// ─────────────────────────────────────────────────────────────

// 1. 내가 만든 웹앱 게임
const GAMES = [
  {
    title: "Flappy Bird(ai)",
    folder: "FlappyBird-ai",
    description: "AI 카메라로 몸을 움직여 새를 날리고 파이프 사이를 통과하세요.",
    icon: "🐦",
    color: "linear-gradient(135deg, #4ec0ca 0%, #7dd87d 100%)",
  },
  {
    title: "랜덤 미로",
    folder: "Maze",
    description: "매번 새로 만들어지는 5×5~10×10 미로에서 출구를 찾아 탈출하세요.",
    icon: "🧩",
    color: "linear-gradient(135deg, #f7a35c 0%, #f76b8a 100%)",
  },
];

// 2. 내가 만든 업무용 웹앱
const WORK_APPS = [
  // {
  //   title: "앱 이름",
  //   url: "https://...",
  //   description: "어떤 업무에 쓰는 앱인지",
  //   icon: "📊",
  //   color: "linear-gradient(135deg, #5b8def 0%, #6fd3e8 100%)",
  // },
];

// 3. 북마크 (다른 곳에서 가져온 웹앱)
// 버튼은 이 순서대로 나오고, 링크가 하나도 없는 분류는 화면에 나오지 않습니다.
const BOOKMARK_CATEGORIES = [
  { name: "수업·교과", icon: "📚" },
  { name: "게임", icon: "🎲" },
  { name: "업무 도구", icon: "🗂️" },
  { name: "AI 스킬", icon: "🤖" },
  { name: "만들기 도구", icon: "🛠️" },
  { name: "배우기·가이드", icon: "📖" },
  { name: "앱 모음", icon: "🔖" },
  { name: "생활·기타", icon: "📌" },
];

// category 위 분류 이름 중 하나 (새 이름을 적으면 버튼이 자동으로 생깁니다)
// source   만든 사람이나 출처 (생략 가능)
// added    추가한 날짜 "2026-12-28" (날짜순 정렬에 사용)
// image    미리보기 그림 주소 (생략하면 아이콘이 나옵니다)
const BOOKMARKS = [
  {
    title: "선생님의 바이브코딩 단톡방 보관함",
    url: "https://kimju.kr/vibe/",
    category: "앱 모음",
    description: "선생님들이 직접 만들어 단톡방에서 나눈 앱과 게임 모음",
    source: "kimju.kr",
    added: "2026-12-28",
  },
];
