import * as THREE from "three";

/**
 * Generates crisp warm isometric diamond tile floor texture via HTML canvas.
 */
export function createDiamondFloorTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#f4dfc0";
  ctx.fillRect(0, 0, size, size);

  const half = size / 2;
  ctx.fillStyle = "#ebd1a7";
  ctx.beginPath();
  ctx.moveTo(half, 0);
  ctx.lineTo(size, half);
  ctx.lineTo(half, size);
  ctx.lineTo(0, half);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#dfbc89";
  ctx.lineWidth = 3;
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(18, 18);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMonitorTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 80;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#1e1b2e";
  ctx.fillRect(0, 0, 128, 80);
  ctx.fillStyle = "#c084fc";
  ctx.fillRect(10, 12, 42, 24);
  ctx.fillStyle = "#60a5fa";
  ctx.fillRect(58, 12, 60, 24);
  ctx.fillStyle = "#f472b6";
  ctx.fillRect(10, 42, 74, 26);
  ctx.fillStyle = "#34d399";
  ctx.fillRect(90, 42, 28, 26);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeMat(color, roughness = 0.72, metalness = 0.04, extra = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    ...extra
  });
}

function addMesh(parent, geo, mat, [x = 0, y = 0, z = 0] = [], cast = true, receive = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = cast;
  m.receiveShadow = receive;
  parent.add(m);
  return m;
}

function addPlatformSlab(group, w, d, topColor, rimColor) {
  addMesh(group, new THREE.BoxGeometry(w, 0.24, d), makeMat(rimColor, 0.85), [0, 0.12, 0], true, true);
  addMesh(
    group,
    new THREE.BoxGeometry(w - 0.12, 0.14, d - 0.12),
    makeMat(topColor, 0.78),
    [0, 0.28, 0],
    true,
    true
  );
}

function addPicketSegment(group, start, end, yBase = 0.35, color = 0xfffaf0) {
  const mat = makeMat(color, 0.6);
  const dx = end[0] - start[0];
  const dz = end[1] - start[1];
  const len = Math.hypot(dx, dz);
  const angle = Math.atan2(dx, dz);
  const seg = new THREE.Group();
  seg.position.set(start[0], yBase, start[1]);
  seg.rotation.y = angle;

  const count = Math.max(2, Math.floor(len / 0.38) + 1);
  for (let i = 0; i < count; i++) {
    const z = (i / (count - 1)) * len;
    addMesh(seg, new THREE.BoxGeometry(0.08, 0.42, 0.1), mat, [0, 0.21, z]);
  }
  addMesh(seg, new THREE.BoxGeometry(0.05, 0.07, len + 0.06), mat, [0, 0.28, len / 2]);
  addMesh(seg, new THREE.BoxGeometry(0.05, 0.07, len + 0.06), mat, [0, 0.11, len / 2]);
  group.add(seg);
}

function buildCuteEyes(parent, radius, yOffset, zOffset, eyeColor = 0x422d1b) {
  const eyeMat = makeMat(eyeColor, 0.25);
  const blushMat = makeMat(0xff969c, 0.8);
  const eyeGeo = new THREE.SphereGeometry(0.048, 10, 10);
  const blushGeo = new THREE.SphereGeometry(0.055, 8, 8);
  [-radius * 0.36, radius * 0.36].forEach((x) => {
    addMesh(parent, eyeGeo, eyeMat, [x, yOffset, zOffset]);
  });
  [-radius * 0.56, radius * 0.56].forEach((x) => {
    const blush = addMesh(parent, blushGeo, blushMat, [x, yOffset - 0.06, zOffset - 0.03]);
    blush.scale.set(1.2, 0.65, 0.4);
  });
}

