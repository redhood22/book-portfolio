/* Contents page, facing the intro. */
import { canvas, text, tag, number, footer } from "./pages.js";

const ITEMS = [
  ["Edible", "turns groceries into meal plans"],
  ["FarmWise", "farming advice for smallholders"],
  ["Folio", "tracks your Nigerian stocks"],
  ["Shelfie", "your books on a virtual shelf"],
  ["Waitlist", "Edible's early sign-up page"]
];

export function contents() {
  const [c, g] = canvas(); tag(g, "02 / INSIDE", 80, 118);
  text(g, "Contents", 76, 340, 128, "#211f1b", 800);
  ITEMS.forEach(([name, what], i) => {
    const y = 540 + i * 165;
    text(g, `0${i + 1}`, 80, y, 38, "#2946c7", 700);
    let size = 50;
    const width = () => {
      g.font = `800 ${size}px Bricolage Grotesque, Arial, sans-serif`;
      const first = g.measureText(`${name}: `).width;
      g.font = `400 ${size}px Bricolage Grotesque, Arial, sans-serif`;
      return [first, g.measureText(what).width];
    };
    while (size > 30 && width()[0] + width()[1] > 950) size -= 1;
    const [first] = width();
    text(g, `${name}:`, 170, y, size, "#211f1b", 800);
    text(g, what, 170 + first, y, size, "#5f594f", 400);
    g.fillStyle = "#e3dccd"; g.fillRect(80, y + 70, 1040, 3);
  });
  footer(g, "In the order I built them."); number(g, 3);
  return c;
}
