import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js";

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const entry = document.querySelector("#entryway");
const entryCanvas = document.querySelector("#entryway-scene");
const roadmapCanvas = document.querySelector("#roadmap-scene");
const renderers = [];

function createRenderer(canvas, alpha = true) {
  if (!canvas) return null;
  try {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderers.push(renderer);
    return renderer;
  } catch (error) {
    console.warn("Three.js scene could not start; the accessible page content remains available.", error);
    return null;
  }
}

function createDoorScene() {
  const renderer = createRenderer(entryCanvas);
  if (!renderer) {
    entry?.classList.add("is-dismissed");
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, entryCanvas.clientWidth / entryCanvas.clientHeight, 0.1, 50);
  camera.position.set(0, 0, 9.3);
  scene.add(new THREE.HemisphereLight(0xfff3cf, 0x213a2e, 2.3));
  const keyLight = new THREE.DirectionalLight(0xffd878, 3.1);
  keyLight.position.set(-3, 5, 6);
  scene.add(keyLight);

  const frameMaterial = new THREE.MeshStandardMaterial({ color: 0x183a2d, metalness: 0.2, roughness: 0.42 });
  const doorMaterial = new THREE.MeshStandardMaterial({ color: 0x315e45, metalness: 0.16, roughness: 0.45 });
  const trimMaterial = new THREE.MeshStandardMaterial({ color: 0xe7bd65, metalness: 0.72, roughness: 0.3 });
  const frame = new THREE.Mesh(new THREE.BoxGeometry(3.55, 5.2, 0.34), frameMaterial);
  frame.position.z = -0.34;
  scene.add(frame);

  const archLight = new THREE.PointLight(0xffe6a3, 24, 9);
  archLight.position.set(0, 0.2, 1.3);
  scene.add(archLight);

  function makeDoor(side) {
    const hinge = new THREE.Group();
    hinge.position.set(side * 1.53, 0, 0);
    scene.add(hinge);

    const panel = new THREE.Mesh(new THREE.BoxGeometry(1.48, 4.9, 0.16), doorMaterial);
    panel.position.x = -side * 0.74;
    hinge.add(panel);

    const inset = new THREE.Mesh(new THREE.BoxGeometry(1.1, 4.44, 0.035), frameMaterial);
    inset.position.set(-side * 0.74, 0, 0.1);
    hinge.add(inset);

    const accent = new THREE.Mesh(new THREE.BoxGeometry(0.018, 4.35, 0.025), trimMaterial);
    accent.position.set(-side * 0.74, 0, 0.13);
    hinge.add(accent);

    const handle = new THREE.Mesh(new THREE.SphereGeometry(0.075, 20, 14), trimMaterial);
    handle.position.set(-side * 1.3, -0.05, 0.18);
    hinge.add(handle);
    return hinge;
  }

  const leftDoor = makeDoor(-1);
  const rightDoor = makeDoor(1);
  const clock = new THREE.Clock();
  const duration = reducedMotion ? 0 : 1.7;
  let animationFrame;

  function animate() {
    const progress = duration ? Math.min(clock.getElapsedTime() / duration, 1) : 1;
    const eased = 1 - Math.pow(1 - progress, 3);
    leftDoor.rotation.y = -eased * 1.35;
    rightDoor.rotation.y = eased * 1.35;
    renderer.render(scene, camera);
    if (progress < 1 && !entry?.classList.contains("is-dismissed")) {
      animationFrame = requestAnimationFrame(animate);
    } else {
      entry?.classList.add("is-dismissed");
    }
  }
  animate();

  function resize() {
    const width = entryCanvas.clientWidth;
    const height = entryCanvas.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
  addEventListener("resize", resize, { passive: true });
  document.querySelector("#entryway-skip")?.addEventListener("click", () => {
    cancelAnimationFrame(animationFrame);
  });
}

function createRoadmapScene() {
  const renderer = createRenderer(roadmapCanvas, false);
  if (!renderer) return;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xefefe3);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.85;
  const camera = new THREE.PerspectiveCamera(34, roadmapCanvas.clientWidth / roadmapCanvas.clientHeight, 0.1, 50);
  camera.position.set(0, 7.5, 14);
  camera.lookAt(0, 0, 0);
  scene.add(new THREE.HemisphereLight(0xfff9e8, 0x50684f, 1.2));
  const sunlight = new THREE.DirectionalLight(0xffe5a0, 1.8);
  sunlight.position.set(-5, 9, 6);
  scene.add(sunlight);

  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-5.3, -0.03, 3.1),
    new THREE.Vector3(-3.1, 0.12, 2.4),
    new THREE.Vector3(-2.2, 0.2, 0.3),
    new THREE.Vector3(0, 0.28, -0.15),
    new THREE.Vector3(2.2, 0.36, -0.4),
    new THREE.Vector3(3.2, 0.42, -2.35),
    new THREE.Vector3(5.2, 0.52, -2.8)
  ]);
  const road = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 100, 0.095, 10, false),
    new THREE.MeshStandardMaterial({ color: 0xc49b54, roughness: 0.62, metalness: 0.16 })
  );
  scene.add(road);

  const milestoneGeometry = new THREE.CylinderGeometry(0.2, 0.28, 0.24, 6);
  const milestoneMaterial = new THREE.MeshStandardMaterial({ color: 0x2e704d, roughness: 0.38, metalness: 0.12 });
  const capMaterial = new THREE.MeshStandardMaterial({ color: 0xf4c94f, emissive: 0x59440a, emissiveIntensity: 0.22 });
  const solarTexture = new THREE.TextureLoader().load(new URL("../assets/products/solar-panel-texture.webp", import.meta.url).href);
  solarTexture.colorSpace = THREE.SRGBColorSpace;
  const solarPanelMaterial = new THREE.MeshStandardMaterial({ map: solarTexture, metalness: 0.28, roughness: 0.42 });
  const stations = [];
  curve.getPoints(6).forEach((point, index) => {
    const platform = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.52, 0.15, 6), milestoneMaterial);
    platform.position.copy(point);
    platform.position.y += 0.04;
    scene.add(platform);

    const marker = new THREE.Mesh(milestoneGeometry, milestoneMaterial);
    marker.position.copy(point);
    marker.position.y += 0.26;
    scene.add(marker);

    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.105, 18, 12), capMaterial);
    cap.position.copy(point);
    cap.position.y += 0.49;
    scene.add(cap);
    stations.push({ marker, cap, phase: index * 0.65 });

    if (index === 3 || index === 5) {
      for (let panelIndex = 0; panelIndex < 3; panelIndex += 1) {
        const solarPanel = new THREE.Mesh(
          new THREE.BoxGeometry(0.62, 0.07, 0.36),
          solarPanelMaterial
        );
        solarPanel.position.set(point.x + (panelIndex - 1) * 0.39, point.y + 0.13, point.z + 0.65);
        solarPanel.rotation.x = -0.18;
        scene.add(solarPanel);
      }
    }
  });

  const clock = new THREE.Clock();
  let animationFrame;
  function render() {
    const time = clock.getElapsedTime();
    stations.forEach(({ marker, cap, phase }) => {
      const bob = reducedMotion ? 0 : Math.sin(time * 1.6 + phase) * 0.055;
      marker.position.y = 0.26 + bob;
      cap.position.y = 0.49 + bob;
    });
    renderer.render(scene, camera);
    if (!reducedMotion) animationFrame = requestAnimationFrame(render);
  }
  render();

  function resize() {
    const width = roadmapCanvas.clientWidth;
    const height = roadmapCanvas.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
  addEventListener("resize", resize, { passive: true });
}

createDoorScene();
createRoadmapScene();
addEventListener("pagehide", () => {
  renderers.forEach((renderer) => renderer.dispose());
});