function buildEducationsIsland(animated) {
  const g = new THREE.Group();
  g.position.set(-3.9, 0, 0.7);
  g.userData = {
    zoneId: "educations",
    anchorLocal: new THREE.Vector3(0, 3.05, 0),
    camPos: new THREE.Vector3(2.8, 7.6, 8.2),
    camTarget: new THREE.Vector3(-3.8, 0.7, 0.7)
  };

  addPlatformSlab(g, 5.1, 4.7, 0xb2e874, 0x7ebe44);

  // Perimeter white picket fences leaving front-right entrance open
  addPicketSegment(g, [-2.35, -2.15], [-2.35, 2.15]);
  addPicketSegment(g, [-2.35, -2.15], [2.35, -2.15]);
  addPicketSegment(g, [2.35, -2.15], [2.35, 0.5]);
  addPicketSegment(g, [-2.35, 2.15], [0.4, 2.15]);

  // Pebble garden footpath
  const stoneMat = makeMat(0xebd4a6, 0.85);
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const px = -1.2 + t * 2.7;
    const pz = -1.2 + Math.sin(t * Math.PI) * 0.6 + t * 2.4;
    const pebble = addMesh(
      g,
      new THREE.CylinderGeometry(0.24, 0.26, 0.05, 10),
      stoneMat,
      [px, 0.36, pz],
      false,
      true
    );
    pebble.scale.set(1.15, 1, 0.85);
  }

  // Grand Oak Tree (top-left corner)
  const trunkMat = makeMat(0x9a653f, 0.9);
  addMesh(g, new THREE.CylinderGeometry(0.2, 0.32, 1.55, 10), trunkMat, [-0.95, 1.1, -1.0]);
  const greenShades = [0x82d448, 0x99e558, 0xb2f070];
  [
    [-0.95, 2.25, -1.0, 0.85, 0],
    [-1.48, 1.95, -0.78, 0.62, 1],
    [-0.44, 1.98, -1.18, 0.66, 2],
    [-0.88, 1.96, -0.45, 0.58, 1]
  ].forEach(([tx, ty, tz, r, ci]) => {
    addMesh(g, new THREE.SphereGeometry(r, 16, 14), makeMat(greenShades[ci], 0.82), [tx, ty, tz]);
  });

  // Peach Blossom Tree (right corner)
  addMesh(g, new THREE.CylinderGeometry(0.14, 0.22, 1.15, 10), trunkMat, [1.52, 0.92, -0.95]);
  const peachShades = [0xffa159, 0xffb770, 0xffce8f];
  [
    [1.52, 1.72, -0.95, 0.62, 0],
    [1.15, 1.52, -0.82, 0.48, 1],
    [1.82, 1.54, -1.1, 0.48, 2]
  ].forEach(([tx, ty, tz, r, ci]) => {
    addMesh(g, new THREE.SphereGeometry(r, 14, 12), makeMat(peachShades[ci], 0.8), [tx, ty, tz]);
  });

  // Wooden Birdhouse & Study Bench with Books
  addMesh(g, new THREE.CylinderGeometry(0.06, 0.07, 0.95, 8), trunkMat, [-1.55, 0.82, 0.45]);
  addMesh(g, new THREE.BoxGeometry(0.42, 0.38, 0.36), makeMat(0xe7af6d, 0.75), [-1.55, 1.38, 0.45]);
  const roof = addMesh(
    g,
    new THREE.ConeGeometry(0.36, 0.26, 4),
    makeMat(0xec6a52, 0.72),
    [-1.55, 1.7, 0.45]
  );
  roof.rotation.y = Math.PI / 4;

  // Cozy Park Bench + Stacked Books
  addMesh(g, new THREE.BoxGeometry(0.95, 0.08, 0.38), makeMat(0xc78950, 0.8), [0.85, 0.6, -0.2]);
  addMesh(g, new THREE.BoxGeometry(0.12, 0.26, 0.34), trunkMat, [0.48, 0.47, -0.2]);
  addMesh(g, new THREE.BoxGeometry(0.12, 0.26, 0.34), trunkMat, [1.22, 0.47, -0.2]);
  addMesh(g, new THREE.BoxGeometry(0.24, 0.07, 0.18), makeMat(0xf472b6, 0.65), [0.75, 0.68, -0.2]);
  addMesh(g, new THREE.BoxGeometry(0.22, 0.07, 0.17), makeMat(0x60a5fa, 0.65), [0.77, 0.75, -0.2]);

  // Cute Cream Egg Mascot on Meadow
  const mascot = new THREE.Group();
  mascot.position.set(-0.35, 0.35, 0.95);
  mascot.userData = { mascotName: "Creamy Chick" };
  const body = addMesh(mascot, new THREE.SphereGeometry(0.34, 16, 16), makeMat(0xfff4d4, 0.65), [0, 0.32, 0]);
  body.scale.set(1, 1.15, 0.96);
  addMesh(mascot, new THREE.SphereGeometry(0.29, 12, 10), makeMat(0xffb48a, 0.75), [0, 0.22, 0.05]);
  buildCuteEyes(mascot, 0.32, 0.42, 0.3);
  g.add(mascot);
  animated.mascots.push({ group: mascot, baseY: 0.35, speed: 2.3, amp: 0.09, spinOnClick: true });

  return g;
}

