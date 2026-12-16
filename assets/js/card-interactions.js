const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export function initCardInteractions() {
  const cards = document.querySelectorAll("[data-tilt]");
  if (reduceMotion || !finePointer || !cards.length) return;

  cards.forEach((card) => {
    let bounds;
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const paint = () => {
      frame = 0;
      const x = pointerX;
      const y = pointerY;
      const rotateY = (x - 0.5) * 8;
      const rotateX = (0.5 - y) * 8;

      card.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      card.style.setProperty("--pointer-x", `${x * 100}%`);
      card.style.setProperty("--pointer-y", `${y * 100}%`);
      card.classList.add("is-tilting");
    };

    const handleMove = (event) => {
      bounds ??= card.getBoundingClientRect();
      pointerX = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
      pointerY = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const reset = () => {
      bounds = undefined;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      card.style.transform = "";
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