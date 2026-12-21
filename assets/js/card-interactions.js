// Capability checks: do not apply pointer-driven motion when the visitor requests less motion.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Add lightweight pointer tilt and local highlight to cards marked with data-tilt. */
export function initCardInteractions() {
  const cards = document.querySelectorAll("[data-tilt]");
  if (reduceMotion || !finePointer || !cards.length) return;

  cards.forEach((card) => {
    let bounds;
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    // Render update: translate normalized pointer coordinates into a subtle 3D tilt.
    const paint = () => {
      frame = 0;
      const x = pointerX;
      const y = pointerY;
      const rotateY = (x - 0.5) * 5;
      const rotateX = (0.5 - y) * 5;

      card.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
      card.style.setProperty("--pointer-x", `${x * 100}%`);
      card.style.setProperty("--pointer-y", `${y * 100}%`);
      card.style.willChange = "transform";
      card.classList.add("is-tilting");
    };

    // Pointer input: cache card bounds and schedule at most one visual update per frame.
    const handleMove = (event) => {
      bounds ??= card.getBoundingClientRect();
      pointerX = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
      pointerY = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
      if (!frame) frame = requestAnimationFrame(paint);
    };

    // Interaction cleanup: restore the neutral card state when the pointer leaves.
    const reset = () => {
      bounds = undefined;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      card.style.transform = "";
      card.style.willChange = "";
      card.style.setProperty("--pointer-x", "50%");
      card.style.setProperty("--pointer-y", "50%");
      card.classList.remove("is-tilting");
    };

    card.addEventListener("pointerenter", () => { bounds = card.getBoundingClientRect(); });
    card.addEventListener("pointermove", handleMove);
    card.addEventListener("pointerleave", reset);
    card.addEventListener("pointercancel", reset);
  });
}