/* Front cover: paper scrapbook with stop-motion cutouts, shared by phone and desktop. */
const W = 1200, H = 1600;
const BLUE = "#2a46c0", PAPER = "#fffaf0", INK = "#1d1d1d";
const SANS = '"Bricolage Grotesque", Arial, sans-serif', HAND = "Caveat, cursive";

export const coverCanvas = document.createElement("canvas");
coverCanvas.width = W; coverCanvas.height = H;
const g = coverCanvas.getContext("2d");

// Largest font size up to `size` at which `value` fits inside `max` pixels.
function fit(value, weight, family, size, max) {
  g.font = `${weight} ${size}px ${family}`;
  const width = g.measureText(value).width;
  if (width > max) g.font = `${weight} ${Math.floor(size * max / width)}px ${family}`;
}
function shape(points, fill, shadow = true) {
  g.save();
  if (shadow) { g.shadowColor = "rgba(5,10,50,.35)"; g.shadowBlur = 28; g.shadowOffsetX = 8; g.shadowOffsetY = 18; }
  g.fillStyle = fill; g.beginPath();
  points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath(); g.fill(); g.restore();
}
const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
// Draws one cutout turned around its own centre.
function piece(x, y, degrees, draw) {
  g.save(); g.translate(x, y); g.rotate(degrees * Math.PI / 180); draw(); g.restore();
}

export function drawCover(time = 0) {
  // Poses snap between a few positions, like animation shot on paper.
  const pose = (period, steps) => Math.sin(Math.floor((time % period) / period * steps) / steps * Math.PI * 2);
  const a = pose(1800, 3), b = pose(2400, 4), c = pose(3000, 3);

  g.fillStyle = BLUE; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 2600; i++) {
    g.fillStyle = i % 2 ? "rgba(255,255,255,.07)" : "rgba(0,0,40,.07)";
    g.fillRect((i * 7919) % W, (i * 104729) % H, 3, 3);
  }

  // Title card and tape
  piece(600, 385, -2.5, () => {
    shape([[-505, -250], [510, -262], [502, -90], [512, 70], [498, 245], [120, 236], [-190, 250], [-500, 238], [-494, 40]], PAPER);
    g.fillStyle = INK; g.textAlign = "left";
    fit("my", 800, SANS, 190, 800); g.fillText("my", -420, -30);
    fit("portfolio.", 800, SANS, 215, 830);
    g.fillText("portfolio", -420, 160);
    g.fillStyle = BLUE; g.fillText(".", -420 + g.measureText("portfolio").width, 160);
  });
  piece(600, 128, -6, () => shape(box(-135, -42, 270, 84), "rgba(243,230,200,.88)", false));

  // Polaroid with a drawing of a laptop
  piece(480, 1070 + a * 9, 4 + a * 0.8, () => {
    shape(box(-320, -330, 640, 670), "#fff");
    shape(box(-275, -285, 550, 460), "#dbe6fb", false);
    shape(box(-185, -180, 370, 245), INK, false);
    shape(box(-158, -153, 316, 191), "#8fd0a0", false);
    shape([[-235, 100], [235, 100], [190, 62], [-190, 62]], "#777b86", false);
    g.fillStyle = "rgba(255,255,255,.85)";
    [[-128, -122, 150], [-128, -82, 220], [-128, -42, 110]].forEach(([x, y, w]) => g.fillRect(x, y, w, 16));
    g.fillStyle = INK; g.textAlign = "center";
    fit("things I built", 600, HAND, 112, 540); g.fillText("things I built", 0, 285);
  });

  // Leaf (FarmWise)
  piece(955 + b * 8, 800 - b * 10, b * 6, () => {
    g.save(); g.shadowColor = "rgba(5,10,50,.35)"; g.shadowBlur = 24; g.shadowOffsetY = 16;
    g.beginPath(); g.moveTo(-115, 110);
    g.bezierCurveTo(-120, -80, 20, -135, 135, -115);
    g.bezierCurveTo(140, 40, 40, 140, -115, 110);
    g.fillStyle = "#5fb36a"; g.fill(); g.shadowColor = "transparent";
    g.lineWidth = 16; g.strokeStyle = "#fff"; g.lineJoin = "round"; g.stroke();
    g.beginPath(); g.moveTo(-105, 102); g.quadraticCurveTo(-10, 30, 85, -70);
    g.lineWidth = 8; g.strokeStyle = "#2f6b3a"; g.stroke(); g.restore();
  });

  // Receipt (Casheer)
  piece(975, 1175 + c * 11, 3 - c * 3, () => {
    shape([[-100, -160], [100, -160], [100, 165], [66, 135], [33, 165], [0, 135], [-33, 165], [-66, 135], [-100, 165]], "#fff");
    g.fillStyle = "#9a9a9a";
    [[-95, 130], [-45, 130], [5, 80], [60, 130]].forEach(([y, w]) => g.fillRect(-65, y, w, 14));
  });

  // Name strip
  piece(320, 1468, -3, () => {
    shape(box(-230, -55, 460, 110), "#ffe27a");
    g.fillStyle = INK; g.textAlign = "center";
    fit("by Praise", 600, HAND, 96, 400); g.fillText("by Praise", 0, 28);
  });
}

/* Redraws a moving page a few times a second while it is on screen.
   `age` is how long the page has been showing, for one-off drawing-in effects. */
export function animatePage(magazine, art, draw, isShowing, every = 300) {
  draw();
  const refresh = () => {
    const engine = magazine.view?.engine;
    for (const sheet of engine?.sheets ?? []) {
      for (const { value } of Object.values(sheet.uniforms)) {
        if (value?.isTexture && value.image === art) { value.needsUpdate = true; engine.wake(); return; }
      }
    }
  };
  document.fonts.load(`800 200px "Bricolage Grotesque"`)
    .then(() => document.fonts.load("600 100px Caveat"))
    .catch(() => {})
    .then(() => { draw(); refresh(); });
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let since = null;
  window.setInterval(() => {
    if (!isShowing()) { since = null; return; }
    // Hold still during page turns so they stay smooth.
    if (document.hidden || magazine.turning || document.querySelector("dialog[open]")) return;
    since ??= performance.now();
    draw(performance.now(), performance.now() - since); refresh();
  }, every);
}
