# RealsnakeStudio 브랜드 사이트

시안 B(편집 타임라인)로 만든 정적 사이트예요. 빌드 없이 폴더 통째로 GitHub Pages, Netlify, 서버의 정적 폴더 어디에 올려도 돼요.

## 공개 전에 할 일
`js/config.js`의 빈 값을 채우고 `preview`를 `false`로 바꿔요.
- `signupUrl`: 가입 페이지 주소
- `serviceUrl`: 서비스 주소. Claude 커넥터 주소(`/mcp`)와 Claude Code 명령이 여기서 만들어져요.
- `youtubeUrl`, `tiktokUrl`, `instagramUrl`: 채널 주소 (비워 두면 숨겨요)
- `email`: 문의 이메일

`preview: true`인 동안은 비어 있는 링크가 주황 점선으로 보이고, 누르면 "준비 중" 안내가 떠요.

## 파일
- `index.html`: 페이지
- `css/theme.css`: 로고 핑크(#ff4f7b)로 만든 테마 토큰과 색 규칙 (밝게·어둡게)
- `css/site.css`: 레이아웃과 움직임
- `js/site.js`: 링크 연결, 밝게/어둡게, 모바일 메뉴, 첫 화면 재생 헤드, 대화 등장, 영상 재생 버튼
- `media/chat-demo.mp4`: Claude 대화 데모 영상 (Remotion 소스는 `../site-video-src/`)

## 적용한 스킬
web-theme-builder(색 토큰), frontend-design(레이아웃·글꼴), ui-design-workflow(버튼 역할별 색), animate(움직임), frustration-checks(1440px·390px 점검: 가로 스크롤, 44px 터치 영역, alt, 키보드, 줄이기 설정).
