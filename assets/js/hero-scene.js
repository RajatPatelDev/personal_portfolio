// Dependency configuration: load Three.js on demand so the static page stays lightweight.
const THREE_URL = "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Build and animate the interactive Three.js scene behind the hero content. */
export async function initHeroScene() {
  const canvas = document.querySelector("#hero-canvas");
  if (!canvas) return;
  if (reduceMotion) {
    canvas.classList.add("is-fallback");
    return;
  }

  let renderer;
  let animationFrame = 0;
  let isVisible = true;
  let pointerX = 0;
  let pointerY = 0;
  let targetX = 0;
  let targetY = 0;

  try {
    // Renderer and camera: attach a transparent, capped-pixel-ratio WebGL scene to the hero canvas.
    const THREE = await import(THREE_URL);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);

    const object = new THREE.Group();
    scene.add(object);

    // Core geometry: layered wireframe polyhedra form the central 3D object.
    const outer = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.42, 2),
      new THREE.MeshStandardMaterial({ color: 0xc4ad7d, metalness: 0.82, roughness: 0.3, wireframe: true, transparent: true, opacity: 0.34 })
    );
    object.add(outer);

    const inner = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.88, 1),
      new THREE.MeshStandardMaterial({ color: 0x91a394, metalness: 0.8, roughness: 0.34, wireframe: true, transparent: true, opacity: 0.2 })
    );
    object.add(inner);

    // Orbital system: thin torus meshes create the rotating rings around the core.
    const rings = new THREE.Group();
    [2.02, 2.22].forEach((radius, index) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.004, 6, 180),
        new THREE.MeshBasicMaterial({ color: index ? 0x849887 : 0xcbb68b, transparent: true, opacity: index ? 0.16 : 0.28 })
      );
      ring.rotation.set(index ? 1.28 : 0.92, index ? -0.34 : 0.2, index * 0.7);
      rings.add(ring);
    });
    object.add(rings);

    // Particle field: small points add depth without using heavy textures.
    const particleCount = 220;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({ color: 0xcbb68b, size: 0.014, transparent: true, opacity: 0.58, sizeAttenuation: true })
    );
    scene.add(particles);

    // Lighting: soft ambient fill plus warm and cool point lights define the metallic palette.
    scene.add(new THREE.AmbientLight(0xffffff, 1.35));
    const warmLight = new THREE.PointLight(0xe6d3a8, 20, 12);
    warmLight.position.set(3, 2.5, 4);
    scene.add(warmLight);
    const coolLight = new THREE.PointLight(0x718b79, 9, 10);
    coolLight.position.set(-3, -2, 2);
    scene.add(coolLight);

    // Responsive sizing: update drawing dimensions, camera aspect and scene scale.
    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      object.scale.setScalar(width < 650 ? 0.68 : width < 1000 ? 0.84 : 1);
    };

    // Input mapping: convert pointer/touch position into eased camera and object parallax targets.
    const updatePointer = (clientX, clientY) => {
      targetX = (clientX / window.innerWidth - 0.5) * 0.9;
      targetY = (clientY / window.innerHeight - 0.5) * 0.55;
    };

    const onPointerMove = (event) => updatePointer(event.clientX, event.clientY);
    const onTouchMove = (event) => {
      const touch = event.touches[0];
      if (touch) updatePointer(touch.clientX, touch.clientY);
    };
    const resetPointer = () => { targetX = 0; targetY = 0; };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("touchmove", onTouchMove, { passive: true });
    canvas.addEventListener("pointerleave", resetPointer);
    resize();

    // Visibility lifecycle: pause rendering when the hero canvas is outside the viewport.
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) start();
      else stop();
    }, { threshold: 0.05 });
    observer.observe(canvas);

    let lastFrame = 0;
    // Animation loop: ease input, rotate geometry and render at a capped update cadence.
    const render = (time) => {
      animationFrame = 0;
      if (!isVisible || document.hidden) return;
      if (time - lastFrame < 30) {
        animationFrame = requestAnimationFrame(render);
        return;
      }
      lastFrame = time;

      pointerX += (targetX - pointerX) * 0.045;
      pointerY += (targetY - pointerY) * 0.045;
      object.rotation.y += 0.0018;
      object.rotation.x += 0.00055;
      object.rotation.y += pointerX * 0.006;
      object.rotation.x += pointerY * 0.006;
      object.position.x += (pointerX * 0.22 - object.position.x) * 0.025;
      object.position.y += (-pointerY * 0.16 - object.position.y) * 0.025;
      rings.rotation.z += 0.00045;
      inner.rotation.y -= 0.0012;
      particles.rotation.y -= 0.00012;
      camera.position.x += (pointerX * 0.16 - camera.position.x) * 0.02;
      camera.position.y += (-pointerY * 0.12 - camera.position.y) * 0.02;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      animationFrame = requestAnimationFrame(render);
    };

    // Animation controls: prevent duplicate frames and stop work when the page is hidden.
    function start() {
      if (!animationFrame && isVisible && !document.hidden) animationFrame = requestAnimationFrame(render);
    }
    function stop() {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    }

    const onVisibilityChange = () => document.hidden ? stop() : start();
    document.addEventListener("visibilitychange", onVisibilityChange);
    start();

    // Resource cleanup: stop animation and release WebGL/geometry resources when leaving the page.
    window.addEventListener("pagehide", () => {
      stop();
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("pointerleave", resetPointer);
      scene.traverse((child) => {
        child.geometry?.dispose();
        if (Array.isArray(child.material)) child.material.forEach((material) => material.dispose());
        else child.material?.dispose();
      });
      renderer?.dispose();
    }, { once: true });
  // Graceful fallback: keep CSS hero decoration available if Three.js or WebGL fails.
  } catch (error) {
    console.warn("Three.js hero enhancement could not load. CSS fallback remains active.", error);
    canvas.classList.add("is-fallback");
  }
}