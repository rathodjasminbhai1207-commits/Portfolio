import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Refined world landmass mask so Fibonacci points trace recognizable
 * Earth continents across all angles as the 3D globe rotates.
 */
function isLand(lat, lon) {
  const inBox = (latMin, latMax, lonMin, lonMax) =>
    lat >= latMin && lat <= latMax && lon >= lonMin && lon <= lonMax;

  // North America + Central America + Alaska + Hudson / East Coast taper
  if (inBox(54, 71, -166, -130)) return true; // Alaska & Yukon
  if (inBox(25, 62, -130, -56) && lat - 0.55 * (lon + 125) < 40 && lat + 0.45 * (lon + 80) > 12)
    return true;
  if (inBox(14, 29, -112, -84) && Math.abs(lon + 98 - (22 - lat) * 0.65) < 8) return true; // Mexico / Central
  if (inBox(60, 81, -55, -20) && Math.abs(lon + 38) < (82 - lat) * 0.9) return true; // Greenland

  // South America
  if (inBox(-54, 12, -81, -35)) {
    const center = lat > -5 ? -60 : -65 + (-5 - lat) * 0.12;
    const width = lat > -15 ? 21 - Math.abs(lat + 5) * 0.35 : Math.max(3, (56 + lat) * 0.34);
    if (Math.abs(lon - center) < width) return true;
  }

  // Europe + UK + Scandinavia
  if (inBox(36, 60, -9, 32) && !(lat < 43 && lon < -5 && lat > 39)) return true;
  if (inBox(50, 59, -8, 2)) return true; // UK & Ireland
  if (inBox(57, 71, 5, 31)) return true; // Scandinavia

  // Africa + Madagascar
  if (inBox(12, 36, -17, 36)) return true; // North Africa
  if (inBox(-35, 14, 8, 50) && Math.abs(lon - 25) < (38 + lat) * 0.45) return true; // Central/South Africa
  if (inBox(-25, -12, 43, 50)) return true; // Madagascar

  // Middle East & Arabian Peninsula
  if (inBox(13, 38, 34, 60)) return true;

  // Asia (Siberia, Central Asia, China, India, SE Asia, Japan, Indonesia)
  if (inBox(42, 73, 38, 170) && !(lat > 68 && lon > 140)) return true; // Northern Eurasia & Siberia
  if (inBox(23, 45, 58, 128)) return true; // Central & East Asia
  if (inBox(8, 28, 68, 89) && Math.abs(lon - 78) < (lat - 5) * 0.62) return true; // India
  if (inBox(10, 24, 92, 109)) return true; // Mainland SE Asia
  if (inBox(31, 45, 130, 145) && Math.abs(lon - (132 + (lat - 31) * 0.9)) < 3.5) return true; // Japan
  if (inBox(-8, 6, 96, 140) && Math.sin(lat * 0.8 + lon * 0.45) > 0.15) return true; // Indonesian Archipelago

  // Australia + New Zealand
  if (inBox(-38, -11, 113, 153) && !(lat < -30 && lon > 125 && lon < 137)) return true;
  if (inBox(-46, -35, 166, 178)) return true;

  return false;
}

