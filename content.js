// 1) If we land on a Shorts URL (including YouTube's in-page navigation), leave immediately.
function leaveShorts() {
  if (location.pathname.startsWith("/shorts")) location.replace("https://www.youtube.com/");
}
leaveShorts();
window.addEventListener("yt-navigate-start", (e) => {
  const url = (e.detail && e.detail.url) || "";
  if (url.startsWith("/shorts")) {
    e.stopImmediatePropagation();
    location.replace("https://www.youtube.com/");
  }
}, true);
window.addEventListener("yt-navigate-finish", leaveShorts);

// 2) Remove (not just hide) leftover Shorts items so they are never rendered.
const SELECTOR = [
  "ytd-reel-shelf-renderer", "ytm-reel-shelf-renderer", "ytd-reel-item-renderer",
  "ytm-shorts-lockup-view-model", "ytm-shorts-lockup-view-model-v2"
].join(",");
let queued = false;
function sweep() {
  queued = false;
  document.querySelectorAll(SELECTOR).forEach((el) => el.remove());
  document.querySelectorAll('a[href^="/shorts/"]').forEach((a) => {
    const card = a.closest(
      "ytd-video-renderer, ytd-grid-video-renderer, ytd-compact-video-renderer, ytd-rich-item-renderer, ytm-video-with-context-renderer"
    );
    if (card) card.remove();
  });
}
new MutationObserver(() => {
  if (!queued) { queued = true; requestAnimationFrame(sweep); }
}).observe(document.documentElement, { childList: true, subtree: true });
