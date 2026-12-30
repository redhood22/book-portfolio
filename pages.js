export const PW = 1200;
export const PH = 1600;
export const linkBox = { u0: 0.08, u1: 0.92, v0: 0.66, v1: 0.82 };

const C = {
  paper: "#ffffff", ink: "#211f1b", muted: "#777166", blue: "#2946c7",
  green: "#526b45", pale: "#e9e3d6", yellow: "#f4d56d", line: "#d8d0c1"
};
const font = (weight = 500, family = "Bricolage Grotesque") => `${weight} ${family === "Caveat" ? 82 : 62}px ${family}, Arial, sans-serif`;
export function canvas(bg = C.paper) {
  const c = document.createElement("canvas"); c.width = PW; c.height = PH;
  const g = c.getContext("2d"); g.fillStyle = bg; g.fillRect(0, 0, PW, PH);
  // Fine paper flecks, deliberately subtle so text stays crisp.
  for (let i = 0; i < 1700; i++) {
    const x = (i * 7919) % PW, y = (i * 104729) % PH;
    g.fillStyle = i % 3 ? "rgba(75,61,39,.025)" : "rgba(255,255,255,.28)";
    g.fillRect(x, y, 2, 2);
  }
  return [c, g];
}
export function text(g, value, x, y, size, color = C.ink, weight = 500, family = "Bricolage Grotesque", align = "left") {
  g.font = `${weight} ${size}px ${family}, Arial, sans-serif`; g.fillStyle = color; g.textAlign = align; g.fillText(value, x, y);
}
function lines(g, arr, x, y, size, color = C.ink, line = 1.35, weight = 400) {
  arr.forEach((s, i) => text(g, s, x, y + i * size * line, size, color, weight));
}
export function tag(g, value, x = 88, y = 125) {
  text(g, value.toUpperCase(), x, y, 25, C.muted, 700);
  g.fillStyle = C.blue; g.fillRect(x, y + 25, 48, 5);
}
export function number(g, n) { text(g, String(n).padStart(2, "0"), 1110, 1500, 26, C.muted, 600, "Bricolage", "right"); }
export function footer(g, value) { text(g, value.toUpperCase(), 88, 1510, 19, C.muted, 600); }
function pill(g, label, x, y, w) {
  g.fillStyle = "#ebe6db"; g.beginPath(); g.roundRect(x, y, w, 54, 27); g.fill();
  text(g, label, x + w / 2, y + 35, 23, C.ink, 600, "Bricolage", "center");
}
function mockWindow(g, x, y, w, h, title) {
  g.fillStyle = "#fffdf8"; g.strokeStyle = "#d9d2c6"; g.lineWidth = 3;
  g.beginPath(); g.roundRect(x, y, w, h, 22); g.fill(); g.stroke();
  g.fillStyle = "#eee9df"; g.beginPath(); g.roundRect(x, y, w, 64, 22); g.fill(); g.fillRect(x, y + 38, w, 26);
  [0,1,2].forEach((i) => { g.fillStyle = ["#df8e78", "#e9c76e", "#91a883"][i]; g.beginPath(); g.arc(x + 34 + i * 30, y + 32, 8, 0, Math.PI * 2); g.fill(); });
  text(g, title, x + 140, y + 41, 21, C.muted, 600);
}

