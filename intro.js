/* Intro page: copy plus three moving pieces (underline, sticky note, Abuja pin). */
import { canvas, text, tag, number, footer, wrap } from "./pages.js";

const BLUE = "#2946c7", INK = "#211f1b", MUTED = "#777166", YELLOW = "#f4d56d";
const COPY = [
  "I'm a software engineering graduate and developer based in Abuja who enjoys turning ideas into useful, thoughtful digital experiences.",
  "I like clean interfaces, playful details, and figuring out how things work. This is a small collection of projects and experiments I've worked on."
];

export function makeIntro(phone) {
  const left = phone ? 76 : 88;
  const [paper] = canvas();
  const art = document.createElement("canvas");
  art.width = paper.width; art.height = paper.height;
  const g = art.getContext("2d");
  const at = phone
    ? { hey: 340, name: 495, nameSize: 170, body: 680, size: 52, gap: 36, max: 970, pin: [950, 400], note: [865, 1395] }
    : { hey: 440, name: 570, nameSize: 148, body: 730, size: 39, gap: 46, max: 1000, pin: [900, 450], note: [895, 1290] };

  function draw(time = 0, age = 10000) {
    const pose = (period, steps) => Math.sin(Math.floor((time % period) / period * steps) / steps * Math.PI * 2);
    g.drawImage(paper, 0, 0);
    tag(g, "01 / A LITTLE INTRO", left, phone ? 118 : 125);
    text(g, "Hey, I'm", left, at.hey, phone ? 132 : 112, INK, 700);
    text(g, "Praise.", left, at.name, at.nameSize, BLUE, 700, "Caveat");
    const nameWidth = g.measureText("Praise.").width;

    // Underline that draws itself, in steps, when the page opens.
    const done = Math.min(1, Math.floor(age / 150) / 7);
    if (done > 0) {
      g.save(); g.strokeStyle = YELLOW; g.lineWidth = 15; g.lineCap = "round"; g.beginPath();
      const y = at.name + 42;
      for (let i = 0; i <= 40 * done; i++) {
        const t = i / 40, x = left + t * nameWidth, dy = Math.sin(t * Math.PI * 1.7) * 13 - t * 16;
        i ? g.lineTo(x, y + dy) : g.moveTo(x, y + dy);
      }
      g.stroke(); g.restore();
    }

    let y = at.body;
    const first = wrap(g, COPY[0], left, y, at.size, INK, 400, at.max);
    y += first.length * at.size * 1.38 + at.gap;
    wrap(g, COPY[1], left, y, at.size, MUTED, 400, at.max);

    // Abuja pin, hopping above its shadow.
    const hop = Math.max(0, pose(1500, 6)) * 34;
    const [px, py] = at.pin;
    g.fillStyle = "rgba(30,25,15,.16)"; g.beginPath(); g.ellipse(px, py + 92, 48 - hop * .5, 11, 0, 0, Math.PI * 2); g.fill();
    g.save(); g.translate(px, py - hop);
    g.shadowColor = "rgba(30,25,15,.25)"; g.shadowBlur = 16; g.shadowOffsetY = 8;
    g.fillStyle = "#ff6f4e"; g.strokeStyle = "#fff"; g.lineWidth = 11; g.beginPath();
    g.moveTo(0, 80); g.bezierCurveTo(-20, 40, -68, 10, -68, -34);
    g.arc(0, -34, 68, Math.PI, 0); g.bezierCurveTo(68, 10, 20, 40, 0, 80);
    g.closePath(); g.stroke(); g.shadowColor = "transparent"; g.fill();
    g.fillStyle = "#fff"; g.beginPath(); g.arc(0, -34, 25, 0, Math.PI * 2); g.fill(); g.restore();
    text(g, "Abuja", px, py + 160, 60, INK, 600, "Caveat", "center");

    // Sticky note whose bottom corner lifts in a breeze.
    const lift = (pose(2100, 4) + 1) * 19;
    g.save(); g.translate(...at.note); g.rotate(-.07 + pose(2100, 4) * .022);
    g.save(); g.shadowColor = "rgba(30,25,15,.28)"; g.shadowBlur = 10 + lift * .5; g.shadowOffsetY = 7 + lift * .4;
    g.fillStyle = YELLOW; g.beginPath();
    g.moveTo(-165, -90); g.lineTo(165, -90); g.lineTo(165, 100 - lift); g.quadraticCurveTo(135, 100, 165 - lift * 1.6, 100);
    g.lineTo(-165, 100); g.closePath(); g.fill(); g.restore();
    g.fillStyle = "#fbe9a6"; g.beginPath(); g.moveTo(165, 100 - lift); g.quadraticCurveTo(165 - lift, 100 - lift, 165 - lift * 1.6, 100);
    g.quadraticCurveTo(135, 100, 165, 100 - lift); g.fill();
    text(g, "still learning.", 0, -8, 52, INK, 600, "Caveat", "center");
    text(g, "always building.", 0, 50, 52, INK, 600, "Caveat", "center");
    g.restore();

    footer(g, "A work in progress, just like me.");
    number(g, 2);
  }
  draw();
  return { canvas: art, draw };
}
