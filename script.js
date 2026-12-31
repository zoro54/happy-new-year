const HER_NAME = "My Love";
const MESSAGE = `Thank you for making my year so special.
Every day with you is my favorite day.
I can't wait to make more memories with you in 2027.
I love you ❤️`;
const FROM = "Your husband";
// envelope
const SECRET_MESSAGE = `One more thing, my wife...
You're the best thing that has ever happened in 
my life, and I'm so grateful that I got to meet someone like you.
You came to my life and so many things feel better without
even realizing it. You even make my normal days feel special,
and even the smallest moment with you mean so much to  me.

Thank you for being part of my life, my beautiful wife.
I'm so lucky to have you. I hope we get to experience 
many more beautiful moments together. 💕`;
// ==================================

const canvas = document.getElementById("sky");
const ctx = canvas.getContext("2d");
let sparks = [];

function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
addEventListener("resize", resize);
resize();

function firework(x = Math.random() * canvas.width, y = Math.random() * canvas.height * 0.6) {
  const hue = Math.random() * 360;
  for (let i = 0; i < 70; i++) {
    const a = Math.random() * Math.PI * 2, s = Math.random() * 4 + 1;
    sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, hue });
  }
}

function animate() {
  ctx.fillStyle = "rgba(11,8,32,0.22)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  for (const p of sparks) {
    p.x += p.vx; p.y += p.vy; p.vy += 0.04; p.life -= 0.012;
    ctx.fillStyle = `hsla(${p.hue},100%,65%,${Math.max(p.life, 0)})`;
    ctx.fillRect(p.x, p.y, 3, 3);
  }
  sparks = sparks.filter(p => p.life > 0);
  requestAnimationFrame(animate);
}
animate();

document.getElementById("heart").onclick = () => {
  document.getElementById("start").classList.add("hidden");
  document.getElementById("card").classList.remove("hidden");
  document.getElementById("title").textContent = `Happy New Year 2027, ${HER_NAME}!`;

  firework();
  setInterval(firework, 700);

  const text = Array.from(`${MESSAGE}\n\n— ${FROM}`);
  const box = document.getElementById("msg");
  let i = 0;
  const typing = setInterval(() => {
    box.textContent += text[i++];
    if (i >= text.length) {
      clearInterval(typing);
      const mail = document.getElementById("mail");
      mail.classList.remove("hidden");
      mail.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, 55);
};

document.getElementById("mail").onclick = () => {
  document.getElementById("mail").classList.add("hidden");
  const secret = document.getElementById("secret");
  secret.textContent = SECRET_MESSAGE;
  secret.classList.remove("hidden");
  secret.scrollIntoView({ behavior: "smooth", block: "nearest" });
};

addEventListener("pointerdown", e => firework(e.clientX, e.clientY));