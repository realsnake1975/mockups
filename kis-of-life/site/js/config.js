// 사이트 링크는 여기 한 곳에서만 바꿔요. 빈 값("")인 링크는 아직 준비 중으로 처리돼요.
// preview: true  → 준비 중 링크를 주황 점선으로 보여주고, 누르면 "준비 중" 안내가 떠요.
// preview: false → 준비 중 링크는 화면에서 숨겨요. 실제로 공개할 때 false로 바꿔요.
window.KIS_SITE = {
  preview: false,
  signupUrl: "https://jkw-mac-server.tail139a94.ts.net/",   // 가입·로그인 페이지 주소, 예: https://example.com/
  serviceUrl: "https://jkw-mac-server.tail139a94.ts.net",  // 서비스 주소(끝에 / 없이). Claude 커넥터 주소는 이 주소 + /mcp 로 만들어져요.
  appUrl: "",      // 안드로이드 앱 받는 곳 (플레이 스토어 또는 APK 주소)
  appComingSoon: true, // 앱 주소가 없을 때 "출시 준비 중"으로 보여줘요
  email: "realsnake1975@gmail.com", // 문의 이메일
  githubUrl: "",   // GitHub 주소 (넣지 않으면 숨겨요)
  privacyUrl: "https://jkw-mac-server.tail139a94.ts.net/privacy.html" // 개인정보 처리방침
};
