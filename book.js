import { LinearFilter } from "three";
import { LeafThrough } from "leafthrough";
import { paint, mobilePaint } from "./pages.js";
import { coverCanvas, drawCover, animatePage } from "./cover.js";
import { makeIntro } from "./intro.js";
import { makeDemoPage, makeWhyPage, EDIBLE_URL } from "./edible.js";
import { makeFolioPage, makeFolioWhyPage, FOLIO_URL } from "./folio.js";
import { makeShelfiePage, makeShelfieWhyPage, SHELFIE_URL } from "./shelfie.js";
import { demoControls } from "./demo.js";
import { contents } from "./contents.js";

const $ = (id) => document.getElementById(id);
const isMobileBook = window.matchMedia("(max-width: 759px)").matches;
const pageOrder = ["cover", "inside", "contents", "edibleDemo", "edibleWhy", "farmOne", "farmTwo", "folioDemo", "folioWhy", "shelfie", "shelfieWhy", "interests", "contact", "backcover"];
const art = isMobileBook ? mobilePaint : paint;
const pageArt = { ...art, contents, farmOne:mobilePaint.farmOne, farmTwo:mobilePaint.farmTwo,
  interests:isMobileBook ? mobilePaint.interests : paint.four, contact:isMobileBook ? mobilePaint.contact : paint.five };
const pageAlt = { cover:"Front cover, Praise's portfolio", inside:"Introduction", contents:"Contents", edibleDemo:"Edible, shown running on a phone", edibleWhy:"Why Praise built Edible", folioDemo:"Folio, shown running on a phone", folioWhy:"Why Praise built Folio", shelfie:"Shelfie", shelfieWhy:"Why Praise built Shelfie", farmOne:"FarmWise project overview", farmTwo:"FarmWise features and technology", interests:"Interests and skills", contact:"Contact information", backcover:"Back cover" };
const pageText = {
  cover:"Praise, a little book of work",
  inside:"Hey, I'm Praise. I'm a software engineering graduate and developer based in Abuja who enjoys turning ideas into useful, thoughtful digital experiences. I like clean interfaces, playful details, and figuring out how things work. This is a small collection of projects and experiments I've worked on.",
  contents:"Contents, in the order I built them: Edible, FarmWise, Folio, Shelfie, Waitlist.",
  edibleDemo:"Edible. Turn your groceries into meal plans.",
  edibleWhy:"Why I built it. I'd just started going to the gym and wanted to eat properly. But I was tired of opening ChatGPT, typing out everything in my house and asking for a meal plan. So I thought, that's the problem. Let me build it. How it works: snap your receipt or paste your list, pick how you eat, get a meal plan from what you bought.",
  folioDemo:"Folio. Know what your NGX portfolio is really worth.",
  folioWhy:"Why I built it. Around mid-year I started investing more, but I didn't really understand dividends: when they'd come, or how much I'd get. My broker app, Meritrade, only showed my stocks. So I built Folio: stocks and dividends in one dashboard, plus a view of what my portfolio could earn me in the years ahead. How it works: upload your Meristem contract notes, see your stocks and dividends together, project your income for the years ahead. PS: works with Meristem contract notes, including Meritrade trades. More brokers coming soon.",
  shelfie:"Shelfie. A virtual bookshelf for every book you've read.",
  shelfieWhy:"Why I built it. I saw someone on Twitter make something really cool for a clothing line, and I wondered if I could build something like that myself, fast. Shelfie was my way of finding out. How it works: add books by search, scan or hand, pick a theme for your shelf, share it with a link.",
  farmOne:"FarmWise project overview, a web platform for Nigerian smallholder farmers.", farmTwo:"FarmWise features, including weather forecasts, crop disease checks and practical farming guidance.",
  interests:"Interests including frontend development, UI and UX, backend development and creative experiments.", contact:"Contact information."
};
// Phones paint their pages once, so wait for the fonts first.
if (isMobileBook) await Promise.all(["400", "800"].map(w => `${w} 62px "Bricolage Grotesque"`).concat('600 62px Caveat').map(f => document.fonts.load(f))).catch(() => {});
const intro = makeIntro(isMobileBook);
await Promise.all(['400 40px "Bricolage Grotesque"', '800 40px "Bricolage Grotesque"', '600 40px Caveat'].map(f => document.fonts.load(f))).catch(() => {});
const demoPage = await makeDemoPage(), whyPage = makeWhyPage();
const shelfiePage = await makeShelfiePage();
const folioPage = await makeFolioPage(), folioWhyPage = makeFolioWhyPage();
const moving = { cover:coverCanvas, inside:intro.canvas, edibleDemo:demoPage, edibleWhy:whyPage, folioDemo:folioPage, folioWhy:folioWhyPage, shelfie:shelfiePage.canvas, shelfieWhy:makeShelfieWhyPage() };
const pages = pageOrder.map(key => ({ src:moving[key] || pageArt[key](), alt:pageAlt[key] || key, text:pageText[key] || "" }));
const root = $("book-stage");
// Desktop's approved initial cover position is retained exactly.
if (!isMobileBook && window.matchMedia("(min-width: 760px) and (orientation: landscape)").matches) root.dataset.closedSide = "front";
const magazine = new LeafThrough(root, {
  pages, pageAspect:1600/1200, layout:isMobileBook ? "single" : "auto",
  spreadQuery:"(min-width: 760px) and (orientation: landscape)", startPage:0, loop:false, maxPixelRatio:2, bleed:true, preload:Infinity,
  paper:{grain:true,grainStrength:0.13,wrinkles:0.85,bulge:0.9,showThrough:0,inkGloss:0.12,roughness:0.78,metalness:0,backColor:"#ffffff",sheetGap:0.00045},
  motion:{speed:1,curl:1,dragDistance:0.9,commitThreshold:0.16,maxTilt:38,jitter:true,hoverLift:0.025,reducedMotion:"auto"},
  interaction:{drag:true,click:true,hold:true,hover:true,keyboard:"global"},
  lighting:{shadows:true,floorShadow:0.18}, label:"Praise, a little book of work",
  ...(isMobileBook && {
    paper:{grain:true,grainStrength:0.13,wrinkles:0.6,bulge:1,showThrough:0,inkGloss:0.12,roughness:0.78,metalness:0,backColor:"#ffffff",sheetGap:0.0012},
    motion:{speed:1,curl:1,dragDistance:1.1,commitThreshold:0.12,maxTilt:30,jitter:true,reducedMotion:"auto"}
  })
});
animatePage(magazine, coverCanvas, drawCover, () => magazine.page===0);
// Keep pages sharp: the library's shrunken texture copies (mipmaps) blur small text.
window.setInterval(() => {
  const engine = magazine.view?.engine;
  for (const sheet of engine?.sheets ?? []) {
    for (const { value } of Object.values(sheet.uniforms)) {
      if (!value?.isTexture || !(value.image?.width >= 1200) || value.minFilter === LinearFilter) continue;
      value.minFilter = LinearFilter; value.generateMipmaps = false;
      value.dispose(); value.needsUpdate = true; engine.wake();
    }
  }
}, 500);

