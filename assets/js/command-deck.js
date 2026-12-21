// Command Deck interaction: subtle local parallax only; the island is decorative.
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const coarsePointer = window.matchMedia("(pointer: coarse)").matches;

/** Add restrained pointer depth without making the project launcher hover-dependent. */
export function initCommandDeck() {
  const deck = document.querySelector("[data-command-deck]");
  const core = deck?.querySelector(".island-core");
  if (!deck || !core || reducedMotion || coarsePointer) return;

  let frame = 0;
  let x = 0;
  let y = 0;

  const paint = () => {
    frame = 0;
    core.style.setProperty("--deck-x", `${y}deg`);
    core.style.setProperty("--deck-y", `${x}deg`);
  };
  const onPointerMove = (event) => {
    const bounds = deck.getBoundingClientRect();
    x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 9;
    y = ((event.clientY - bounds.top) / bounds.height - 0.5) * -7;
    if (!frame) frame = requestAnimationFrame(paint);
  };
  const reset = () => {
    x = 0;
    y = 0;
    if (!frame) frame = requestAnimationFrame(paint);
  };

  deck.addEventListener("pointermove", onPointerMove, { passive: true });
  deck.addEventListener("pointerleave", reset);
}
