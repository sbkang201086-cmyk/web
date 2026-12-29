let slides = [
  "/web/images/slide01.png",
  "/web/images/slide02.png",
  "/web/images/slide03.png",
  "/web/images/slide04.png",
  "/web/images/slide05.png",
  "/web/images/slide06.png",
  "/web/images/slide07.png",
  "/web/images/slide08.png",
  "/web/images/slide09.png",
  "/web/images/slide010.jpg",
  "/web/images/slide11.png",
  "/web/images/slide12.png",
  "/web/images/slide13.png",
  "/web/images/slide14.png",
  "/web/images/slide15.png",
  "/web/images/slide16.jpg",
  "/web/images/slide17.png"
];
let current = 0;
let activeSlide = null;
let renderVersion = 0;
const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2,"0");

function placeholder(img){ img.replaceWith(img.getAttribute("src")); }

function show(i, direction = 1, animate = true){
  current = (i + slides.length) % slides.length;
  const slideIndex = current;
  const version = ++renderVersion;
  const slider = $("slider");
  const img = new Image();
  img.alt = `포트폴리오 ${slideIndex+1}`;
  img.onload = () => {
    if (version !== renderVersion) return;
    const outgoing = activeSlide;
    img.style.transform = animate ? `translateX(${direction * 100}%)` : "translateX(0)";
    if (animate) {
      slider.append(img);
      requestAnimationFrame(() => {
        img.style.transform = "translateX(0)";
        if (outgoing) outgoing.style.transform = `translateX(${-direction * 100}%)`;
      });
      if (outgoing) {
        outgoing.addEventListener("transitionend", () => {
          if (outgoing !== activeSlide) outgoing.remove();
        }, {once:true});
      }
    } else {
      slider.replaceChildren(img);
    }
    activeSlide = img;
  };
  img.onerror = () => {
    if (version !== renderVersion) return;
    console.error(`슬라이드 이미지를 불러올 수 없습니다: ${slides[slideIndex]}`);
    activeSlide = null;
    slider.textContent = slides[slideIndex];
  };
  img.src = slides[current];
  $("num").textContent = `${pad(current+1)} / ${pad(slides.length)}`;
}

let autoplay;
function restartAutoplay(){
  clearInterval(autoplay);
  autoplay = setInterval(() => show(current+1), 2000);
}

$("prev").onclick = () => { show(current-1, -1); restartAutoplay(); };
$("next").onclick = () => { show(current+1, 1); restartAutoplay(); };
addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") { show(current-1, -1); restartAutoplay(); }
  if (e.key === "ArrowRight") { show(current+1, 1); restartAutoplay(); }
});
let startX = null;
$("slider").onpointerdown = e => startX = e.clientX;
$("slider").onpointerup = e => {
  if (startX !== null && Math.abs(e.clientX-startX) > 50) {
    const direction = e.clientX < startX ? 1 : -1;
    show(current + direction, direction);
    restartAutoplay();
  }
  startX = null;
};
$("slider").ondragstart = e => e.preventDefault();

// 고정 이미지가 없을 때 경로 표시
document.querySelectorAll(".slot img").forEach(img => {
  img.onerror = () => placeholder(img);
  if (img.complete && !img.naturalWidth) placeholder(img);
});

// 1440px 시안을 화면 너비에 맞춤
const fit = () => $("app").style.zoom = document.documentElement.clientWidth / 1440;
addEventListener("resize", fit);
fit();
show(0);
restartAutoplay();