// Is page number `index` on screen right now?
const showing = (index) => () => isMobileBook ? magazine.page===index : (magazine.visiblePages || [magazine.page]).includes(index);
animatePage(magazine, intro.canvas, intro.draw, showing(1));
animatePage(magazine, shelfiePage.canvas, shelfiePage.draw, showing(pageOrder.indexOf("shelfie")), 450);
demoControls(magazine, () => showing(3)() || showing(4)(), { name:"Edible", url:EDIBLE_URL, video:"edible" });
demoControls(magazine, () => showing(7)() || showing(8)(), { name:"Folio", url:FOLIO_URL, video:"folio" });
demoControls(magazine, () => showing(9)() || showing(10)(), { name:"Shelfie", url:SHELFIE_URL, video:"shelfie" });
// Email and WhatsApp buttons, shown only while the contact page is open.
// Icon paths from Simple Icons.
const icon = (path, colour) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="${colour}" aria-hidden="true"><path d="${path}"/></svg>`;
const contactBar = document.createElement("div");
contactBar.className = "bar demo-bar"; contactBar.hidden = true;
contactBar.innerHTML = `<a class="pill round" href="mailto:praisenlemchukwu@gmail.com" aria-label="Email Praise" title="Email">${icon("M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z", "#ea4335")}</a><a class="pill round" href="https://wa.me/2348131524532?text=${encodeURIComponent("Hi Praise, I saw your portfolio.")}" target="_blank" rel="noopener" aria-label="Message Praise on WhatsApp" title="WhatsApp">${icon("M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z", "#25d366")}</a>`;
document.querySelector('nav[aria-label="Book controls"]').append(contactBar);
window.setInterval(() => { contactBar.hidden = !showing(pageOrder.indexOf("contact"))(); }, 200);
function updateControls(detail={}) {
  const visible=detail.visiblePages || magazine.visiblePages || [magazine.page];
  const first=isMobileBook ? magazine.page : Math.min(...visible), last=isMobileBook ? magazine.page : Math.max(...visible), total=detail.pageCount || magazine.pageCount || pages.length;
  if (isMobileBook) {
    $("count").textContent=first===0 ? "Cover" : first>=total-1 ? "Back cover" : `${first} / ${total-2}`;
  } else {
    // Original approved desktop spread counter.
    const isCover=first===0 && last===0;
    $("count").textContent=isCover ? "Cover" : first===last ? `${first+1} / ${total}` : `${first+1}–${last+1} / ${total}`;
  }
  $("prev").disabled=first<=0; $("next").disabled=last>=total-1;
}
function positionClosedCover(detail={}) {
  if (isMobileBook) return; // the phone book never slides, every page sits in the same place
  const currentPage=detail.page ?? magazine.page;
  // Original desktop cover-centering logic, kept unchanged.
  const isDesktopSpread=window.matchMedia("(min-width: 760px) and (orientation: landscape)").matches && (detail.layout || magazine.layout)==="spread";
  if (isDesktopSpread && currentPage===0) root.dataset.closedSide="front";
  else if (isDesktopSpread && currentPage===pages.length-1) root.dataset.closedSide="back";
  else delete root.dataset.closedSide;
}
$("next").addEventListener("click",()=>{
  if (!isMobileBook && magazine.layout==="spread" && (magazine.page===0 || magazine.page===pages.length-1)) delete root.dataset.closedSide;
  magazine.next();
});
$("prev").addEventListener("click",()=>{
  if (!isMobileBook && magazine.layout==="spread" && (magazine.page===0 || magazine.page===pages.length-1)) delete root.dataset.closedSide;
  magazine.prev();
});
root.addEventListener("pointerdown",event=>{
  if (isMobileBook || !(event.target instanceof HTMLCanvasElement)) return;
  const pageBeforeTurn=magazine.page;
  // Original desktop drag-to-centre handler, unchanged.
  if (magazine.layout!=="spread") return;
  const bounds=event.target.getBoundingClientRect();
  const onFrontCover=magazine.page===0 && event.clientX>=bounds.left+bounds.width/2;
  const onBackCover=magazine.page===pages.length-1 && event.clientX<=bounds.left+bounds.width/2;
  if (!onFrontCover && !onBackCover) return;
  delete root.dataset.closedSide;
  window.setTimeout(()=>{if(magazine.page===pageBeforeTurn && !magazine.turning) positionClosedCover();},1000);
},{passive:true});
// Phones: swiping right anywhere on the page goes back (the library alone only listens on the rolled edge).
if (isMobileBook) {
  let swipe=null;
  root.addEventListener("pointerdown",event=>{ swipe={x:event.clientX,y:event.clientY,page:magazine.page}; });
  root.addEventListener("pointerup",event=>{
    if (!swipe) return;
    const dx=event.clientX-swipe.x, dy=event.clientY-swipe.y;
    if (dx>40 && dx>Math.abs(dy) && magazine.page===swipe.page) magazine.prev();
    swipe=null;
  });
  root.addEventListener("pointercancel",()=>{ swipe=null; });
}
magazine.addEventListener("ready",()=>{updateControls();positionClosedCover();});
magazine.addEventListener("pagechange",event=>{updateControls(event.detail);positionClosedCover(event.detail);});
magazine.addEventListener("error",event=>console.error("A portfolio page could not be rendered:",event.detail));
window.addEventListener("beforeunload",()=>magazine.dispose(),{once:true});
updateControls(); window.__book=magazine;

/* Phones: the last page turns like any other page and leaves the screen,
   older read pages are hidden and the back cover moves to the middle.
   Uses leafthrough 0.1.8 internals, so keep that version. */
if (isMobileBook) {
  let last = 0;
  let patched = null;
  const tidy = () => {
    requestAnimationFrame(tidy);
    const engine = magazine.view?.engine;
    if (!engine || engine.sheets.length < 2) return;
    if (engine !== patched) {
      // Stops the library unfolding every read page behind the back cover.
      engine.closing = () => 0;
      patched = engine;
      last = -1;
    }
    const { sheets } = engine;
    const turning = sheets[sheets.length - 2];
    const p = Math.min(1, Math.max(0, turning.progress));
    if (p === last) return;
    last = p;
    const amount = p * p * (3 - 2 * p);
    // Only the turning page moves. Older pages stay where they are and are
    // hidden early in the turn, so none of them can peek out from behind.
    for (const sheet of sheets.slice(0, -2)) sheet.mesh.material.visible = p < 0.12;
    turning.mesh.position.x = -1.4 * amount;
    root.style.transition = "none";
    root.style.transform = `translateX(${-3.7 * amount}%)`;
    engine.wake();
  };
  tidy();
}
