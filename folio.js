/* Folio spread: the app's dashboard (left) and why it was built (right).
   Both pages are painted once, like the Edible spread. */
import { canvas, text, tag, number, footer, wrap } from "./pages.js";

const INK = "#211f1b", GREEN = "#0b7a3b", BRIGHT = "#00c853", YELLOW = "#f4d56d";
export const FOLIO_URL = "https://www.ngxfolio.cc/";

const load = async (src) => {
  const image = new Image(); image.src = src;
  await image.decode().catch(() => {});
  return image;
};
function page() {
  const [paper] = canvas();
  return [paper, paper.getContext("2d")];
}

// A paper cutout: a shape with a white edge and a soft shadow, slightly turned.
function cutout(g, x, y, turn, draw) {
  g.save(); g.translate(x, y); g.rotate(turn);
  g.shadowColor = "rgba(30,25,15,.25)"; g.shadowBlur = 14; g.shadowOffsetY = 10;
  draw();
  g.restore();
}
function coin(g, r) {
  const disc = (radius, fill) => { g.fillStyle = fill; g.beginPath(); g.arc(0, 0, radius, 0, Math.PI * 2); g.fill(); };
  disc(r, "#fff"); g.shadowColor = "transparent";
  disc(r - 8, "#e9b53c"); disc(r - 18, "#f4d56d");
  text(g, "\u20a6", 0, r * .34, r * .95, "#7a5510", 800, "Bricolage Grotesque", "center");
}
function candles(g) {
  g.fillStyle = "#fff"; g.beginPath(); g.roundRect(-68, -78, 136, 156, 18); g.fill(); g.shadowColor = "transparent";
  [[-40, 6, 58, "#e5484d"], [0, -20, 64, BRIGHT], [40, -52, 76, BRIGHT]].forEach(([x, top, h, colour]) => {
    g.fillStyle = colour; g.fillRect(x - 3, top - 14, 6, h + 28); g.beginPath(); g.roundRect(x - 13, top, 26, h, 5); g.fill();
  });
}
function bell(g) {
  const shape = () => {
    g.beginPath(); g.moveTo(-52, 30); g.quadraticCurveTo(-36, 16, -36, -10);
    g.bezierCurveTo(-36, -68, 36, -68, 36, -10); g.quadraticCurveTo(36, 16, 52, 30); g.closePath();
  };
  g.lineJoin = "round"; g.strokeStyle = "#fff"; g.lineWidth = 20; shape(); g.stroke(); g.shadowColor = "transparent";
  g.fillStyle = "#f2b33d"; shape(); g.fill();
  g.beginPath(); g.arc(0, 44, 14, 0, Math.PI); g.fill();
  g.beginPath(); g.arc(0, -57, 9, 0, Math.PI * 2); g.fill();
}
function sticky(g, x, y, w, h, lines, size, turn = 0.07) {
  g.save(); g.translate(x, y); g.rotate(turn);
  g.shadowColor = "rgba(30,25,15,.28)"; g.shadowBlur = 18; g.shadowOffsetY = 10;
  g.fillStyle = YELLOW; g.fillRect(-w / 2, -h / 2, w, h); g.shadowColor = "transparent";
  lines.forEach((line, i) => text(g, line, 0, size * .3 + (i - (lines.length - 1) / 2) * size * .95, size, INK, 600, "Caveat", "center"));
  g.restore();
}

export async function makeFolioPage() {
  const [logo, dash] = await Promise.all([load("art/folio-logo.png"), load("art/folio-dash.png")]);
  const [art, g] = page();
  tag(g, "05 / THIRD BUILD", 80, 118);
  if (logo.naturalWidth) {
    g.save(); g.shadowColor = "rgba(20,40,25,.22)"; g.shadowBlur = 22; g.shadowOffsetY = 8;
    g.fillStyle = "#111"; g.beginPath(); g.roundRect(80, 176, 124, 124, 30); g.fill(); g.restore();
    g.save(); g.beginPath(); g.roundRect(80, 176, 124, 124, 30); g.clip(); g.drawImage(logo, 80, 176, 124, 124); g.restore();
  }
  text(g, "Folio", 232, 280, 116, INK, 800);
  text(g, "Know what your NGX portfolio is really worth.", 80, 368, 44, GREEN, 600);

  const w = 696, left = 600 - w / 2, top = 440;
  g.save(); g.shadowColor = "rgba(20,40,25,.32)"; g.shadowBlur = 40; g.shadowOffsetY = 16;
  g.fillStyle = "#2f2d2a"; g.beginPath(); g.roundRect(left - 20, top - 20, w + 40, 1300, 120); g.fill(); g.restore();
  g.save(); g.beginPath(); g.roundRect(left, top, w, 1300, 100); g.clip();
  g.fillStyle = "#0a0a0a"; g.fillRect(left, top, w, 1300);
  if (dash.naturalWidth) { g.imageSmoothingQuality = "high"; g.drawImage(dash, left, top, w, w * dash.naturalHeight / dash.naturalWidth); }
  g.restore();

  cutout(g, 112, 650, -0.15, () => coin(g, 70));
  cutout(g, 112, 1110, 0.1, () => candles(g));
  cutout(g, 1088, 640, 0.18, () => bell(g));
  cutout(g, 1088, 1010, -0.12, () => coin(g, 52));
  sticky(g, 978, 215, 385, 200, ["no more", "spreadsheets"], 66);
  return art;
}

export function makeFolioWhyPage() {
  const why = ["Around mid-year I started investing more, but I didn't really understand dividends: when they'd come, or how much I'd get. My broker app, Meritrade, only showed my stocks.",
    "So I built Folio: stocks and dividends in one dashboard, plus a view of what my portfolio could earn me in the years ahead."];
  const [art, g] = page();
  tag(g, "05 / THIRD BUILD", 80, 118);
  text(g, "Why I built it", 76, 300, 112, INK, 800);
  let y = 430;
  why.forEach((paragraph) => { y += wrap(g, paragraph, 80, y, 50, INK, 400, 1030).length * 50 * 1.38 + 40; });
  y += 6;
  text(g, "How it works", 80, y, 62, INK, 700);
  y += 105;
  ["Upload your Meristem contract notes", "See your stocks and dividends together", "Project your income for the years ahead"].forEach((label, i) => {
    const top = y + i * 108;
    g.fillStyle = GREEN; g.beginPath(); g.arc(112, top - 16, 35, 0, Math.PI * 2); g.fill();
    text(g, String(i + 1), 112, top, 42, "#fff", 700, "Bricolage Grotesque", "center");
    text(g, label, 176, top, 44, INK, 500);
  });
  sticky(g, 615, 1401, 900, 124, ["PS: works with Meristem contract notes, including", "Meritrade trades. More brokers coming soon."], 46, 0.018);
  footer(g, "Folio  /  the story"); number(g, 9);
  return art;
}