function buildHobbiesIsland(animated) {
  const g = new THREE.Group();
  g.position.set(0.3, 0, -4.3);
  g.userData = {
    zoneId: "hobbies",
    anchorLocal: new THREE.Vector3(0, 2.85, 0),
    camPos: new THREE.Vector3(5.8, 7.2, 2.8),
    camTarget: new THREE.Vector3(0.3, 0.7, -4.3)
  };

  addPlatformSlab(g, 4.4, 4.2, 0xe8bd82, 0xc39154);

  // Back L-Shaped Cozy Butter-Cream Walls
  const wallMat = makeMat(0xfff0c8, 0.85);
  addMesh(g, new THREE.BoxGeometry(4.28, 1.75, 0.16), wallMat, [0, 1.22, -1.96]);
  addMesh(g, new THREE.BoxGeometry(0.16, 1.75, 4.08), wallMat, [-2.06, 1.22, 0]);

  // Pastel Coral Slide Corner
  const slideGroup = new THREE.Group();
  slideGroup.position.set(-1.1, 0.35, -0.7);
  addMesh(slideGroup, new THREE.BoxGeometry(0.75, 0.85, 0.65), makeMat(0xffdf72, 0.72), [0, 0.42, -0.5]);
  const chute = addMesh(slideGroup, new THREE.BoxGeometry(0.68, 0.12, 1.45), makeMat(0xff836e, 0.55), [0, 0.45, 0.35]);
  chute.rotation.x = 0.52;
  g.add(slideGroup);

  // Plush Lavender Oval Rug + Open Sketchbook & Coffee Mug
  addMesh(g, new THREE.CylinderGeometry(1.05, 1.05, 0.05, 24), makeMat(0xcaa8f5, 0.9), [0.35, 0.38, 0.15]);
  addMesh(g, new THREE.BoxGeometry(0.55, 0.05, 0.4), makeMat(0xffffff, 0.65), [0.65, 0.42, 0.45]);
  addMesh(g, new THREE.BoxGeometry(0.24, 0.06, 0.36), makeMat(0xfde68a, 0.7), [0.51, 0.44, 0.45]);
  addMesh(g, new THREE.CylinderGeometry(0.11, 0.1, 0.22, 12), makeMat(0xfffaf0, 0.5), [1.35, 0.46, 0.05]);

  // Cute Pastel Cushion Stack
  addMesh(g, new THREE.BoxGeometry(0.45, 0.16, 0.45), makeMat(0xa5f3fc, 0.85), [1.45, 0.43, -1.2]);
  addMesh(g, new THREE.BoxGeometry(0.42, 0.14, 0.42), makeMat(0xf9a8d4, 0.85), [1.48, 0.57, -1.22]);

  // Cute Round Golden Duckling Mascot
  const duck = new THREE.Group();
  duck.position.set(0.15, 0.39, 0.2);
  duck.userData = { mascotName: "Sunny Duck" };
  addMesh(duck, new THREE.SphereGeometry(0.32, 16, 16), makeMat(0xffd75e, 0.62), [0, 0.3, 0]);
  const bill = addMesh(duck, new THREE.SphereGeometry(0.1, 10, 10), makeMat(0xf97316, 0.55), [0, 0.28, 0.3]);
  bill.scale.set(1.4, 0.7, 1.1);
  buildCuteEyes(duck, 0.3, 0.38, 0.28);
  g.add(duck);
  animated.mascots.push({ group: duck, baseY: 0.39, speed: 2.0, amp: 0.08, spinOnClick: true });

  return g;
}

