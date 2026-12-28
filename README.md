# 내 웹앱 모음

직접 만든 웹앱과 모아 둔 링크를 한곳에 정리한 사이트입니다.

1. **게임**: 내가 만든 웹앱 게임
2. **업무용**: 내가 만든 업무용 웹앱
3. **북마크**: 다른 곳에서 가져온 웹앱 링크 (분류별)

**▶ 바로가기: https://jiyeon8381.github.io/web_game/**

## 게임 목록

| 게임 | 설명 | 플레이 |
| --- | --- | --- |
| Flappy Bird(ai) | AI 카메라로 몸을 움직여 새를 날리고 파이프 사이를 통과하는 게임 | [바로가기](https://jiyeon8381.github.io/web_game/FlappyBird-ai/index.html) |
| 랜덤 미로 | 매번 새로 만들어지는 5×5~10×10 미로에서 출구를 찾아 탈출하는 게임 (티처블 머신 손동작 조작 지원) | [바로가기](https://jiyeon8381.github.io/web_game/Maze/index.html) |

> AI 카메라를 쓰는 게임은 브라우저에서 카메라 권한을 허용해야 합니다.

## 폴더 구조

```
./
├── index.html          # 목록 화면
├── apps.js             # 목록 내용 (항목 추가는 여기서)
├── FlappyBird-ai/      # 앱별 폴더
│   └── index.html
└── Maze/
    └── index.html
```

## 항목 추가하기

모든 목록은 `apps.js` 한 파일에서 관리합니다. `main` 브랜치에 push하면 1~2분 뒤 GitHub Pages에 반영됩니다.

### 게임, 업무용 웹앱

게임은 `GAMES`, 업무용은 `WORK_APPS` 배열에 추가합니다.

```js
// 이 저장소에 폴더로 넣은 앱
{ title: "이름", folder: "폴더명", description: "설명", icon: "🎯", color: "linear-gradient(...)" },

// 다른 곳에 올린 앱
{ title: "이름", url: "https://...", description: "설명", icon: "📊" },
```

### 북마크

`BOOKMARKS` 배열에 추가합니다.

```js
{ title: "이름", url: "https://...", category: "수업·교육", description: "설명", source: "출처", added: "2026-12-28" },
```

`category`에 새 이름을 적으면 분류 버튼이 자동으로 생깁니다. 버튼의 순서와 아이콘은 `BOOKMARK_CATEGORIES`에서 정합니다.
