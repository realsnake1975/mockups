// 사이트 링크는 여기 한 곳에서만 바꿔요. 빈 값("")인 링크는 아직 준비 중으로 처리돼요.
// preview: true  → 준비 중 링크를 주황 점선으로 보여주고, 누르면 "준비 중" 안내가 떠요.
// preview: false → 준비 중 링크는 화면에서 숨겨요. 실제로 공개할 때 false로 바꿔요.
window.RS_SITE = {
  preview: false,
  signupUrl: "",            // 가입 페이지 주소. 비어 있고 signupComingSoon이 true면 "가입 준비 중"으로 보여요.
  signupComingSoon: true,
  serviceUrl: "https://jkw-studio.tail139a94.ts.net", // 서비스 주소(끝에 / 없이). 커넥터 주소는 이 주소 + /mcp
  youtubeUrl: "https://www.youtube.com/@RealsnakeStudio",
  tiktokUrl: "",            // 틱톡 주소를 받으면 넣어요. 비어 있으면 숨겨요.
  instagramUrl: "https://www.instagram.com/realsnake.studio/",
  email: "realsnake1975@gmail.com"
};