function buildWorkIsland(animated) {
  const g = new THREE.Group();
  g.position.set(4.1, 0, -0.5);
  g.userData = {
    zoneId: "work",
    anchorLocal: new THREE.Vector3(0, 3.05, 0),
    camPos: new THREE.Vector3(10.0, 7.6, 6.4),
    camTarget: new THREE.Vector3(4.1, 0.8, -0.5)
  };

  addPlatformSlab(g, 4.8, 4.6, 0xc3a3f7, 0x8e6bd6);

  // Deep Twilight Lavender Studio Walls
  const wallMat = makeMat(0x9e7ce0, 0.82);
  addMesh(g, new THREE.BoxGeometry(4.68, 1.9, 0.16), wallMat, [0, 1.3, -2.16]);
  addMesh(g, new THREE.BoxGeometry(0.16, 1.9, 4.48), wallMat, [-2.26, 1.3, 0]);
  addPicketSegment(g, [-2.18, 2.1], [2.18, 2.1], 0.35, 0xfaf7ff);
  addPicketSegment(g, [2.18, -2.1], [2.18, 2.1], 0.35, 0xfaf7ff);

  // Starry Night Studio Window
  addMesh(g, new THREE.BoxGeometry(0.06, 1.15, 1.35), makeMat(0x2e2559, 0.4), [-2.15, 1.38, -0.95]);
  [
    [-2.11, 1.65, -1.2],
    [-2.11, 1.25, -0.68],
    [-2.11, 1.55, -0.55]
  ].forEach(([sx, sy, sz]) => {
    addMesh(
      g,
      new THREE.OctahedronGeometry(0.055, 0),
      makeMat(0xfde047, 0.2, 0.1, { emissive: 0xfacc15, emissiveIntensity: 0.7 }),
      [sx, sy, sz]
    );
  });

  // Designer Desk + Dual Glowing Monitors + Desk Lamp
  const deskMat = makeMat(0xd69a5c, 0.72);
  addMesh(g, new THREE.BoxGeometry(1.75, 0.1, 0.75), deskMat, [0.35, 0.96, -1.45]);
  addMesh(g, new THREE.BoxGeometry(0.12, 0.62, 0.68), deskMat, [-0.42, 0.65, -1.45]);
  addMesh(g, new THREE.BoxGeometry(0.12, 0.62, 0.68), deskMat, [1.12, 0.65, -1.45]);

  const scrMat = new THREE.MeshStandardMaterial({
    map: createMonitorTexture(),
    emissive: 0xffffff,
    emissiveMap: createMonitorTexture(),
    emissiveIntensity: 0.45,
    roughness: 0.3
  });
  const m1 = addMesh(g, new THREE.BoxGeometry(0.68, 0.44, 0.05), makeMat(0x27272a, 0.4), [-0.05, 1.3, -1.56]);
  m1.rotation.y = 0.14;
  addMesh(m1, new THREE.PlaneGeometry(0.62, 0.38), scrMat, [0, 0, 0.028], false, false);

  const m2 = addMesh(g, new THREE.BoxGeometry(0.68, 0.44, 0.05), makeMat(0x27272a, 0.4), [0.68, 1.3, -1.54]);
  m2.rotation.y = -0.14;
  addMesh(m2, new THREE.PlaneGeometry(0.62, 0.38), scrMat, [0, 0, 0.028], false, false);

  // Cute Glowing Studio Lamp
  addMesh(g, new THREE.CylinderGeometry(0.14, 0.18, 0.18, 10), makeMat(0xfef08a, 0.3, 0, { emissive: 0xfde047, emissiveIntensity: 0.55 }), [1.02, 1.24, -1.35]);

  // Stocked Bookshelf (right wall)
  addMesh(g, new THREE.BoxGeometry(0.45, 1.35, 1.35), makeMat(0xd99f62, 0.78), [1.75, 1.02, -1.1]);
  [0xf472b6, 0x60a5fa, 0xfbbf24, 0x34d399, 0xa78bfa].forEach((bc, bi) => {
    addMesh(g, new THREE.BoxGeometry(0.28, 0.24, 0.12), makeMat(bc, 0.65), [1.65, 1.32, -1.45 + bi * 0.18]);
  });

  // Painter Easel (left corner)
  addMesh(g, new THREE.BoxGeometry(0.08, 1.25, 0.08), deskMat, [-1.45, 0.92, -0.3]);
  const canvasBoard = addMesh(g, new THREE.BoxGeometry(0.62, 0.72, 0.06), makeMat(0xfffbeb, 0.6), [-1.36, 1.15, -0.25]);
  canvasBoard.rotation.z = 0.18;

  // Cozy Cream Rug + Hovering Purple Creative Sprite
  addMesh(g, new THREE.CylinderGeometry(0.9, 0.9, 0.05, 22), makeMat(0xf8e7c2, 0.9), [-0.15, 0.38, 0.45]);
  const sprite = new THREE.Group();
  sprite.position.set(0.1, 0.82, 0.4);
  sprite.userData = { mascotName: "Studio Sprite" };
  addMesh(sprite, new THREE.SphereGeometry(0.32, 16, 16), makeMat(0x8b5cf6, 0.52), [0, 0.18, 0]);
  const earL = addMesh(sprite, new THREE.ConeGeometry(0.11, 0.28, 8), makeMat(0x7c3aed, 0.55), [-0.2, 0.46, 0]);
  earL.rotation.z = 0.35;
  const earR = addMesh(sprite, new THREE.ConeGeometry(0.11, 0.28, 8), makeMat(0x7c3aed, 0.55), [0.2, 0.46, 0]);
  earR.rotation.z = -0.35;
  buildCuteEyes(sprite, 0.3, 0.22, 0.29, 0xffffff);
  g.add(sprite);
  animated.mascots.push({ group: sprite, baseY: 0.82, speed: 2.7, amp: 0.14, spinOnClick: true });

  return g;
}

