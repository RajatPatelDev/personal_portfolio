const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export function initCardInteractions() {
  if (reduceMotion || !finePointer) return;

  document.querySelectorAll("[data-tilt]").forEach((card) => {
    let bounds;

    const handleMove = (event) => {
      bounds ??= card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      const rotateY = (x - 0.5) * 7;
      const rotateX = (0.5 - y) * 7;
      card.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
      card.style.setProperty("--pointer-x", `${x * 100}%`);
      card.style.setProperty("--pointer-y", `${y * 100}%`);
    };

    const reset = () => {
      bounds = undefined;
      card.style.transform = "";
    };

    card.addEventListener("pointerenter", () => { bounds = card.getBoundingClientRect(); });
    card.addEventListener("pointermove", handleMove);
    card.addEventListener("pointerleave", reset);
    card.addEventListener("pointercancel", reset);
  });
}