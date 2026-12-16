// Accessibility preference: reveal effects are skipped for reduced-motion visitors.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Initialize one-time reveal animations and the header's page-reading progress. */
export function initScrollEffects() {
  const header = document.querySelector(".site-header");
  const revealTargets = document.querySelectorAll(
    ".section-label, .section-main, .expertise-card, .project-card, .experience-card, .contact-section > *"
  );

  // Scroll reveals: IntersectionObserver activates each content block as it enters view.
  if (!reduceMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -48px 0px" });

    revealTargets.forEach((element, index) => {
      element.classList.add("reveal-on-scroll");
      if (element.matches(".expertise-card, .project-card")) {
        element.style.setProperty("--reveal-delay", `${(index % 4) * 75}ms`);
      }
      revealObserver.observe(element);
    });
  }

  // Reading progress: update the header indicator using a frame-throttled scroll handler.
  if (!header) return;
  let scheduled = false;

  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    header.style.setProperty("--page-progress", `${Math.min(1, Math.max(0, progress)) * 100}%`);
    header.classList.toggle("has-scrolled", window.scrollY > 24);
    scheduled = false;
  };

  const onScroll = () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(updateProgress);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  updateProgress();
}