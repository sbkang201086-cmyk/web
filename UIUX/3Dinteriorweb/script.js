// 시안 너비를 화면 너비에 맞춤
const page = document.querySelector(".page");
const fit = () => page.style.zoom = document.documentElement.clientWidth / page.dataset.width;
addEventListener("resize", fit);
fit();

// 화면 이동만 하는 예시입니다. 실제 로그인 인증은 서버가 필요합니다.
document.getElementById("login")?.addEventListener("submit", e => {
  e.preventDefault();
  location.href = "profile.html";
});