function cover() {
  const [c,g] = canvas(C.blue);
  g.fillStyle = "rgba(255,255,255,.08)"; g.fillRect(55,55,PW-110,PH-110);
  g.strokeStyle = "rgba(255,255,255,.3)"; g.lineWidth = 3; g.strokeRect(76,76,PW-152,PH-152);
  text(g,"THE WORKBOOK  /  VOL. 01",105,170,25,"#dce2ff",700);
  text(g,"Praise",105,690,184,"#fffaf0",800); text(g,".",680,690,184,C.yellow,800);
  lines(g,["A little book","of work"],112,835,82,"#fffaf0",1.22,500);
  text(g,"✳",940,1080,180,C.yellow,600);
  g.strokeStyle="rgba(255,255,255,.55)"; g.lineWidth=2; g.beginPath(); g.moveTo(105,1320); g.lineTo(1090,1320); g.stroke();
  text(g,"DESIGN  ·  CODE  ·  CURIOSITY",105,1380,22,"#e7eaff",700);
  text(g,"2026",1090,1380,22,"#e7eaff",700,"Bricolage","right");
  return c;
}
function inside() {
  const [c,g] = canvas(); tag(g,"01 / A LITTLE INTRO");
  text(g,"Hey, I'm",88,440,112,C.ink,700); text(g,"Praise.",88,570,148,C.blue,700,"Caveat");
  lines(g,["I'm a computer science student and developer who","enjoys turning ideas into useful, thoughtful digital","experiences."],90,730,39,C.ink,1.45,400);
  lines(g,["I like clean interfaces, playful details, and figuring","out how things work. This is a small collection of","projects and experiments I've worked on."],90,1010,37,C.muted,1.5,400);
  g.save(); g.translate(900,1250); g.rotate(-.08); g.fillStyle=C.yellow; g.fillRect(-155,-95,310,190); text(g,"still learning.",0,-5,36,C.ink,600,"Caveat","center"); text(g,"always building.",0,48,36,C.ink,600,"Caveat","center"); g.restore();
  footer(g,"A work in progress, just like me."); number(g,2); return c;
}
function farmwise() {
  const [c,g] = canvas(); tag(g,"02 / FEATURED PROJECT");
  text(g,"01",88,260,30,C.blue,700); text(g,"WEB APP  ·  AI",1090,260,24,C.muted,700,"Bricolage","right");
  text(g,"Farm",88,430,112,C.ink,800); text(g,"Wise",370,430,112,C.green,800);
  text(g,"Practical farming guidance, made easier to access.",92,510,31,C.muted,500);
  mockWindow(g,88,600,1024,480,"farmwise / dashboard");
  text(g,"🌱  FarmWise",130,740,32,C.green,700);
  g.fillStyle="#eef1e8"; g.beginPath(); g.roundRect(130,785,430,220,18); g.fill();
  text(g,"LOCAL WEATHER",165,840,22,C.muted,700); text(g,"28°  ☀",165,925,74,C.ink,700); text(g,"Partly cloudy · 5 day outlook",165,970,22,C.muted,500);
  g.fillStyle="#f5f0e4"; g.beginPath(); g.roundRect(590,785,470,220,18); g.fill();
  text(g,"Crop health",630,850,29,C.ink,700); text(g,"Get guidance for your crops →",630,915,24,C.green,600);
  lines(g,["A web-based agricultural advisory platform for Nigerian","smallholder farmers, combining local weather forecasts,","AI crop disease detection and practical farming tips."],90,1170,31,C.ink,1.38,400);
  ["React","Flask","Open-Meteo","AI vision"].forEach((v,i)=>pill(g,v,90+i*250,1370,215));
  footer(g,"01 — Farming, with better information."); number(g,3); return c;
}
function vyce() {
  const [c,g] = canvas(); tag(g,"03 / E-COMMERCE");
  text(g,"02",88,260,30,C.blue,700); text(g,"DJANGO  ·  WEB",1090,260,24,C.muted,700,"Bricolage","right");
  text(g,"Vyce.",88,430,126,C.ink,800); text(g,"Gymwear shopping with a clean, focused feel.",92,510,31,C.muted,500);
  mockWindow(g,88,600,1024,480,"vyce / training essentials");
  text(g,"VYCE",130,740,36,C.ink,800); text(g,"MEN     WOMEN     NEW IN     BAG (0)",1070,740,20,C.muted,700,"Bricolage","right");
  g.fillStyle="#292929"; g.fillRect(130,780,940,220);
  text(g,"MOVE WITH INTENT",175,835,18,"#d7d7d7",700); text(g,"BUILT TO MOVE.",175,925,64,"#fff",800); text(g,"TRAINING ESSENTIALS / 001",175,970,18,"#d7d7d7",600);
  lines(g,["A gymwear store built with Django, featuring product","categories, product details, accounts, cart functionality","and responsive layouts."],90,1170,31,C.ink,1.38,400);
  ["HTML","CSS","Bootstrap","Django"].forEach((v,i)=>pill(g,v,90+i*250,1370,215));
  footer(g,"02 — From product browsing to checkout."); number(g,4); return c;
}
function casheer() {
  const [c,g] = canvas(); tag(g,"04 / GROUP PROJECT");
  text(g,"03",88,260,30,C.blue,700); text(g,"FINTECH  ·  AI",1090,260,24,C.muted,700,"Bricolage","right");
  text(g,"Casheer.",88,430,118,C.ink,800); text(g,"A clearer picture of everyday spending.",92,510,31,C.muted,500);
  mockWindow(g,88,600,1024,480,"casheer / overview");
  text(g,"casheer",130,740,34,C.ink,800); text(g,"YOUR BALANCE",130,815,20,C.muted,700); text(g,"₦248,500.00",130,900,72,C.ink,700);
  const heights=[90,150,112,190,128,164,100];
  heights.forEach((h,i)=>{g.fillStyle=i===3?C.blue:"#aab5d9"; g.beginPath();g.roundRect(150+i*125,1010-h,62,h,10);g.fill();});
  lines(g,["An AI expense-tracking group project. I contributed to","frontend UI/UX, testing and documentation, working with","a React-based stack and Supabase."],90,1170,31,C.ink,1.38,400);
  ["React","Tailwind","Supabase","Recharts"].forEach((v,i)=>pill(g,v,90+i*250,1370,215));
  footer(g,"03 — Making money habits easier to see."); number(g,5); return c;
}
function interests() {
  const [c,g] = canvas(); tag(g,"06 / WHAT I LIKE WORKING ON");
  text(g,"Curious by",88,420,112,C.ink,700); text(g,"default.",88,560,144,C.blue,700,"Caveat");
  const items=[["01","Frontend development","interfaces that feel good"],["02","UI / UX","clarity over clutter"],["03","Backend development","the logic behind it all"],["04","Creative experiments","trying things just to see"]];
  items.forEach((it,i)=>{const y=720+i*155; g.strokeStyle=C.line;g.lineWidth=2;g.beginPath();g.moveTo(88,y+42);g.lineTo(1110,y+42);g.stroke(); text(g,it[0],95,y,24,C.blue,700); text(g,it[1],190,y,42,C.ink,700); text(g,it[2],190,y+48,26,C.muted,400,"Caveat");});
  text(g,"nice details matter!",1090,1400,38,C.green,600,"Caveat","right");
  footer(g,"The process is part of the fun."); number(g,10); return c;
}
function contact() {
  const [c,g] = canvas(); tag(g,"07 / THE LAST PAGE (FOR NOW)");
  text(g,"Have a good",88,480,104,C.ink,700); text(g,"one?",88,620,154,C.blue,700,"Caveat");
  lines(g,["I'm always happy to talk about interesting ideas,","collaborations, or opportunities to build something useful."],90,790,38,C.ink,1.45,400);
  g.fillStyle="#eae5d9";g.beginPath();g.roundRect(88,1030,1024,250,24);g.fill();
  text(g,"LET'S CONNECT",130,1100,23,C.muted,700); text(g,"hello@example.com  ↗",130,1180,47,C.blue,700); text(g,"Replace this with your email address.",130,1230,22,C.muted,400);
  text(g,"☺",970,1400,115,C.green,500); text(g,"Thanks for flipping through.",88,1410,38,C.ink,600,"Caveat");
  footer(g,"Made with curiosity, and a lot of tabs open."); number(g,11); return c;
}
function endpaper() { const [c,g]=canvas("#ffffff"); g.strokeStyle="#d8d0c1";g.lineWidth=3;for(let y=140;y<1500;y+=56){g.beginPath();g.moveTo(90,y);g.lineTo(1110,y);g.stroke();} number(g,8); return c; }
function quietPage() { const [c,g]=canvas(); text(g,"MORE SOON",90,250,25,C.muted,700); number(g,9); return c; }
function backcover() { const [c,g]=canvas(C.blue); g.strokeStyle="rgba(255,255,255,.3)";g.lineWidth=3;g.strokeRect(76,76,PW-152,PH-152); text(g,"END OF THIS EDITION",105,210,25,"#dce2ff",700); text(g,"More soon",105,790,112,"#fffaf0",800); text(g,".",625,790,112,C.yellow,800); text(g,"THANKS FOR READING",105,1390,22,"#e7eaff",700); text(g,"✳",940,1320,130,C.yellow,600); return c; }

