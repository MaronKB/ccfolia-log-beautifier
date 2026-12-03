# CCFOLIA Log Beautifier

코코포리아(CCFOLIA)에서 내보낸 TRPG 채팅 로그 HTML을 CCFOLIA·Roll20·MRKB 스타일로 다시 꾸며 HTML·PDF로 내보내는
공개 도구. 서버 없이 브라우저 안에서만 동작하는 React + Vite 정적 앱이다. 공통 틀은 `../kit`(로컬 `file:` 의존).

계획 문서와 작업 현황: 계획은 `../mrkb-domains/.plans/`, 진행 중 계획의 인계용 현황은 `../mrkb-domains/.handoff/{계획 파일명}`(커밋 안 함, 형식은 `~/.claude/rules/handoff.md`).

규칙: 프런트는 `../kit/docs/rules/naming-and-folders.md`(FSD 2.1·이름 규칙), 주석은 `../kit/docs/rules/comments.md`,
kit 앱 공통 함정은 `../kit/docs/rules/apps.md`.

## 구조

```
src/
  app/                      진입 레이아웃(머리글·사용법·바닥글), 전역 스타일
  pages/log-beautifier/     화면 하나
    model/   로그 파싱(parse-ccfolia-log), 판정·상태 변화 줄(log-line), 작업(log-store: IndexedDB 보존·되돌리기),
             등장인물 설정 파일(actor-preset), 화면 설정(options-store, localStorage)
    lib/     초상(actor-avatar: 결정·축소·identicon), 목록 스타일(log-list-style), HTML 내려받기·인쇄(export-log)
    config/  스킨 목록·바탕색, PDF 폭·비율
    ui/      log-skins.css(내보낸 HTML에 그대로 들어가는 스킨 5종), ListLogMessage(인쇄·내보내기 전체 목록),
             PanelLog(왼쪽 패널: 파일·스킨·탭·등장인물·옵션), ToolbarLog(되돌리기·내보내기),
             PreviewLog(가상 목록·메시지 편집), shared/ItemLogMessage(모든 스킨이 같이 쓰는 메시지 마크업)
  shared/assets/            스킨 아이콘, 기본 초상
```

## 명령

- 개발: `bun run dev`(127.0.0.1:5190)
- 검사: `bun run typecheck`, `bun run lint`, `bun run lint:fsd`, `bun run format:fix`
- kit를 고치면 `bun install`로 다시 받는다(`file:` 의존은 복사본이다)
- 배포: `bun run deploy` — 빌드 → `/srv/mrkb/apps/ccfolia-log-beautifier/releases/<시각>` → `current` 교체.
  nginx는 mrkb-domains `scripts/server/nginx/sites/apps.mrkb.kr.conf`의 `/ccfolia-log-beautifier/`.

## 알아 둘 것

- 내보낸 HTML은 앱 없이 열린다. 스킨 CSS는 `?raw`로 넣고, 초상은 목록 머리의 CSS 변수(`--avatar-n`)에 캐릭터당 한 번만
  데이터 URL로 두며 메시지는 `var(--avatar-n)`만 가리킨다. 기본 초상도 `?inline`, 자동 아바타도 minidenticons SVG로 넣는다.
  글꼴만 Pretendard CDN 스타일시트를 링크한다.
- HTML은 `react-dom/server` 대신 떨어진 div에 `createRoot` + `flushSync`로 그려 `innerHTML`을 쓴다(서버 렌더러 약 500KB를
  번들에서 뺐다).
- 고른 초상은 짧은 변 160px webp로 줄여 둔다(GIF는 원본).
- 코코포리아 로그의 줄바꿈은 본문 `<span>` 안 `<br>`이다. `textContent`로 읽으면 사라진다. 샘플은
  `../mrkb-domains/.samples/ccfolia/`.
- 작업(로그·등장인물·탭·편집)은 IndexedDB `ccfolia-log-work`에 남고, 되돌리기 기록은 메모리에만 있다.
- PDF는 `flushSync`로 인쇄 전용 목록을 그린 뒤 `@page` 크기를 넣고 `window.print()`한다. 크롬 인쇄 페이지 높이 한도가
  14,400px라 "최대"는 그 값이다.
- 스킨 색은 내보낸 파일에 토큰이 없으므로 `log-skins.css`·`config/log-skins.ts`에 직접 쓴다. 메시지 마크업은 스킨과
  무관하게 하나이고(`.channel`·`.avatar`·`.body > .head + .line.is-{text,dice,status}`), 배치는 CSS만 바꾼다.
- 종이 스킨은 Noto Serif KR을 쓴다. 앱은 `@fontsource`로 싣고, 내보낸 HTML은 종이 스킨일 때만 Google Fonts를 링크한다.
- 디자인 시안: https://claude.ai/artifact/YJMUZhHnqCs3Y7JgJqoseb (A 작업대 채택)
- 파일은 서버로 보내지 않는다. 외부 요청은 내보낸 HTML의 글꼴뿐이다.
