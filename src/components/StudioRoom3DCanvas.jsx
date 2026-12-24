import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import gsap from "gsap";

const CAMERA_VIEWS = {
  overview: { pos: [7.6, 5.8, 7.8], target: [0, 1.15, 0] },
  work: { pos: [2.4, 2.55, 2.95], target: [-0.35, 1.75, -1.1] },
  about: { pos: [2.6, 2.7, 3.6], target: [-2.85, 2.35, -0.35] },
  skills: { pos: [2.2, 3.1, 3.2], target: [1.45, 1.45, -1.05] },
  contact: { pos: [3.2, 2.6, 3.4], target: [1.65, 1.25, 0.45] }
};

/**
 * Generates an animated live UI canvas texture for the 3D desk monitor screen.
 */
function createMonitorCanvasTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 288;
  const ctx = canvas.getContext("2d");

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;

  const draw = (t, isDark) => {
    ctx.fillStyle = isDark ? "#0d111a" : "#111827";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Header bar
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.fillRect(14, 14, 484, 30);
    ["#ff5f56", "#ffbd2e", "#27c93f"].forEach((col, i) => {
      ctx.beginPath();
      ctx.arc(30 + i * 16, 29, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = col;
      ctx.fill();
    });

    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 12px monospace";
    ctx.fillText("FIGMA // SELECTED_WORK_2026", 88, 33);

    // Left hero card
    ctx.fillStyle = "rgba(255,255,255,0.05)";
    ctx.fillRect(14, 56, 232, 214);
    ctx.fillStyle = "#ff6b35";
    ctx.fillRect(28, 74, 68, 18);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText("FINPAY UX", 28, 118);
    ctx.fillStyle = "#34d399";
    ctx.font = "bold 14px monospace";
    ctx.fillText("+34% CONVERSION", 28, 144);

    // Animated wave chart inside monitor
    ctx.beginPath();
    for (let x = 0; x <= 196; x += 6) {
      const y = 218 + Math.sin(x * 0.05 + t * 2.2) * 18 + Math.cos(x * 0.03 - t) * 8;
      if (x === 0) ctx.moveTo(28 + x, y);
      else ctx.lineTo(28 + x, y);
    }
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Right component cards
    const cards = [
      { label: "PULSE SAAS", color: "#38bdf8", y: 56 },
      { label: "AURA TOKENS", color: "#34d399", y: 132 },
      { label: "NOMAD APP", color: "#fbbf24", y: 208 }
    ];
    cards.forEach((c, idx) => {
      ctx.fillStyle = "rgba(255,255,255,0.05)";
      ctx.fillRect(260, c.y, 238, 62);
      ctx.fillStyle = c.color;
      ctx.fillRect(260, c.y, 5, 62);
      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 13px sans-serif";
      ctx.fillText(c.label, 278, c.y + 26);

      const barW = 90 + Math.sin(t * 1.4 + idx) * 35;
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      ctx.fillRect(278, c.y + 38, 180, 7);
      ctx.fillStyle = c.color;
      ctx.fillRect(278, c.y + 38, barW, 7);
    });

    tex.needsUpdate = true;
  };

  return { tex, draw };
}

/**
 * Interactive Three.js 3D Isometric Designer Studio Room.
 * Supports smooth drag orbit, camera fly-to transitions per zone,
 * hover raycast highlights, Day/Night desk lamp toggle, and 2D projected hotspots.
 */
