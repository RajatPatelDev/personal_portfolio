// Project scene interactions: pointer-driven parallax for the decorative LISA and TraceNest diagrams.
// Content and project links are intentionally outside this visual interaction layer.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function initProjectScenes() {
  // Find only the two explicitly opted-in project visual containers.
  const scenes = document.querySelectorAll("[data-project-scene]");
  if (reduceMotion || !scenes.length) return;

  scenes.forEach((scene) => {
    const layer = scene.querySelector(".project-scene-layer");
    if (!layer) return;

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    // Convert pointer position to a restrained 3D angle around the visual center.
    const paint = () => {
      frame = 0;
      const rotateY = (pointerX - 0.5) * 14;
      const rotateX = (0.5 - pointerY) * 10;
      layer.style.setProperty("--scene-rotate-x", `${rotateX.toFixed(2)}deg`);
      layer.style.setProperty("--scene-rotate-y", `${rotateY.toFixed(2)}deg`);
    };

    // Schedule at most one transform update per animation frame.
    const handlePointerMove = (event) => {
      const bounds = scene.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      pointerX = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
      pointerY = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
      if (!frame) frame = requestAnimationFrame(paint);
    };

    // Restore the neutral perspective when the pointer leaves the project visual.
    const reset = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      pointerX = 0.5;
      pointerY = 0.5;
      layer.style.setProperty("--scene-rotate-x", "0deg");
      layer.style.setProperty("--scene-rotate-y", "0deg");
    };

    scene.addEventListener("pointermove", handlePointerMove, { passive: true });
    scene.addEventListener("pointerleave", reset);
    scene.addEventListener("pointercancel", reset);
  });
}
