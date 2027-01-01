/* "Watch demo" and "Try it live" buttons, shown while a project's pages are open. */
export function demoControls(magazine, isShowing, { name, url, video }) {
  const nav = document.querySelector('nav[aria-label="Book controls"]');
  const bar = document.createElement("div");
  bar.className = "bar demo-bar"; bar.hidden = true;
  bar.innerHTML = `${video ? '<button type="button" class="pill main">Watch demo</button>' : ""}<a class="pill" href="${url}" target="_blank" rel="noopener">Try it live ↗</a>`;
  nav.append(bar);
  if (!video) { window.setInterval(() => { bar.hidden = !isShowing(); }, 200); return; }

  const dialog = document.createElement("dialog");
  dialog.className = "demo-dialog"; dialog.setAttribute("aria-label", `${name} demo`);
  dialog.innerHTML = `<button type="button" aria-label="Close demo">×</button><video controls playsinline muted loop preload="none" poster="videos/${video}.jpg"><source src="videos/${video}.mp4" type="video/mp4"><source src="videos/${video}.webm" type="video/webm"></video>`;
  document.body.append(dialog);
  const big = dialog.querySelector("video");
  bar.querySelector("button").addEventListener("click", () => { dialog.showModal(); big.currentTime = 0; big.play().catch(() => {}); });
  dialog.querySelector("button").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => big.pause());
  // The book listens for arrow keys everywhere; keep them in the video while it is open.
  dialog.addEventListener("keydown", (e) => e.stopPropagation());

  window.setInterval(() => {
    bar.hidden = !isShowing();
    // Start fetching the video as soon as its button appears, so it opens quickly.
    if (!bar.hidden && big.preload === "none") { big.preload = "auto"; big.load(); }
  }, 200);
}
