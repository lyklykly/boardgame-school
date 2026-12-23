# Flipped Mini Games

처음 보드게임을 하는 사람이 규칙 → 퀴즈 → 컴퓨터 친구(CP1, CP2)와 실제 플레이 순서로 배우는 웹 게임 모음입니다.
설치 없이 아이폰·아이패드·PC 브라우저에서 바로 열립니다.

**▶ 바로 플레이: [https://lyklykly.github.io/boardgame-school/](https://lyklykly.github.io/boardgame-school/)**

## 게임 목록

- [`sweet-workshop/`](https://lyklykly.github.io/boardgame-school/sweet-workshop/) — **Gem Workshop - Splendor** (영어로 플레이): gem token을 모아 development card를 사고, bonus로 할인을 받고, noble의 방문을 받아 prestige point 15점을 모으는 게임. 2~3명.
- [`number-stairs/`](https://lyklykly.github.io/boardgame-school/number-stairs/) — **Number Stairs - The Game** (영어로 플레이): 2~99 숫자 카드 98장을 ascending 더미 2개, descending 더미 2개에 다 같이 내려놓는 협력 게임. backwards trick, 정확한 숫자 말하기 금지. 2~3명.
- [`wild-patch/`](https://lyklykly.github.io/boardgame-school/wild-patch/) — **Wild Patch - Cascadia** (영어로 플레이): habitat tile과 wildlife token을 한 쌍씩 골라 environment를 넓히는 게임. Wildlife Scoring Card는 A 카드 기준. 2~3명, 20턴.
- [`tile-trail/`](https://lyklykly.github.io/boardgame-school/tile-trail/) — **Tile Trail - Rummikub** (영어로 플레이): 숫자 타일로 run과 group을 만들어 rack을 먼저 비우는 게임. initial meld 30점, manipulation, joker, 1분 타이머(선택). 2~3명.

## GitHub Pages로 공개하기

1. 이 `boardgame-school` 폴더 내용을 새 GitHub 저장소에 올립니다.
2. 저장소 **Settings → Pages** 에서 Source를 `Deploy from a branch`, 브랜치 `main`, 폴더 `/ (root)` 로 저장합니다.
3. 잠시 뒤 `https://<내아이디>.github.io/<저장소이름>/` 주소로 누구나 접속할 수 있습니다.

## 참고

- 실제 보드게임을 하기 전에 규칙과 영어를 미리 익히는 비영리 교육용 연습 페이지입니다. 규칙, 점수, 용어는 제목 뒤의 실제 게임을 따랐고, 그림과 설명은 직접 만들었습니다. 공식 게임이 아닙니다.
- 서버가 필요 없는 정적 파일입니다. 게임 진행 상황은 각자의 브라우저(localStorage)에 저장됩니다.
- 사람 대 컴퓨터(CP1, CP2) 방식입니다. 여러 사람이 각자 기기에서 같은 판을 하려면 별도의 실시간 서버가 필요합니다.