export const paint = { cover, inside, one: farmwise, two: vyce, three: casheer, four: interests, five: contact, six: endpaper, seven: quietPage, backcover, blank: endpaper, colophon: endpaper };

// Mobile edition: larger type and shorter, dedicated pages. Nothing scrolls;
// project information is deliberately split across consecutive printed pages.
function mobilePage(label, pageNo, title, subtitle, paragraphs = [], chips = []) {
  const [c, g] = canvas();
  tag(g, label, 76, 118);
  text(g, title, 76, 360, 112, C.ink, 800);
  if (subtitle) {
    const subtitleLines = wrap(g, subtitle, 76, 475, 50, C.muted, 500, 940);
    let y = 475 + subtitleLines.length * 68 + 60;
    paragraphs.forEach((paragraph) => {
      const paragraphLines = wrap(g, paragraph, 76, y, 48, C.ink, 400, 940);
      y += paragraphLines.length * 69 + 56;
    });
    if (chips.length) {
      const chipY = Math.min(y + 30, 1330);
      chips.forEach((chip, i) => {
        const col = i % 2, row = Math.floor(i / 2);
        pill(g, chip, 76 + col * 510, chipY + row * 82, 470);
      });
    }
  }
  footer(g, "PRAISE  /  A LITTLE BOOK OF WORK");
  number(g, pageNo);
  return c;
}
export function wrap(g, value, x, y, size, color, weight, maxWidth) {
  g.font = `${weight} ${size}px Bricolage Grotesque, Arial, sans-serif`;
  g.fillStyle = color;
  g.textAlign = "left";
  const words = value.split(/\s+/);
  const result = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (g.measureText(candidate).width > maxWidth && line) {
      result.push(line);
      line = word;
    } else line = candidate;
  }
  if (line) result.push(line);
  result.forEach((part, i) => g.fillText(part, x, y + i * size * 1.38));
  return result;
}
function mobileCover() {
  const [c, g] = canvas(C.blue);
  g.fillStyle = "rgba(255,255,255,.08)"; g.fillRect(45,45,PW-90,PH-90);
  g.strokeStyle = "rgba(255,255,255,.3)"; g.lineWidth = 3; g.strokeRect(68,68,PW-136,PH-136);
  text(g, "THE WORKBOOK  /  VOL. 01", 82, 180, 28, "#dce2ff", 700);
  text(g, "Praise", 82, 690, 190, "#fffaf0", 800); text(g, ".", 82 + g.measureText("Praise").width, 690, 190, C.yellow, 800);
  g.textAlign = "left";
  lines(g, ["A little book", "of work"], 88, 850, 90, "#fffaf0", 1.2, 500);
  text(g, "✳", 900, 1120, 180, C.yellow, 600);
  g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 2; g.beginPath(); g.moveTo(82,1320); g.lineTo(1115,1320); g.stroke();
  text(g, "DESIGN  ·  CODE  ·  CURIOSITY", 82, 1390, 27, "#e7eaff", 700);
  text(g, "2026", 1115, 1390, 27, "#e7eaff", 700, "Bricolage", "right");
  return c;
}
function mobileIntro() {
  const [c, g] = canvas(); tag(g, "01 / A LITTLE INTRO", 76, 118);
  text(g, "Hey, I'm", 76, 470, 132, C.ink, 700);
  text(g, "Praise.", 76, 625, 170, C.blue, 700, "Caveat");
  wrap(g, "I'm a computer science student and developer who enjoys turning ideas into useful, thoughtful digital experiences.", 76, 825, 55, C.ink, 400, 950);
  wrap(g, "I like clean interfaces, playful details, and figuring out how things work.", 76, 1160, 52, C.muted, 400, 950);
  footer(g, "A WORK IN PROGRESS, JUST LIKE ME."); number(g, 2); return c;
}
function mobileFarmOne() {
  const [c,g] = canvas(); tag(g, "04 / FEATURED PROJECT", 76, 118);
  text(g, "02", 76, 285, 34, C.blue, 700);
  text(g, "FarmWise", 76, 470, 112, C.ink, 800);
  wrap(g, "Practical farming guidance, made easier to access.", 76, 565, 54, C.green, 600, 950);
  mockWindow(g, 76, 730, 1048, 470, "farmwise / dashboard");
  text(g, "LOCAL WEATHER", 120, 870, 26, C.muted, 700);
  text(g, "28°  ☀", 120, 970, 78, C.ink, 700);
  text(g, "CROP HEALTH", 620, 870, 26, C.muted, 700);
  text(g, "Get crop guidance", 620, 950, 36, C.green, 700);
  wrap(g, "A web platform built to support Nigerian smallholder farmers.", 76, 1320, 48, C.ink, 400, 1000);
  footer(g, "FARMWISE  /  OVERVIEW"); number(g, 6); return c;
}
function mobileFarmTwo() {
  return mobilePage("04 / FEATURED PROJECT", 7, "What it does", "FarmWise brings three useful tools together:", [
    "Local weather forecasts, including current conditions and a five-day outlook.",
    "AI-powered crop disease checks from uploaded plant images, with follow-up chat.",
    "Practical guidance on planting, soil, spacing, watering, fertiliser and harvesting."
  ], ["React", "Python / Flask", "Open-Meteo", "AI vision"]);
}
function mobileVyceOne() {
  const [c,g] = canvas(); tag(g, "03 / E-COMMERCE PROJECT", 76, 118);
  text(g, "02", 76, 285, 34, C.blue, 700);
  text(g, "Vyce.", 76, 470, 130, C.ink, 800);
  wrap(g, "Gymwear shopping with a clean, focused feel.", 76, 565, 54, C.muted, 500, 950);
  mockWindow(g, 76, 730, 1048, 470, "vyce / training essentials");
  text(g, "VYCE", 120, 870, 42, C.ink, 800);
  g.fillStyle = "#292929"; g.fillRect(120, 920, 960, 210);
  text(g, "BUILT TO MOVE.", 165, 1040, 66, "#fff", 800);
  wrap(g, "A Django-powered gymwear store for browsing and buying training essentials.", 76, 1320, 48, C.ink, 400, 1000);
  footer(g, "VYCE  /  OVERVIEW"); number(g, 5); return c;
}
function mobileVyceTwo() {
  return mobilePage("03 / E-COMMERCE PROJECT", 6, "The experience", "The store was built around a straightforward shopping journey:", [
    "Browse products by category, including men's and women's collections and different clothing types.",
    "Open product detail pages, manage a cart, and update quantities and prices.",
    "Use account features and sign-in before proceeding with the cart. The layouts adapt to mobile and tablet screens."
  ], ["HTML / CSS", "Bootstrap", "JavaScript", "Django"]);
}
function mobileCasheerOne() {
  const [c,g] = canvas(); tag(g, "04 / GROUP PROJECT", 76, 118);
  text(g, "03", 76, 285, 34, C.blue, 700);
  text(g, "Casheer.", 76, 470, 118, C.ink, 800);
  wrap(g, "A clearer picture of everyday spending.", 76, 565, 54, C.muted, 500, 950);
  mockWindow(g, 76, 730, 1048, 470, "casheer / overview");
  text(g, "YOUR BALANCE", 120, 875, 26, C.muted, 700);
  text(g, "₦248,500", 120, 975, 78, C.ink, 700);
  const heights=[80,135,100,170,115,145,90];
  heights.forEach((h,i)=>{g.fillStyle=i===3?C.blue:"#aab5d9";g.beginPath();g.roundRect(145+i*130,1120-h,64,h,10);g.fill();});
  wrap(g, "An AI expense-tracking group project focused on making spending easier to understand.", 76, 1320, 48, C.ink, 400, 1000);
  footer(g, "CASHEER  /  OVERVIEW"); number(g, 7); return c;
}
function mobileCasheerTwo() {
  return mobilePage("04 / GROUP PROJECT", 8, "My contribution", "I worked on the parts that help people understand and use the product:", [
    "Frontend interface and user experience, helping shape the screens and interactions.",
    "Testing and documentation as part of a collaborative team project.",
    "The project used React, Tailwind CSS, Supabase, OpenAI and Recharts."
  ], ["React", "Tailwind CSS", "Supabase", "Recharts"]);
}
function mobileInterests() {
  return mobilePage("06 / WHAT I LIKE", 10, "Curious by default.", "Things I enjoy working on:", [
    "Frontend development, building interfaces that feel clear and enjoyable.",
    "UI and UX, making digital experiences easier to understand.",
    "Backend development, learning the logic behind the interface.",
    "Creative experiments, trying ideas just to see where they lead."
  ]);
}
function mobileContact() {
  return mobilePage("07 / THE LAST PAGE (FOR NOW)", 11, "Let's connect.", "I'm happy to talk about interesting ideas, collaborations, or opportunities to build something useful.", [
    "Email: hello@example.com",
    "Thanks for taking the time to flip through my work."
  ]);
}
function mobileEndpaper() { const [c,g]=canvas(); tag(g,"A LITTLE MORE SOON",76,118); text(g,"More soon.",76,700,130,C.blue,800); wrap(g,"This book will keep growing as I learn, build and try new things.",76,850,54,C.ink,400,950); footer(g,"ENDPAPER"); number(g,11); return c; }
function mobileBackcover() { const [c,g]=canvas(C.blue); g.strokeStyle="rgba(255,255,255,.3)";g.lineWidth=3;g.strokeRect(68,68,PW-136,PH-136); text(g,"END OF THIS EDITION",82,220,30,"#dce2ff",700); text(g,"More soon",82,790,128,"#fffaf0",800); text(g,".",82+g.measureText("More soon").width,790,128,C.yellow,800); text(g,"THANKS FOR READING",82,1390,28,"#e7eaff",700); text(g,"✳",900,1320,140,C.yellow,600); return c; }

function mobileBlank() { const [c] = canvas("#ffffff"); return c; }

export const mobilePaint = {
  cover: mobileCover, blank: mobileBlank, inside: mobileIntro,
  farmOne: mobileFarmOne, farmTwo: mobileFarmTwo,
  vyceOne: mobileVyceOne, vyceTwo: mobileVyceTwo,
  casheerOne: mobileCasheerOne, casheerTwo: mobileCasheerTwo,
  interests: mobileInterests, contact: mobileContact,
  endpaper: mobileEndpaper, backcover: mobileBackcover,
};
