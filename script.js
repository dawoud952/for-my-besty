const stages = {
  1: document.getElementById("stage-1"),
  2: document.getElementById("stage-2"),
  3: document.getElementById("stage-3"),
};

function showStage(num) {
  Object.values(stages).forEach((el) => el.classList.remove("active"));
  stages[num].classList.add("active");
}

document.getElementById("btn-to-2027").addEventListener("click", () => showStage(2));
document.getElementById("btn-enter-2027").addEventListener("click", () => showStage(3));
document.getElementById("btn-replay").addEventListener("click", () => showStage(1));

// خلفية النجوم
const canvas = document.getElementById("sky");
const ctx = canvas.getContext("2d");
let stars = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  stars = Array.from({ length: 90 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.8 + 0.4,
    a: Math.random(),
    s: Math.random() * 0.02 + 0.005,
  }));
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const st of stars) {
    st.a += st.s;
    const alpha = 0.35 + Math.sin(st.a) * 0.35;
    ctx.beginPath();
    ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 220, 242, ${alpha})`;
    ctx.fill();
  }
  requestAnimationFrame(draw);
}

window.addEventListener("resize", resize);
resize();
draw();