function buildSkillsIsland(animated) {
  const g = new THREE.Group();
  g.position.set(0.7, 0, 4.5);
  g.userData = {
    zoneId: "skills",
    anchorLocal: new THREE.Vector3(0, 2.75, 0),
    camPos: new THREE.Vector3(6.8, 7.3, 11.4),
    camTarget: new THREE.Vector3(0.7, 0.6, 4.5)
  };

  addPlatformSlab(g, 5.1, 4.4, 0xfbe3b0, 0xd4a96c);

  // Sparkling Sky-Blue Lagoon Pool Surface
  const waterMat = new THREE.MeshPhysicalMaterial({
    color: 0x6ecaf5,
    roughness: 0.16,
    metalness: 0.05,
    clearcoat: 0.85,
    transparent: true,
    opacity: 0.92
  });
  const pool = addMesh(g, new THREE.CylinderGeometry(1.55, 1.55, 0.08, 28), waterMat, [0.45, 0.36, 0.35], false, true);
  pool.scale.set(1.18, 1, 0.9);

  // Animated Water Ripple Ring
  const rippleGeo = new THREE.RingGeometry(0.45, 0.52, 28);
  const rippleMat = new THREE.MeshBasicMaterial({
    color: 0xe0f5ff,
    transparent: true,
    opacity: 0.75,
    side: THREE.DoubleSide
  });
  const ripple = new THREE.Mesh(rippleGeo, rippleMat);
  ripple.rotation.x = -Math.PI / 2;
  ripple.position.set(0.45, 0.42, 0.35);
  g.add(ripple);
  animated.ripples.push(ripple);

  // Palm Tree on Beach Left Bank
  const trunkMat = makeMat(0xa57046, 0.88);
  const palmTrunk = new THREE.Group();
  palmTrunk.position.set(-1.75, 0.35, -0.5);
  for (let i = 0; i < 4; i++) {
    const seg = addMesh(palmTrunk, new THREE.CylinderGeometry(0.11 - i * 0.012, 0.13 - i * 0.012, 0.44, 8), trunkMat, [i * 0.06, 0.22 + i * 0.4, 0]);
    seg.rotation.z = -0.15;
  }
  const frondGroup = new THREE.Group();
  frondGroup.position.set(0.24, 1.85, 0);
  for (let i = 0; i < 5; i++) {
    const frond = addMesh(frondGroup, new THREE.BoxGeometry(0.95, 0.06, 0.28), makeMat(0x7dd148, 0.75), [0.42, 0, 0]);
    frond.rotation.y = (i * Math.PI * 2) / 5;
    frond.rotation.z = -0.28;
  }
  palmTrunk.add(frondGroup);
  g.add(palmTrunk);
  animated.foliage.push(frondGroup);

  // Pastel Bunny-Floral Entrance Arch
  const pillarMat = makeMat(0xc4b5fd, 0.65);
  addMesh(g, new THREE.CylinderGeometry(0.14, 0.16, 1.25, 10), pillarMat, [-0.72, 0.96, -1.25]);
  addMesh(g, new THREE.CylinderGeometry(0.14, 0.16, 1.25, 10), pillarMat, [0.48, 0.96, -1.25]);
  const arch = addMesh(g, new THREE.TorusGeometry(0.6, 0.12, 10, 20, Math.PI), makeMat(0xf9a8d4, 0.65), [-0.12, 1.56, -1.25]);
  arch.rotation.y = 0;

  // Colorful Stacked Toy Blocks (Right Beach Corner)
  [
    [1.82, 0.5, -1.15, 0xf87171],
    [2.12, 0.5, -1.15, 0x60a5fa],
    [1.96, 0.8, -1.15, 0xfbbf24]
  ].forEach(([bx, by, bz, bc]) => {
    addMesh(g, new THREE.BoxGeometry(0.28, 0.28, 0.28), makeMat(bc, 0.6), [bx, by, bz]);
  });

  // Cute Floating Aqua Turtle Mascot
  const turtle = new THREE.Group();
  turtle.position.set(0.45, 0.44, 0.35);
  turtle.userData = { mascotName: "Aqua Turtle" };
  const shell = addMesh(turtle, new THREE.SphereGeometry(0.28, 14, 14), makeMat(0xc6874e, 0.72), [-0.08, 0.16, -0.05]);
  shell.scale.set(1.15, 0.82, 1.15);
  addMesh(turtle, new THREE.SphereGeometry(0.23, 14, 14), makeMat(0x7fd8fa, 0.55), [0.16, 0.22, 0.16]);
  buildCuteEyes(turtle, 0.22, 0.25, 0.35);
  g.add(turtle);
  animated.mascots.push({ group: turtle, baseY: 0.44, speed: 1.8, amp: 0.06, spinOnClick: true });

  return g;
}