export default function StudioRoom3DCanvas({
  isDark,
  activeZone,
  autoOrbit,
  onSelectZone,
  onToggleLamp,
  onBrewCoffee,
  onHotspotsUpdate
}) {
  const mountRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const stateRef = useRef({ isDark, activeZone, autoOrbit });
  const callbacksRef = useRef({ onSelectZone, onToggleLamp, onBrewCoffee, onHotspotsUpdate });

  useEffect(() => {
    stateRef.current = { isDark, activeZone, autoOrbit };
  }, [isDark, activeZone, autoOrbit]);

  useEffect(() => {
    callbacksRef.current = { onSelectZone, onToggleLamp, onBrewCoffee, onHotspotsUpdate };
  }, [onSelectZone, onToggleLamp, onBrewCoffee, onHotspotsUpdate]);

  // Smooth GSAP Camera Fly-To when activeZone changes
  useEffect(() => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;

    const preset = CAMERA_VIEWS[activeZone || "overview"] || CAMERA_VIEWS.overview;

    gsap.to(cam.position, {
      x: preset.pos[0],
      y: preset.pos[1],
      z: preset.pos[2],
      duration: 0.95,
      ease: "power3.inOut"
    });
    gsap.to(ctrl.target, {
      x: preset.target[0],
      y: preset.target[1],
      z: preset.target[2],
      duration: 0.95,
      ease: "power3.inOut",
      onUpdate: () => ctrl.update()
    });
  }, [activeZone]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(...CAMERA_VIEWS.overview.pos);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_VIEWS.overview.target);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 3.2;
    controls.maxDistance = 14.5;
    controls.minPolarAngle = Math.PI * 0.16;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.minAzimuthAngle = -Math.PI * 0.12;
    controls.maxAzimuthAngle = Math.PI * 0.56;
    controlsRef.current = controls;

    // Lighting Setup (Daylight vs Lamp-lit Night transitions smoothly)
    const ambientLight = new THREE.AmbientLight(0xfff5e8, isDark ? 0.38 : 0.92);
    scene.add(ambientLight);

    const sunDirLight = new THREE.DirectionalLight(0xfff1d6, isDark ? 0.35 : 1.35);
    sunDirLight.position.set(7, 10, 6);
    sunDirLight.castShadow = true;
    sunDirLight.shadow.mapSize.set(1024, 1024);
    sunDirLight.shadow.camera.near = 1;
    sunDirLight.shadow.camera.far = 26;
    sunDirLight.shadow.camera.left = -6;
    sunDirLight.shadow.camera.right = 6;
    sunDirLight.shadow.camera.top = 6;
    sunDirLight.shadow.camera.bottom = -6;
    sunDirLight.shadow.bias = -0.001;
    scene.add(sunDirLight);

    const fillLight = new THREE.DirectionalLight(0xbae6fd, isDark ? 0.32 : 0.45);
    fillLight.position.set(-6, 5, -5);
    scene.add(fillLight);

    // Desk Lamp Warm SpotLight
    const lampSpot = new THREE.PointLight(0xffb454, isDark ? 10 : 1.2, 10, 1.8);
    lampSpot.position.set(-1.75, 2.25, -0.75);
    lampSpot.castShadow = true;
    scene.add(lampSpot);

    // Studio Root Group
    const room = new THREE.Group();
    scene.add(room);

    // Helper for registering interactive hitboxes
    const interactiveMeshes = [];
    const glowMaterials = {};
    const registerInteractive = (mesh, zoneId, highlightMat) => {
      mesh.userData.zoneId = zoneId;
      interactiveMeshes.push(mesh);
      if (highlightMat) {
        glowMaterials[zoneId] = glowMaterials[zoneId] || [];
        glowMaterials[zoneId].push(highlightMat);
      }
    };

    // 1. Isometric Diorama Base Floor & Cutaway Walls
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xd6b58d,
      roughness: 0.78,
      metalness: 0.04
    });
    const floorBase = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.3, 5.4), floorMat);
    floorBase.position.set(0, -0.15, 0);
    floorBase.receiveShadow = true;
    room.add(floorBase);

    // Subtle floor plank lines
    const plankMat = new THREE.MeshStandardMaterial({ color: 0xba956b, roughness: 0.85 });
    for (let i = -2; i <= 2; i += 1) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(6.38, 0.01, 0.03), plankMat);
      strip.position.set(0, 0.005, i * 1.05);
      strip.receiveShadow = true;
      room.add(strip);
    }

    // Cozy Woven Rug under Desk
    const rugMat = new THREE.MeshStandardMaterial({ color: 0x3b4d63, roughness: 0.95 });
    const rug = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.03, 3.0), rugMat);
    rug.position.set(0.25, 0.015, 0.25);
    rug.receiveShadow = true;
    room.add(rug);

    // Back & Left Studio Walls
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xf4eee4, roughness: 0.88 });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(6.4, 4.1, 0.22), wallMat);
    backWall.position.set(0, 1.9, -2.59);
    backWall.receiveShadow = true;
    backWall.castShadow = true;
    room.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, 4.1, 5.4), wallMat);
    leftWall.position.set(-3.09, 1.9, 0);
    leftWall.receiveShadow = true;
    leftWall.castShadow = true;
    room.add(leftWall);

    // Warm Wooden Baseboards
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.6 });
    const backTrim = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.16, 0.05), trimMat);
    backTrim.position.set(0, 0.08, -2.46);
    room.add(backTrim);
    const leftTrim = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 5.2), trimMat);
    leftTrim.position.set(-2.96, 0.08, 0);
    room.add(leftTrim);

    // Sunlit / Starlit Studio Window on Back Right Wall
    const winGroup = new THREE.Group();
    winGroup.position.set(1.85, 2.35, -2.46);
    const winFrame = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 1.55, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x3b2f2f, roughness: 0.5 })
    );
    winGroup.add(winFrame);
    const winSkyMat = new THREE.MeshBasicMaterial({ color: isDark ? 0x0f172a : 0xbae6fd });
    const winGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 1.35), winSkyMat);
    winGlass.position.z = 0.045;
    winGroup.add(winGlass);
    // Window crossbars
    const mullionV = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 1.38, 0.03),
      new THREE.MeshStandardMaterial({ color: 0x3b2f2f })
    );
    mullionV.position.z = 0.05;
    winGroup.add(mullionV);
    const mullionH = new THREE.Mesh(
      new THREE.BoxGeometry(1.58, 0.05, 0.03),
      new THREE.MeshStandardMaterial({ color: 0x3b2f2f })
    );
    mullionH.position.z = 0.05;
    winGroup.add(mullionH);
    room.add(winGroup);

    // 2. Designer Workbench Desk
    const deskTopMat = new THREE.MeshStandardMaterial({ color: 0xc28f5b, roughness: 0.45 });
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.14, 1.85), deskTopMat);
    deskTop.position.set(0.15, 1.05, -0.95);
    deskTop.castShadow = true;
    deskTop.receiveShadow = true;
    room.add(deskTop);

    // Dark steel desk legs
    const legMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.6 });
    [
      [-1.78, 0.52, -1.72],
      [2.08, 0.52, -1.72],
      [-1.78, 0.52, -0.18],
      [2.08, 0.52, -0.18]
    ].forEach(([lx, ly, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.04, 12), legMat);
      leg.position.set(lx, ly, lz);
      leg.castShadow = true;
      room.add(leg);
    });

    // Desk Mat
    const deskPad = new THREE.Mesh(
      new THREE.BoxGeometry(2.15, 0.02, 0.92),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9 })
    );
    deskPad.position.set(-0.25, 1.13, -0.78);
    deskPad.receiveShadow = true;
    room.add(deskPad);

    // 3. INTERACTIVE OBJECT A: Desk Ultrawide Monitor -> WORK
    const monitorGroup = new THREE.Group();
    monitorGroup.position.set(-0.28, 1.12, -1.25);

    const standNeck = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.48, 0.1), legMat);
    standNeck.position.set(0, 0.24, -0.05);
    standNeck.castShadow = true;
    monitorGroup.add(standNeck);

    const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.04, 0.36), legMat);
    standBase.position.set(0, 0.02, 0);
    monitorGroup.add(standBase);

    const bezelMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      roughness: 0.3,
      metalness: 0.4,
      emissive: new THREE.Color(0x000000)
    });
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.95, 1.08, 0.08), bezelMat);
    bezel.position.set(0, 0.78, 0.02);
    bezel.castShadow = true;
    monitorGroup.add(bezel);

    const { tex: monitorTex, draw: drawMonitor } = createMonitorCanvasTexture();
    const screenMat = new THREE.MeshBasicMaterial({ map: monitorTex });
    const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.82, 0.96), screenMat);
    screenMesh.position.set(0, 0.78, 0.065);
    monitorGroup.add(screenMesh);

    registerInteractive(bezel, "work", bezelMat);
    registerInteractive(screenMesh, "work", bezelMat);
    room.add(monitorGroup);

    // Mechanical Keyboard & Mouse
    const kbMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.86, 0.045, 0.3),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.4 })
    );
    kbMesh.position.set(-0.32, 1.15, -0.72);
    kbMesh.castShadow = true;
    room.add(kbMesh);

    const mouseMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.04, 0.22),
      new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.35 })
    );
    mouseMesh.position.set(0.32, 1.15, -0.72);
    mouseMesh.castShadow = true;
    room.add(mouseMesh);

    // 4. INTERACTIVE OBJECT B: Architect Desk Lamp -> DAY/NIGHT TOGGLE
    const lampGroup = new THREE.Group();
    lampGroup.position.set(-1.68, 1.12, -1.18);

    const lampBaseMat = new THREE.MeshStandardMaterial({
      color: 0xff5a26,
      roughness: 0.35,
      emissive: new THREE.Color(0x000000)
    });
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 0.07, 20), lampBaseMat);
    lampBase.position.y = 0.035;
    lampBase.castShadow = true;
    lampGroup.add(lampBase);

    const armLower = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.75, 10), legMat);
    armLower.position.set(-0.08, 0.38, 0);
    armLower.rotation.z = 0.28;
    lampGroup.add(armLower);

    const armUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.68, 10), legMat);
    armUpper.position.set(0.12, 0.92, 0.06);
    armUpper.rotation.z = -0.68;
    lampGroup.add(armUpper);

    const lampShade = new THREE.Mesh(
      new THREE.ConeGeometry(0.24, 0.34, 20, 1, false),
      lampBaseMat
    );
    lampShade.position.set(0.38, 1.04, 0.14);
    lampShade.rotation.z = -0.55;
    lampShade.castShadow = true;
    lampGroup.add(lampShade);

    const bulbMat = new THREE.MeshBasicMaterial({ color: 0xffe49e });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), bulbMat);
    bulb.position.set(0.42, 0.94, 0.14);
    lampGroup.add(bulb);

    registerInteractive(lampBase, "lamp", lampBaseMat);
    registerInteractive(lampShade, "lamp", lampBaseMat);
    room.add(lampGroup);

    // 5. INTERACTIVE OBJECT C: Wall Portrait Frame (/about-portrait.jpg) -> ABOUT ME
    const portraitGroup = new THREE.Group();
    portraitGroup.position.set(-2.95, 2.32, -0.35);
    portraitGroup.rotation.y = Math.PI / 2;

    const frameOuterMat = new THREE.MeshStandardMaterial({
      color: 0x27272a,
      roughness: 0.45,
      emissive: new THREE.Color(0x000000)
    });
    const frameOuter = new THREE.Mesh(new THREE.BoxGeometry(1.36, 1.62, 0.08), frameOuterMat);
    frameOuter.castShadow = true;
    portraitGroup.add(frameOuter);

    const matBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(1.18, 1.44),
      new THREE.MeshStandardMaterial({ color: 0xfaf7f2, roughness: 0.9 })
    );
    matBoard.position.z = 0.043;
    portraitGroup.add(matBoard);

    const texLoader = new THREE.TextureLoader();
    const portraitTex = texLoader.load("/about-portrait.jpg");
    portraitTex.colorSpace = THREE.SRGBColorSpace;
    const photoPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(0.98, 1.24),
      new THREE.MeshBasicMaterial({ map: portraitTex })
    );
    photoPlane.position.z = 0.048;
    portraitGroup.add(photoPlane);

    registerInteractive(frameOuter, "about", frameOuterMat);
    registerInteractive(photoPlane, "about", frameOuterMat);
    room.add(portraitGroup);

    // Floating Wall Bookshelf above Desk
    const shelfBoard = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.08, 0.46), deskTopMat);
    shelfBoard.position.set(-1.15, 2.85, -2.26);
    shelfBoard.castShadow = true;
    room.add(shelfBoard);

    // Small colorful design books on shelf
    [
      { x: -1.9, h: 0.48, w: 0.12, c: 0xff5a26 },
      { x: -1.75, h: 0.42, w: 0.11, c: 0x38bdf8 },
      { x: -1.61, h: 0.52, w: 0.13, c: 0x2ceaa3 },
      { x: -1.46, h: 0.4, w: 0.1, c: 0xfbbf24 }
    ].forEach((b) => {
      const book = new THREE.Mesh(
        new THREE.BoxGeometry(b.w, b.h, 0.3),
        new THREE.MeshStandardMaterial({ color: b.c, roughness: 0.6 })
      );
      book.position.set(b.x, 2.89 + b.h / 2, -2.24);
      book.castShadow = true;
      room.add(book);
    });

    // 6. INTERACTIVE OBJECT D: Sketchpad & Sticky Notes Stack -> SKILLS
    const skillsGroup = new THREE.Group();
    skillsGroup.position.set(1.25, 1.13, -1.02);

    const padMat = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      roughness: 0.8,
      emissive: new THREE.Color(0x000000)
    });
    const sketchBook = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.06, 0.92), padMat);
    sketchBook.rotation.y = -0.18;
    sketchBook.castShadow = true;
    skillsGroup.add(sketchBook);

    // Vibrant sticky notes fanned out
    const stickyColors = [0x34d399, 0x38bdf8, 0xfb7185];
    stickyColors.forEach((col, i) => {
      const note = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.015, 0.24),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.7 })
      );
      note.position.set(-0.18 + i * 0.2, 0.04, 0.15 - i * 0.18);
      note.rotation.y = (i - 1) * 0.24;
      skillsGroup.add(note);
    });

    // Stylus Pen
    const stylus = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.56, 8),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.5 })
    );
    stylus.rotation.z = Math.PI / 2;
    stylus.rotation.y = 0.45;
    stylus.position.set(0.15, 0.055, 0.22);
    skillsGroup.add(stylus);

    registerInteractive(sketchBook, "skills", padMat);
    room.add(skillsGroup);

    // 7. INTERACTIVE OBJECT E: Retro Contact Phone & Postcard -> CONTACT
    const contactGroup = new THREE.Group();
    contactGroup.position.set(1.62, 1.13, -0.32);

    const phoneMat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      roughness: 0.35,
      emissive: new THREE.Color(0x000000)
    });
    const phoneStand = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.28), phoneMat);
    phoneStand.position.y = 0.06;
    phoneStand.rotation.y = -0.38;
    phoneStand.castShadow = true;
    contactGroup.add(phoneStand);

    const phoneScreen = new THREE.Mesh(
      new THREE.BoxGeometry(0.26, 0.42, 0.04),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2 })
    );
    phoneScreen.position.set(0, 0.24, -0.02);
    phoneScreen.rotation.y = -0.38;
    phoneScreen.rotation.x = -0.32;
    phoneScreen.castShadow = true;
    contactGroup.add(phoneScreen);

    const screenGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(0.21, 0.34),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    screenGlow.position.set(0.008, 0.245, 0.003);
    screenGlow.rotation.y = -0.38;
    screenGlow.rotation.x = -0.32;
    contactGroup.add(screenGlow);

    registerInteractive(phoneStand, "contact", phoneMat);
    registerInteractive(phoneScreen, "contact", phoneMat);
    room.add(contactGroup);

    // 8. INTERACTIVE OBJECT F: Steaming Coffee Mug -> COZY COFFEE ANIMATION
    const mugGroup = new THREE.Group();
    mugGroup.position.set(0.72, 1.13, -0.45);
    const mugMat = new THREE.MeshStandardMaterial({
      color: 0xfefefe,
      roughness: 0.3,
      emissive: new THREE.Color(0x000000)
    });
    const mugBody = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.095, 0.22, 18), mugMat);
    mugBody.position.y = 0.11;
    mugBody.castShadow = true;
    mugGroup.add(mugBody);

    const coffeeSurface = new THREE.Mesh(
      new THREE.CircleGeometry(0.092, 16),
      new THREE.MeshBasicMaterial({ color: 0x451a03 })
    );
    coffeeSurface.rotation.x = -Math.PI / 2;
    coffeeSurface.position.y = 0.205;
    mugGroup.add(coffeeSurface);

    // Animated Steam Puffs
    const steamPuffs = [];
    for (let i = 0; i < 4; i += 1) {
      const puff = new THREE.Mesh(
        new THREE.SphereGeometry(0.032, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.4 })
      );
      puff.position.set((i % 2 === 0 ? 1 : -1) * 0.02, 0.26 + i * 0.1, 0);
      puff.userData = { offset: i * 0.45 };
      mugGroup.add(puff);
      steamPuffs.push(puff);
    }

    registerInteractive(mugBody, "coffee", mugMat);
    room.add(mugGroup);

    // 9. Potted Desk Plant & Swivel Ergonomic Chair
    const plantGroup = new THREE.Group();
    plantGroup.position.set(-2.35, 0, -1.78);
    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.24, 0.52, 16),
      new THREE.MeshStandardMaterial({ color: 0xc2410c, roughness: 0.7 })
    );
    pot.position.y = 0.26;
    pot.castShadow = true;
    plantGroup.add(pot);

    const leafMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.55 });
    for (let i = 0; i < 7; i += 1) {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), leafMat);
      leaf.scale.set(0.65, 1.4, 0.35);
      const ang = (i / 7) * Math.PI * 2;
      leaf.position.set(Math.cos(ang) * 0.22, 0.68 + (i % 3) * 0.16, Math.sin(ang) * 0.22);
      leaf.rotation.z = Math.cos(ang) * 0.45;
      leaf.rotation.x = Math.sin(ang) * 0.45;
      leaf.castShadow = true;
      plantGroup.add(leaf);
    }
    room.add(plantGroup);

    // Swivel Chair in front of Desk
    const chairGroup = new THREE.Group();
    chairGroup.position.set(-0.22, 0, 0.35);
    chairGroup.rotation.y = 0.28;
    const chairSeatMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 });
    const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.12, 0.88), chairSeatMat);
    chairSeat.position.y = 0.68;
    chairSeat.castShadow = true;
    chairGroup.add(chairSeat);

    const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.86, 0.12), chairSeatMat);
    chairBack.position.set(0, 1.15, 0.4);
    chairBack.rotation.x = 0.1;
    chairBack.castShadow = true;
    chairGroup.add(chairBack);

    const chairStem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.65, 10), legMat);
    chairStem.position.y = 0.35;
    chairGroup.add(chairStem);

    const chairBaseStar = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.06, 5), legMat);
    chairBaseStar.position.y = 0.05;
    chairGroup.add(chairBaseStar);
    room.add(chairGroup);

    // Ambient Floating Dust Motes
    const DUST_COUNT = 85;
    const dustPos = new Float32Array(DUST_COUNT * 3);
    for (let i = 0; i < DUST_COUNT; i += 1) {
      dustPos[i * 3] = (Math.random() - 0.5) * 7;
      dustPos[i * 3 + 1] = 0.4 + Math.random() * 4;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xfef3c7,
      size: 0.045,
      transparent: true,
      opacity: 0.55
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    room.add(dustPoints);

    // Hotspot World Anchor Points for Projected 2D Labels
    const HOTSPOTS = [
      { id: "work", label: "Work Monitor", pos: new THREE.Vector3(-0.28, 2.35, -1.2) },
      { id: "about", label: "About Frame", pos: new THREE.Vector3(-2.85, 3.25, -0.35) },
      { id: "skills", label: "Skills & Notes", pos: new THREE.Vector3(1.28, 1.55, -1.0) },
      { id: "contact", label: "Contact Phone", pos: new THREE.Vector3(1.65, 1.72, -0.32) },
      { id: "lamp", label: "Lamp Light", pos: new THREE.Vector3(-1.3, 2.38, -1.05) }
    ];

    // Raycaster Hover & Click Detection
    const raycaster = new THREE.Raycaster();
    const mouseNdc = new THREE.Vector2();
    let hoveredZone = null;
    let pointerDownPos = { x: 0, y: 0 };

    const setHighlight = (zoneId) => {
      Object.entries(glowMaterials).forEach(([id, mats]) => {
        const isHit = id === zoneId;
        mats.forEach((m) => {
          m.emissive.setHex(isHit ? 0xff7b42 : 0x000000);
          m.emissiveIntensity = isHit ? 0.35 : 0;
        });
      });
      renderer.domElement.style.cursor = zoneId ? "pointer" : "grab";
    };

    const onPointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouseNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouseNdc, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      const hitZone = hits.length > 0 ? hits[0].object.userData.zoneId : null;
      if (hitZone !== hoveredZone) {
        hoveredZone = hitZone;
        setHighlight(hitZone);
      }
    };

    const onPointerDown = (e) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e) => {
      // Ignore if user was dragging to orbit
      if (Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y) > 7) return;
      const rect = renderer.domElement.getBoundingClientRect();
      mouseNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouseNdc, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length === 0) return;

      const zone = hits[0].object.userData.zoneId;
      if (zone === "lamp") {
        callbacksRef.current.onToggleLamp?.();
      } else if (zone === "coffee") {
        callbacksRef.current.onBrewCoffee?.();
      } else {
        callbacksRef.current.onSelectZone?.(zone);
      }
    };

    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      if (!container) return;
      const nw = container.clientWidth || window.innerWidth;
      const nh = container.clientHeight || window.innerHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    const tmpVec = new THREE.Vector3();
    let animId = 0;
    let frameCount = 0;

    const animate = () => {
      const t = clock.getElapsedTime();
      const { isDark: darkNow, activeZone: zoneNow, autoOrbit: orbitNow } = stateRef.current;

      // Smooth Lighting Transition between Daylight & Warm Lamp Night
      ambientLight.intensity += ((darkNow ? 0.36 : 0.94) - ambientLight.intensity) * 0.08;
      sunDirLight.intensity += ((darkNow ? 0.25 : 1.38) - sunDirLight.intensity) * 0.08;
      lampSpot.intensity += ((darkNow ? 12.5 : 1.2) - lampSpot.intensity) * 0.08;
      winSkyMat.color.lerp(new THREE.Color(darkNow ? 0x0f172a : 0xbae6fd), 0.08);
      bulbMat.color.lerp(new THREE.Color(darkNow ? 0xffd27d : 0xfef3c7), 0.08);

      // Gentle Room Auto-Orbit in Overview Mode
      if (orbitNow && !zoneNow) {
        room.rotation.y = Math.sin(t * 0.22) * 0.12;
      } else {
        room.rotation.y += (0 - room.rotation.y) * 0.06;
      }

      // Animate Steaming Coffee & Dust Motes
      steamPuffs.forEach((p) => {
        const cycle = (t * 0.45 + p.userData.offset) % 1;
        p.position.y = 0.24 + cycle * 0.45;
        p.material.opacity = (1 - cycle) * 0.42;
        p.scale.setScalar(0.8 + cycle * 0.8);
      });
      dustPoints.rotation.y = t * 0.03;

      // Update Monitor Canvas periodically
      if (frameCount % 3 === 0) {
        drawMonitor(t, darkNow);
      }

      controls.update();
      renderer.render(scene, camera);

      // Project 3D Hotspots -> 2D Viewport Coordinates (throttled every 2 frames)
      if (frameCount % 2 === 0 && callbacksRef.current.onHotspotsUpdate) {
        const cw = container.clientWidth || window.innerWidth;
        const ch = container.clientHeight || window.innerHeight;
        const projected = HOTSPOTS.map((hs) => {
          tmpVec.copy(hs.pos);
          // Account for room rotation.y
          tmpVec.applyAxisAngle(new THREE.Vector3(0, 1, 0), room.rotation.y);
          tmpVec.project(camera);
          return {
            id: hs.id,
            label: hs.label,
            x: (tmpVec.x * 0.5 + 0.5) * cw,
            y: (-tmpVec.y * 0.5 + 0.5) * ch,
            visible: tmpVec.z < 1
          };
        });
        callbacksRef.current.onHotspotsUpdate(projected);
      }

      frameCount += 1;
      animId = window.requestAnimationFrame(animate);
    };

    animId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      controls.dispose();
      monitorTex.dispose();
      portraitTex.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="h-full w-full" />;
}
