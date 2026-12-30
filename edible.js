/* Edible spread: a large still of the app (left) and why it was built (right).
   Both pages are painted once, so they cost nothing while the book is open. */
import { canvas, text, tag, number, footer, wrap } from "./pages.js";

const INK = "#211f1b", PURPLE = "#8b3ee8", YELLOW = "#f4d56d", GREY = "#6b7280";
export const EDIBLE_URL = "https://tryediblee.com/";

const load = async (src) => {
  const image = new Image(); image.src = src;
  await image.decode().catch(() => {});
  return image;
};
const draws = (image) => image.naturalWidth > 0;

function page() {
  const [paper] = canvas();
  return [paper, paper.getContext("2d")];
}
function card(g, x, y, w, h, r, fill) { g.fillStyle = fill; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); }
function cutout(g, image, x, y, size, turn) {
  if (!draws(image)) return;
  g.save(); g.translate(x, y); g.rotate(turn);
  g.shadowColor = "rgba(30,25,15,.25)"; g.shadowBlur = 14; g.shadowOffsetY = 10;
  const h = size * image.naturalHeight / image.naturalWidth;
  g.drawImage(image, -size / 2, -h / 2, size, h);
  g.restore();
}

// The logo file has dark corners outside its rounded square, so clip them off.
function logoTile(g, logo, x, y, size, radius) {
  if (!draws(logo)) return;
  g.save(); g.beginPath(); g.roundRect(x + 1, y + 1, size - 2, size - 2, radius); g.clip();
  g.drawImage(logo, x - size * .03, y - size * .03, size * 1.06, size * 1.06);
  g.restore();
}

/* The finished meal plan under the app's header, using the measurements of a
   real 590px wide screenshot of tryediblee.com. */
function planScreen(g, logo, photos) {
  const write = (value, x, y, size, color, weight, align = "left", spacing = 0) => {
    g.font = `${weight} ${size}px EdibleSans, "Open Sans", Arial, sans-serif`;
    g.letterSpacing = `${spacing}px`; g.textAlign = align; g.fillStyle = color;
    g.fillText(value, x, y);
    g.letterSpacing = "0px";
  };
  const soft = (x, y, w, h, r, border) => {
    g.save(); g.shadowColor = "rgba(17,24,39,.09)"; g.shadowBlur = 26; g.shadowOffsetY = 10;
    card(g, x, y, w, h, r, "#fff"); g.restore();
    if (border) { g.strokeStyle = "#e5e7eb"; g.lineWidth = 2; g.beginPath(); g.roundRect(x, y, w, h, r); g.stroke(); }
  };
  g.fillStyle = "#faf5fe"; g.fillRect(0, 0, 590, 1100);
  // Status bar
  write("8:16", 66, 51, 25, "#000", 700);
  card(g, 205, 15, 180, 50, 25, "#000");
  [6, 9, 13, 17].forEach((h, i) => card(g, 434 + i * 7.6, 51 - h, 5, h, 1, "#000"));
  g.strokeStyle = "#000"; g.lineWidth = 3.6; g.lineCap = "round";
  [13, 7].forEach((r) => { g.beginPath(); g.arc(484, 50, r, Math.PI * 1.25, Math.PI * 1.75); g.stroke(); });
  g.fillStyle = "#000"; g.beginPath(); g.arc(484, 49, 2.6, 0, Math.PI * 2); g.fill();
  card(g, 507, 34, 28, 17, 5, "#000"); card(g, 536, 39, 3, 7, 1, "#000");

  // The app header at its real size, drawn here so the text stays sharp.
  soft(18, 89, 555, 87, 43);
  logoTile(g, logo, 37, 113, 40, 9);
  write("Edible", 88, 141, 24, "#111827", 700);
  g.strokeStyle = "#e5e7eb"; g.lineWidth = 1.6; g.beginPath(); g.roundRect(216, 104, 244, 56, 28); g.stroke();
  g.fillStyle = "#689f38"; g.beginPath(); g.arc(244, 132, 21, 0, Math.PI * 2); g.fill();
  write("N", 244, 139, 20, "#fff", 600, "center");
  write("My Dashboard", 276, 139, 20, "#111827", 600);
  g.strokeStyle = "#9ca3af"; g.lineWidth = 2.2; g.beginPath(); g.moveTo(428, 129); g.lineTo(433, 134); g.lineTo(438, 129); g.stroke();
  g.strokeStyle = "#111827"; g.lineWidth = 3;
  [123, 132, 141].forEach((y) => { g.beginPath(); g.moveTo(519, y); g.lineTo(542, y); g.stroke(); });

  write("Your 5-Day Balanced", 295, 246, 36, "#111827", 600, "center");
  write("Meal Plan", 295, 289, 36, "#111827", 600, "center");
  write("GROUNDED IN 21 GROCERY ITEMS", 295, 326, 17, "#9ca3af", 600, "center", 2.2);

  g.translate(0, -382);
  write("Day 1", 48, 774, 30, "#111827", 700);
  [["BREAKFAST", "#92400e", "Breakfast Burritos", 850],
   ["LUNCH", "#065f46", "Chicken Quesadillas", 1038],
   ["DINNER", "#4c1d95", "Spaghetti and Meatballs", 1226]]
    .forEach(([meal, colour, name, y], i) => {
      write(meal, 48, y - 19, 16, colour, 700, "left", 1.6);
      soft(49, y, 492, 127, 24, true);
      const photo = photos[i];
      if (photo && draws(photo)) {
        const side = Math.min(photo.naturalWidth, photo.naturalHeight);
        g.save(); g.beginPath(); g.roundRect(71, y + 22, 84, 84, 16); g.clip();
        g.drawImage(photo, (photo.naturalWidth - side) / 2, (photo.naturalHeight - side) / 2, side, side, 71, y + 22, 84, 84);
        g.restore();
      }
      write(name, 179, y + 73, 27, "#111827", 600);
      g.strokeStyle = "#d1d5db"; g.lineWidth = 2.4; g.beginPath();
      g.moveTo(516, y + 56); g.lineTo(524, y + 64); g.lineTo(516, y + 72); g.stroke();
    });
}

