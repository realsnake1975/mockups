// 사이트 링크는 여기 한 곳에서만 바꿔요. 빈 값("")인 링크는 아직 준비 중으로 처리돼요.
// preview: true  → 준비 중 링크를 주황 점선으로 보여주고, 누르면 "준비 중" 안내가 떠요.
// preview: false → 준비 중 링크는 화면에서 숨겨요. 실제로 공개할 때 false로 바꿔요.
window.RS_SITE = {
  preview: true,
  signupUrl: "",   // 가입 페이지 주소
  serviceUrl: "",  // 서비스 주소(끝에 / 없이). Claude 커넥터 주소는 이 주소 + /mcp 로 만들어져요.
  youtubeUrl: "",  // 예: https://www.youtube.com/@채널
  tiktokUrl: "",   // 예: https://www.tiktok.com/@아이디
  instagramUrl: "",// 예: https://www.instagram.com/아이디
  email: ""        // 문의 이메일
};
