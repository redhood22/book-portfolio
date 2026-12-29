import { LeafThrough } from "leafthrough";
import { paint, mobilePaint } from "./pages.js";

const $ = (id) => document.getElementById(id);
const isMobileBook = window.matchMedia("(max-width: 759px)").matches;
const desktopPageOrder = ["cover", "inside", "one", "two", "three", "four", "five", "six", "seven", "backcover"];
const mobilePageOrder = ["cover", "inside", "farmOne", "farmTwo", "vyceOne", "vyceTwo", "casheerOne", "casheerTwo", "interests", "contact", "backcover"];
const pageOrder = isMobileBook ? mobilePageOrder : desktopPageOrder;
const pageArt = isMobileBook ? mobilePaint : paint;
const pageAlt = { cover:"Front cover, Praise's portfolio", inside:"Introduction", one:"FarmWise project", two:"Vyce project", three:"Casheer project", four:"Interests and skills", five:"Contact information", six:"Closing note", seven:"Endpaper", backcover:"Back cover" };
const mobileAlt = { cover:"Front cover, Praise's portfolio", blank:"Blank facing page", inside:"Introduction", farmOne:"FarmWise project overview", farmTwo:"FarmWise features and technology", vyceOne:"Vyce project overview", vyceTwo:"Vyce shopping experience and technology", casheerOne:"Casheer project overview", casheerTwo:"Casheer contribution and technology", interests:"Interests and skills", contact:"Contact information", endpaper:"Closing note", backcover:"Back cover" };
const pageText = {
  cover:"Praise, a little book of work", inside:"A small collection of projects, experiments and things I enjoy building.",
  one:"FarmWise, agricultural advisory platform for Nigerian smallholder farmers.", two:"Vyce, Django gymwear store with product categories, accounts and cart.",
  three:"Casheer, group AI expense tracker. Frontend UI and UX, testing and documentation.", four:"Frontend development, UI and UX, backend development and creative experiments.", five:"Get in touch about projects and collaborations.",
  farmOne:"FarmWise project overview, a web platform for Nigerian smallholder farmers.", farmTwo:"FarmWise features, including weather forecasts, crop disease checks and practical farming guidance.",
  vyceOne:"Vyce project overview, a Django-powered gymwear store.", vyceTwo:"Vyce shopping features, including product categories, product details, accounts and cart functionality.",
  casheerOne:"Casheer project overview, an AI expense-tracking group project.", casheerTwo:"Casheer contribution, frontend UI and UX, testing and documentation.",
  interests:"Interests including frontend development, UI and UX, backend development and creative experiments.", contact:"Contact information and closing note.", endpaper:"A closing note about future work."
};
// Phones paint their pages once, so wait for the fonts first.
if (isMobileBook) await Promise.all(["400", "800"].map(w => `${w} 62px "Bricolage Grotesque"`).concat('600 62px Caveat').map(f => document.fonts.load(f))).catch(() => {});
const pages = pageOrder.map(key => ({ src:pageArt[key](), alt:(isMobileBook ? mobileAlt[key] : pageAlt[key]) || key, text:pageText[key] || "" }));
const root = $("book-stage");
// Desktop's approved initial cover position is retained exactly.
if (!isMobileBook && window.matchMedia("(min-width: 760px) and (orientation: landscape)").matches) root.dataset.closedSide = "front";
const magazine = new LeafThrough(root, {
  pages, pageAspect:1600/1200, layout:isMobileBook ? "single" : "auto",
  spreadQuery:"(min-width: 760px) and (orientation: landscape)", startPage:0, loop:false, bleed:true, preload:Infinity,
  paper:{grain:true,grainStrength:0.13,wrinkles:0.85,bulge:0.9,showThrough:0,inkGloss:0.12,roughness:0.78,metalness:0,backColor:"#ffffff",sheetGap:0.00045},
  motion:{speed:1,curl:1,dragDistance:0.9,commitThreshold:0.16,maxTilt:38,jitter:true,hoverLift:0.025,reducedMotion:"auto"},
  interaction:{drag:true,click:true,hold:true,hover:true,keyboard:"global"},
  lighting:{shadows:true,floorShadow:0.18}, label:"Praise, a little book of work",
  ...(isMobileBook && {
    paper:{grain:true,grainStrength:0.13,wrinkles:0.6,bulge:1,showThrough:0,inkGloss:0.12,roughness:0.78,metalness:0,backColor:"#ffffff",sheetGap:0.0012},
    motion:{speed:1,curl:1,dragDistance:1.1,commitThreshold:0.12,maxTilt:30,jitter:true,reducedMotion:"auto"}
  })
});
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