/**
 * Builds the entire interactive 3D Isometric Portfolio Village inside a Three.js Scene.
 */
export function buildIsometricVillage(scene) {
  const animated = { mascots: [], ripples: [], foliage: [] };

  // Large isometric diamond-tiled courtyard ground
  const floorTex = createDiamondFloorTexture();
  const groundMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    roughness: 0.88,
    metalness: 0.02
  });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(54, 54), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // Connecting sandy stepping stone paths between courtyards
  const pathMat = makeMat(0xf8e7c5, 0.86);
  const pathPoints = [
    [-1.4, -1.6],
    [-0.9, -2.1],
    [-0.4, -2.5],
    [1.8, -2.2],
    [2.3, -1.8],
    [2.2, 1.8],
    [1.8, 2.3],
    [-1.6, 2.7],
    [-1.1, 3.1]
  ];
  pathPoints.forEach(([px, pz]) => {
    const p = addMesh(scene, new THREE.BoxGeometry(0.54, 0.07, 0.34), pathMat, [px, 0.04, pz], false, true);
    p.rotation.y = Math.PI / 4;
  });

  const zoneGroups = [
    buildEducationsIsland(animated),
    buildHobbiesIsland(animated),
    buildWorkIsland(animated),
    buildSkillsIsland(animated)
  ];
  zoneGroups.forEach((zg) => scene.add(zg));

  // Selection Halo Rings around each zone (shown gently on hover/select)
  const zoneHalos = {};
  zoneGroups.forEach((zg) => {
    const ringGeo = new THREE.RingGeometry(2.75, 2.95, 4);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.rotation.z = Math.PI / 4;
    ring.position.set(zg.position.x, 0.05, zg.position.z);
    scene.add(ring);
    zoneHalos[zg.userData.zoneId] = ring;
  });

  const disposeAll = () => {
    floorTex.dispose();
    scene.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          if (obj.material.map) obj.material.map.dispose();
          obj.material.dispose();
        }
      }
    });
  };

  return { zoneGroups, zoneHalos, animated, disposeAll };
}
