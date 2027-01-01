/* Shelfie spread: the name and a paper bookshelf (left), why it was built (right). */
import { canvas, text, tag, number, footer, wrap } from "./pages.js";

const INK = "#211f1b", BLUE = "#2946c7", YELLOW = "#f4d56d";
export const SHELFIE_URL = "https://useshelfie.cc/";

export async function makeShelfiePage() {
  const [screen, mascot, dracula, gatsby] = await Promise.all(
    ["shelfie-screen.png", "shelfie-mascot.webp", "cover-dracula.webp", "cover-gatsby.webp"].map(async (file) => {
      const image = new Image(); image.src = `art/${file}`;
      await image.decode().catch(() => {});
      return image;
    }));
  const [base] = canvas(); const g = base.getContext("2d");
  tag(g, "06 / FOURTH BUILD", 80, 118);
  text(g, "Shelfie", 76, 340, 128, INK, 800);
  wrap(g, "A virtual bookshelf for every book you've read.", 80, 440, 50, "#5f594f", 500, 1000);
  const w = 596, left = 600 - w / 2, top = 570, h = 1300;
  g.save(); g.shadowColor = "rgba(30,25,15,.32)"; g.shadowBlur = 40; g.shadowOffsetY = 16;
  g.fillStyle = "#1d1c1b"; g.beginPath(); g.roundRect(left - 14, top - 14, w + 28, h + 28, 94); g.fill(); g.restore();
  g.save(); g.beginPath(); g.roundRect(left, top, w, h, 80); g.clip();
  g.fillStyle = "#fafaf7"; g.fillRect(left, top, w, h);
  if (screen.naturalWidth) { g.imageSmoothingQuality = "high"; g.drawImage(screen, left, top, w, w * screen.naturalHeight / screen.naturalWidth); }
  g.restore();

  // The page is painted once. Only the paper cutouts are redrawn on top of it.
  const art = document.createElement("canvas"); art.width = base.width; art.height = base.height;
  const a = art.getContext("2d");
  const paper = (x, y, turn, draw) => {
    a.save(); a.translate(x, y); a.rotate(turn);
    a.shadowColor = "rgba(30,25,15,.28)"; a.shadowBlur = 18; a.shadowOffsetY = 12;
    draw(); a.restore();
  };
  const book = (image, w, h) => {
    a.fillStyle = "#fff"; a.fillRect(-w / 2 - 10, -h / 2 - 10, w + 20, h + 20); a.shadowColor = "transparent";
    if (image.naturalWidth) a.drawImage(image, -w / 2, -h / 2, w, h);
  };
  const draw = (time = 0) => {
    // Poses snap between a few positions, like animation shot on paper.
    const pose = (period, steps) => Math.sin(Math.floor((time % period) / period * steps) / steps * Math.PI * 2);
    const one = pose(1800, 3), two = pose(2400, 4), three = pose(3000, 3);
    a.drawImage(base, 0, 0);
    paper(150, 760 + one * 10, -0.14 + two * 0.04, () => book(dracula, 150, 228));
    paper(1048, 900 + two * 12, 0.12 - one * 0.04, () => book(gatsby, 150, 218));
    paper(160, 1270 - Math.abs(one) * 22, three * 0.07, () => {
      a.fillStyle = "#fff"; a.beginPath(); a.arc(0, 0, 118, 0, Math.PI * 2); a.fill(); a.shadowColor = "transparent";
      if (mascot.naturalWidth) { const h = 200, w = h * mascot.naturalWidth / mascot.naturalHeight; a.drawImage(mascot, -w / 2, -h / 2, w, h); }
    });
    paper(1045, 1300 + three * 8, one * 0.16, () => {
      a.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 ? 38 : 82, t = -Math.PI / 2 + i * Math.PI / 5;
        a.lineTo(Math.cos(t) * r, Math.sin(t) * r);
      }
      a.closePath(); a.lineJoin = "round"; a.strokeStyle = "#fff"; a.lineWidth = 18; a.stroke(); a.shadowColor = "transparent";
      a.fillStyle = "#f2b33d"; a.fill();
    });
  };
  draw();
  return { canvas: art, draw };
}

export function makeShelfieWhyPage() {
  const [art] = canvas(); const g = art.getContext("2d");
  tag(g, "06 / FOURTH BUILD", 80, 118);
  text(g, "Why I built it", 76, 300, 112, INK, 800);
  let y = 430;
  ["I saw someone on Twitter make something really cool for a clothing line, and I wondered if I could build something like that myself, fast.",
    "Shelfie was my way of finding out."].forEach((p) => { y += wrap(g, p, 80, y, 50, INK, 400, 1030).length * 50 * 1.38 + 30; });
  y += 70;
  text(g, "How it works", 80, y, 62, INK, 700);
  y += 105;
  ["Add books by search, scan or hand", "Pick a theme for your shelf", "Share it with a link"].forEach((label, i) => {
    const top = y + i * 108;
    g.fillStyle = BLUE; g.beginPath(); g.arc(112, top - 16, 35, 0, Math.PI * 2); g.fill();
    text(g, String(i + 1), 112, top, 42, "#fff", 700, "Bricolage Grotesque", "center");
    text(g, label, 176, top, 44, INK, 500);
  });
  g.save(); g.translate(850, 1360); g.rotate(-0.05);
  g.shadowColor = "rgba(30,25,15,.28)"; g.shadowBlur = 18; g.shadowOffsetY = 10;
  g.fillStyle = YELLOW; g.fillRect(-235, -70, 470, 140); g.shadowColor = "transparent";
  text(g, 'a "can I do it?" project', 0, 18, 54, INK, 600, "Caveat", "center"); g.restore();
  footer(g, "Shelfie  /  the story"); number(g, 11);
  return art;
}