function latLonToVec3(latDeg, lonDeg, r) {
  const phi = (90 - latDeg) * (Math.PI / 180);
  const theta = (lonDeg + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
}

function createContactShadowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, "rgba(0,0,0,0.34)");
  grad.addColorStop(0.45, "rgba(0,0,0,0.14)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

const CITY_COORDS = [
  { name: "Ahmedabad", lat: 23.02, lon: 72.57 },
  { name: "Singapore", lat: 1.35, lon: 103.82 },
  { name: "Sydney", lat: -33.86, lon: 151.2 }
];

export default function WorldspanGlobe({ theme = "light", activeCityIdx = 0 }) {
  const mountRef = useRef(null);
  const stateRef = useRef({ theme, activeCityIdx });
  const didDragRef = useRef(false);

  useEffect(() => {
    stateRef.current = { theme, activeCityIdx };
  }, [theme, activeCityIdx]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const getSize = () => Math.max(112, Math.min(container.clientWidth || 134, container.clientHeight || 134));
    const size = getSize();

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.04, 4.35);
    camera.lookAt(0, -0.02, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(size, size);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // 3-Point Studio Lighting for genuine 3D obsidian depth (no harsh flat dot)
    const ambient = new THREE.AmbientLight(0xffffff, 0.26);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xe4e4e7, 0x050507, 0.8);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(-3.2, 3.8, 3.4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa1a1aa, 0.9);
    rimLight.position.set(3.6, -1.5, -2.8);
    scene.add(rimLight);

    // Soft elliptical 3D floor contact shadow directly beneath the globe
    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(1.85, 0.42);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.position.set(0, -1.12, -0.1);
    scene.add(shadowPlane);

    const group = new THREE.Group();
    scene.add(group);

    // Matte-satin 3D obsidian core sphere
    const R = 1.08;
    const sphereGeo = new THREE.SphereGeometry(R, 64, 64);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: 0x0c0c0e,
      roughness: 0.44,
      metalness: 0.22
    });
    group.add(new THREE.Mesh(sphereGeo, sphereMat));

    // Inner grazing Fresnel rim shell for unmistakable 3D spherical curvature
    const fresnelGeo = new THREE.SphereGeometry(R + 0.004, 64, 64);
    const fresnelMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uColor: { value: new THREE.Color(0xffffff) },
        uOpacity: { value: 0.24 }
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewPos = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vec3 N = normalize(vNormal);
          vec3 V = normalize(vViewPos);
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.4);
          gl_FragColor = vec4(uColor, fresnel * uOpacity);
        }
      `
    });
    group.add(new THREE.Mesh(fresnelGeo, fresnelMat));

    // Ultra-faint 3D graticule rings (equator + meridians) for depth cue
    const gridMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.055
    });
    const ringGeo = new THREE.RingGeometry(R + 0.005, R + 0.008, 72);
    const equator = new THREE.Mesh(
      ringGeo,
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.06, side: THREE.DoubleSide })
    );
    equator.rotation.x = Math.PI / 2;
    group.add(equator);

    const meridianGeo = new THREE.EdgesGeometry(new THREE.SphereGeometry(R + 0.005, 16, 12));
    const meridianLines = new THREE.LineSegments(meridianGeo, gridMat);
    group.add(meridianLines);

    // Crisp 3D geometric surface-tangent white continent dots (InstancedMesh)
    const landVectors = [];
    const totalSamples = 3600;
    for (let i = 0; i < totalSamples; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / totalSamples);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const lat = 90 - (phi * 180) / Math.PI;
      const lon = (((theta * 180) / Math.PI) % 360) - 180;
      if (isLand(lat, lon)) {
        landVectors.push(latLonToVec3(lat, lon, R + 0.014));
      }
    }

    const dotGeo = new THREE.CircleGeometry(0.016, 10);
    const dotMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      side: THREE.DoubleSide
    });
    const dotMesh = new THREE.InstancedMesh(dotGeo, dotMat, landVectors.length);
    dotMesh.renderOrder = 2;

    const dummy = new THREE.Object3D();
    const zAxis = new THREE.Vector3(0, 0, 1);
    landVectors.forEach((vec, idx) => {
      dummy.position.copy(vec);
      dummy.quaternion.setFromUnitVectors(zAxis, vec.clone().normalize());
      dummy.updateMatrix();
      dotMesh.setMatrixAt(idx, dummy.matrix);
    });
    dotMesh.instanceMatrix.needsUpdate = true;
    group.add(dotMesh);

    // 3D Location Beacons + Surface-Tangent Pulse Rings
    const beaconGeo = new THREE.SphereGeometry(0.032, 16, 16);
    const pulseRingGeo = new THREE.RingGeometry(0.048, 0.066, 28);
    const beaconEntries = CITY_COORDS.map(({ lat, lon }) => {
      const pos = latLonToVec3(lat, lon, R + 0.022);
      const normal = pos.clone().normalize();

      const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const core = new THREE.Mesh(beaconGeo, coreMat);
      core.position.copy(pos);
      group.add(core);

      const haloMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.55,
        side: THREE.DoubleSide,
        depthWrite: false
      });
      const halo = new THREE.Mesh(pulseRingGeo, haloMat);
      halo.position.copy(normal.clone().multiplyScalar(R + 0.025));
      halo.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
      group.add(halo);

      return { core, halo, haloMat, lat, lon };
    });

    // Calculate base Euler orientation facing a city
    const getCityAngles = (idx) => {
      const target = CITY_COORDS[idx] || CITY_COORDS[0];
      const yaw = -((target.lon + 90) * Math.PI) / 180;
      const pitch = THREE.MathUtils.clamp((target.lat * Math.PI) / 180 * 0.58, -0.55, 0.55);
      return { yaw, pitch };
    };

    const initial = getCityAngles(activeCityIdx);
    let currentYaw = initial.yaw;
    let currentPitch = initial.pitch;
    let dragOffsetYaw = 0;
    let dragOffsetPitch = 0;
    let velYaw = 0;
    let velPitch = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let startX = 0;
    let startY = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      didDragRef.current = false;
      startX = e.clientX;
      startY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
      container.style.cursor = "grabbing";
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 4) {
        didDragRef.current = true;
      }
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velYaw = dx * 0.012;
      velPitch = dy * 0.009;
      dragOffsetYaw += velYaw;
      dragOffsetPitch = THREE.MathUtils.clamp(dragOffsetPitch + velPitch, -0.7, 0.7);
    };

    const onPointerUp = () => {
      if (!isDragging) return;
      isDragging = false;
      container.style.cursor = "grab";
    };

    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const s = getSize();
      renderer.setSize(s, s);
    });
    ro.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const { theme: currTheme, activeCityIdx: cityIdx } = stateRef.current;

      // Adapt obsidian finish + shadow softly for dark vs light card
      sphereMat.color.setHex(currTheme === "dark" ? 0x16161a : 0x0b0b0d);
      shadowMat.opacity = currTheme === "dark" ? 0.55 : 0.7;

      const targetAngles = getCityAngles(cityIdx);
      currentYaw += (targetAngles.yaw - currentYaw) * 0.06;
      currentPitch += (targetAngles.pitch - currentPitch) * 0.06;

      if (!isDragging) {
        dragOffsetYaw += velYaw;
        dragOffsetPitch = THREE.MathUtils.clamp(dragOffsetPitch + velPitch, -0.7, 0.7);
        velYaw *= 0.92;
        velPitch *= 0.92;
      }

      // Smooth continuous ambient 3D spin + interactive drag offset + city alignment
      group.rotation.y = currentYaw + dragOffsetYaw + t * 0.18;
      group.rotation.x = currentPitch + dragOffsetPitch;

      // Pulse active city beacon ring in 3D space
      beaconEntries.forEach((entry, idx) => {
        const isActive = idx === cityIdx % beaconEntries.length;
        const pulse = isActive ? 1 + Math.sin(t * 3.2) * 0.35 : 0.75;
        entry.halo.scale.setScalar(pulse);
        entry.haloMat.opacity = isActive ? 0.65 - Math.sin(t * 3.2) * 0.2 : 0.18;
        entry.core.scale.setScalar(isActive ? 1.15 : 0.72);
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      ro.disconnect();
      sphereGeo.dispose();
      sphereMat.dispose();
      fresnelGeo.dispose();
      fresnelMat.dispose();
      ringGeo.dispose();
      equator.material.dispose();
      meridianGeo.dispose();
      gridMat.dispose();
      dotGeo.dispose();
      dotMat.dispose();
      dotMesh.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      beaconGeo.dispose();
      pulseRingGeo.dispose();
      beaconEntries.forEach((b) => {
        b.core.material.dispose();
        b.haloMat.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      onClickCapture={(e) => {
        if (didDragRef.current) {
          e.stopPropagation();
          didDragRef.current = false;
        }
      }}
      style={{ cursor: "grab" }}
      className="relative flex h-[132px] w-[132px] select-none items-center justify-center sm:h-[138px] sm:w-[138px]"
      aria-label="Interactive 3D Worldspan Globe"
    />
  );
}
