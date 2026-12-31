const c = document.querySelector("canvas").getContext("2d"),
  s = document.querySelector("input"),
  out = document.querySelector(".out");
const width = (x) =>
  160 * (1 - (s.value / 100) * Math.exp(-(((x - 350) / 90) ** 2)));
const dots = Array.from({ length: 90 }, () => ({
  x: Math.random() * 700,
  y: Math.random() * 1.7 - 0.85,
}));
let guess;
const info = () =>
  (out.textContent = `You guessed ${guess}. Width: ${Math.round(100 - s.value)}% · Speed in the narrow part: ${(1 / (1 - s.value / 100) ** 2).toFixed(1)}×`);
document.querySelectorAll("#guess button").forEach(
  (b) =>
    (b.onclick = () => {
      guess = b.textContent.toLowerCase();
      s.disabled = false;
      document.querySelector("#guess").hidden = true;
      out.textContent = `You guessed ${guess}. Now move the slider and watch.`;
    }),
);
s.oninput = info;
(function draw() {
  c.clearRect(0, 0, 700, 260);
  c.beginPath();
  for (let x = 0; x <= 700; x += 5) c.lineTo(x, 130 - width(x) / 2);
  for (let x = 700; x >= 0; x -= 5) c.lineTo(x, 130 + width(x) / 2);
  c.fillStyle = "#fbd5d5";
  c.fill();
  c.strokeStyle = "#9f1239";
  c.lineWidth = 5;
  c.stroke();
  c.fillStyle = "#be123c";
  for (const d of dots) {
    d.x = (d.x + 1.3 * (160 / width(d.x)) ** 2) % 700;
    c.beginPath();
    c.arc(d.x, 130 + (d.y * width(d.x)) / 2, 5, 0, 7);
    c.fill();
  }
  requestAnimationFrame(draw);
})();
