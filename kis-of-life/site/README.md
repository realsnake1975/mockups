# KIS OF LIFE 브랜드 사이트

빌드 없이 그대로 올리는 정적 사이트예요. 폴더 통째로 GitHub Pages, Netlify, 서버의 정적 폴더 어디에 올려도 돼요.

## 공개 전에 할 일
`js/config.js`의 빈 값을 채우고 `preview`를 `false`로 바꿔요.
- `signupUrl`: 가입·로그인 주소
- `serviceUrl`: 서비스 주소. Claude 커넥터 주소(`/mcp`)와 Claude Code 명령이 여기서 만들어져요.
- `appUrl`: 안드로이드 앱 받는 곳
- `email`, `githubUrl`: 문의처 (비워 두면 숨겨요)

`preview: true`인 동안은 비어 있는 링크가 주황 점선으로 보이고, 누르면 "준비 중" 안내가 떠요.

## 파일
- `index.html`: 페이지
- `css/theme.css`: 로고 색으로 만든 테마 토큰 (라이트·다크)
- `css/site.css`: 레이아웃과 애니메이션
- `js/site.js`: 링크 연결, 24시간 시장 시간표, 대화 등장 애니메이션, 탭, 영상 재생 버튼
- `media/chat-demo.mp4`: Claude 대화 데모 영상 (Remotion 소스는 시안 저장소 `kis-of-life/brand-v3/video-src/`)
- `img/og.png`: 링크 공유 미리보기 이미지
