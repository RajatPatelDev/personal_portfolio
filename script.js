const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Accessible mobile navigation.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#site-nav");
function closeMenu() {
  navigation?.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "Open navigation");
}
menuButton?.addEventListener("click", () => {
  const open = navigation?.classList.toggle("open") ?? false;
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
navigation?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

// Progressive enhancement: a restrained 3D object behind the centered hero.
// If WebGL or the CDN is unavailable, the CSS atmosphere remains as a fallback.
async function createHeroScene() {
  const canvas = document.querySelector("#hero-canvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try {
    const THREE = await import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js");
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 7;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.setClearColor(0x000000, 0);
    const group = new THREE.Group();
    scene.add(group);

    const geometry = new THREE.IcosahedronGeometry(1.35, 2);
    const material = new THREE.MeshStandardMaterial({
      color: 0xbba77d, metalness: 0.78, roughness: 0.28,
      wireframe: true, transparent: true, opacity: 0.34
    });
    const shell = new THREE.Mesh(geometry, material);
    group.add(shell);

    const inner = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.82, 1),
      new THREE.MeshStandardMaterial({ color: 0x87958a, metalness: 0.85, roughness: 0.3, wireframe: true, transparent: true, opacity: 0.18 })
    );
    group.add(inner);

    const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xc9b58b, transparent: true, opacity: 0.25, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.003, 8, 160), ringMaterial);
    ring.rotation.x = 1.12;
    ring.rotation.y = 0.24;
    group.add(ring);

    const points = [];
    for (let i = 0; i < 170; i++) {
      points.push((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 3);
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
    const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({ color: 0xc9b58b, size: 0.012, transparent: true, opacity: 0.55 }));
    scene.add(particles);
    scene.add(new THREE.AmbientLight(0xffffff, 1.5));
    const keyLight = new THREE.PointLight(0xe4d0a4, 22);
    keyLight.position.set(3, 3, 4);
    scene.add(keyLight);

    const resize = () => {
      const width = canvas.clientWidth || window.innerWidth;
      const height = canvas.clientHeight || window.innerHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      const scale = width < 650 ? 0.7 : width < 1000 ? 0.86 : 1;
      group.scale.setScalar(scale);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    let pointerX = 0;
    let pointerY = 0;
    window.addEventListener("pointermove", (event) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 0.22;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 0.16;
    }, { passive: true });

    let frame = 0;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      group.rotation.y += 0.0018;
      group.rotation.x += 0.0007;
      group.rotation.y += (pointerX - group.rotation.y * 0.04) * 0.001;
      group.rotation.x += (pointerY - group.rotation.x * 0.04) * 0.001;
      particles.rotation.y -= 0.00012;
      renderer.render(scene, camera);
    };
    animate();
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelAnimationFrame(frame);
      else animate();
    });
  } catch (error) {
    console.info("3D enhancement unavailable; using the CSS hero background.", error);
  }
}
createHeroScene();