export async function makeDemoPage() {
  const appFont = new FontFace("EdibleSans", "url(art/open-sans.woff2)", { weight: "300 800" });
  await appFont.load().then((f) => document.fonts.add(f)).catch(() => {});
  const [logo, burrito, quesadillas, spaghetti, tomato, carrot, broccoli, egg] = await Promise.all(
    ["edible-logo.png", "burrito-s.jpg", "quesadillas.jpg", "spaghetti.jpg", "tomato.webp", "carrot.webp", "broccoli.webp", "egg.webp"]
      .map((name) => load(`art/${name}`)));
  const [art, g] = page();
  tag(g, "03 / FIRST BUILD", 80, 118);
  // App icon beside the name.
  g.save(); g.shadowColor = "rgba(30,20,50,.18)"; g.shadowBlur = 22; g.shadowOffsetY = 8;
  card(g, 80, 176, 124, 124, 30, "#fff"); g.restore();
  logoTile(g, logo, 80, 176, 124, 30);
  text(g, "Edible", 232, 280, 116, INK, 800);
  text(g, "Turn your groceries into meal plans.", 80, 368, 48, PURPLE, 600);

  // The phone runs off the bottom of the page so its screen can be big and readable.
  const k = 1.18, left = 600 - 590 * k / 2, top = 440;
  g.save(); g.shadowColor = "rgba(30,20,50,.32)"; g.shadowBlur = 40; g.shadowOffsetY = 16;
  card(g, left - 20, top - 20, 590 * k + 40, 1300, 120, "#2f2d2a"); g.restore();
  g.save();
  g.beginPath(); g.roundRect(left, top, 590 * k, 1300, 100); g.clip();
  g.translate(left, top); g.scale(k, k);
  planScreen(g, logo, [burrito, quesadillas, spaghetti]);
  g.restore();

  cutout(g, tomato, 112, 650, 122, -0.15);
  cutout(g, broccoli, 115, 1110, 128, 0.12);
  cutout(g, carrot, 1086, 630, 118, 0.1);
  cutout(g, egg, 1088, 1010, 94, -0.1);

  g.save(); g.translate(985, 215); g.rotate(0.07);
  g.shadowColor = "rgba(30,25,15,.3)"; g.shadowBlur = 18; g.shadowOffsetY = 10;
  g.fillStyle = YELLOW; g.fillRect(-170, -95, 340, 190); g.shadowColor = "transparent";
  text(g, "try it,", 0, -8, 72, INK, 600, "Caveat", "center");
  text(g, "no account", 0, 60, 72, INK, 600, "Caveat", "center");
  g.restore();
  return art;
}

export function makeWhyPage() {
  const why = "I'd just started going to the gym and wanted to eat properly. But I was tired of opening ChatGPT, typing out everything in my house and asking for a meal plan. So I thought, that's the problem. Let me build it.";
  const [art, g] = page();
  tag(g, "03 / FIRST BUILD", 80, 118);
  text(g, "Why I built it", 76, 300, 112, INK, 800);
  const lines = wrap(g, why, 80, 420, 50, INK, 400, 1030);
  let y = 420 + lines.length * 50 * 1.38 + 70;
  text(g, "How it works", 80, y, 62, INK, 700);
  y += 105;
  ["Snap your receipt or paste your list", "Pick how you eat", "Get a meal plan from what you bought"].forEach((label, i) => {
    const top = y + i * 110;
    g.fillStyle = PURPLE; g.beginPath(); g.arc(112, top - 16, 35, 0, Math.PI * 2); g.fill();
    text(g, String(i + 1), 112, top, 42, "#fff", 700, "Bricolage Grotesque", "center");
    text(g, label, 176, top, 46, INK, 500);
  });
  g.save(); g.translate(940, 1385); g.rotate(0.07);
  g.shadowColor = "rgba(30,25,15,.25)"; g.shadowBlur = 16; g.shadowOffsetY = 9;
  g.fillStyle = YELLOW; g.fillRect(-160, -58, 320, 108); g.shadowColor = "transparent";
  text(g, "let me build it.", 0, 10, 58, INK, 600, "Caveat", "center");
  g.restore();
  footer(g, "Edible  /  the story"); number(g, 5);
  return art;
}
