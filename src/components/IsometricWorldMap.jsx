import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import gsap from "gsap";
import {
  Heart,
  MapPin,
  Plus,
  Sparkles,
  X,
  ChevronLeft,
  ChevronRight,
  FolderKanban,
  UserCheck,
  Compass,
  ZoomIn,
  ZoomOut,
  RotateCcw
} from "lucide-react";
import { DESIGNER_INFO, MAP_ZONES, PROJECTS } from "../data/portfolioData";
import { buildIsometricVillage } from "../utils/buildIsometricVillage";

const OVERVIEW_CAM = {
  pos: new THREE.Vector3(12.2, 13.0, 12.6),
  target: new THREE.Vector3(0.2, 0.3, 0.2)
};

/**
 * Interactive Real-Time 3D Isometric Village Portfolio Map (Three.js + OrbitControls + Raycasting)
 * Zero static raster images: procedural 3D islands, animated mascots, real soft shadows,
 * live projected speech bubbles, camera fly-to focus, and interactive Figma wireframe toggle.
 */
export default function IsometricWorldMap({
  selectedZoneId,
  wireframeMode = false,
  onSelectZone,
  onHoverLayer,
  onOpenProject,
  onOpenResume,
  onShowToast
}) {
  const [likes, setLikes] = useState(5746);
  const [liked, setLiked] = useState(false);
  const [activeTool, setActiveTool] = useState("all");
  const [hoveredZone, setHoveredZone] = useState(null);

  const canvasMountRef = useRef(null);
  const pinDomRefs = useRef({});
  const stateRef = useRef({ selectedZoneId, hoveredZone, wireframeMode });
  const cameraRigRef = useRef(null);

  useEffect(() => {
    stateRef.current = { selectedZoneId, hoveredZone, wireframeMode };
  }, [selectedZoneId, hoveredZone, wireframeMode]);

  // Toggle Three.js real 3D mesh wireframe live when Figma Wireframe mode changes
  useEffect(() => {
    const rig = cameraRigRef.current;
    if (!rig?.scene) return;
    rig.scene.traverse((obj) => {
      if (obj.isMesh && obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => {
          if (m.opacity > 0) m.wireframe = wireframeMode;
        });
      }
    });
  }, [wireframeMode]);

  // Fly camera smoothly when selectedZoneId changes (via sidebar, pin, or island click)
  useEffect(() => {
    const rig = cameraRigRef.current;
    if (!rig) return;
    const targetGroup = rig.zoneGroups.find((zg) => zg.userData.zoneId === selectedZoneId);
    const destPos = targetGroup ? targetGroup.userData.camPos : OVERVIEW_CAM.pos;
    const destTarget = targetGroup ? targetGroup.userData.camTarget : OVERVIEW_CAM.target;

    gsap.killTweensOf(rig.camera.position);
    gsap.killTweensOf(rig.controls.target);

    gsap.to(rig.camera.position, {
      x: destPos.x,
      y: destPos.y,
      z: destPos.z,
      duration: 0.85,
      ease: "power3.out"
    });
    gsap.to(rig.controls.target, {
      x: destTarget.x,
      y: destTarget.y,
      z: destTarget.z,
      duration: 0.85,
      ease: "power3.out",
      onUpdate: () => rig.controls.update()
    });
  }, [selectedZoneId]);

  useEffect(() => {
    const container = canvasMountRef.current;
    if (!container) return;

    const width = container.clientWidth || 1040;
    const height = container.clientHeight || 585;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf4dfc0);
    scene.fog = new THREE.FogExp2(0xf4dfc0, 0.016);

    const camera = new THREE.PerspectiveCamera(29, width / height, 0.5, 100);
    camera.position.copy(OVERVIEW_CAM.pos);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    container.appendChild(renderer.domElement);

    // Warm Sunlight + Soft Fill Rig
    const hemi = new THREE.HemisphereLight(0xfffaf0, 0xd8a878, 1.12);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff5e4, 1.48);
    sun.position.set(11, 20, 9);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 42;
    sun.shadow.camera.left = -13;
    sun.shadow.camera.right = 13;
    sun.shadow.camera.top = 13;
    sun.shadow.camera.bottom = -13;
    sun.shadow.bias = -0.0005;
    sun.shadow.radius = 2.4;
    scene.add(sun);

    const rim = new THREE.DirectionalLight(0xffe6d5, 0.48);
    rim.position.set(-10, 7, -11);
    scene.add(rim);

    // Build entire 3D village
    const { zoneGroups, zoneHalos, animated, disposeAll } = buildIsometricVillage(scene);

    // OrbitControls tuned for smooth isometric exploration
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(OVERVIEW_CAM.target);
    controls.enableDamping = true;
    controls.dampingFactor = 0.075;
    controls.minDistance = 7.5;
    controls.maxDistance = 26;
    controls.minPolarAngle = 0.35;
    controls.maxPolarAngle = 1.12;
    controls.update();

    cameraRigRef.current = { scene, camera, controls, zoneGroups };

    // 3D Raycaster for hover + click on islands and cute mascots
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPos = { x: 0, y: 0 };

    const findHitTargets = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(zoneGroups, true);
      if (!hits.length) return { zoneId: null, mascotGroup: null };

      let curr = hits[0].object;
      let zoneId = null;
      let mascotGroup = null;
      while (curr) {
        if (!mascotGroup && curr.userData?.mascotName) mascotGroup = curr;
        if (!zoneId && curr.userData?.zoneId) zoneId = curr.userData.zoneId;
        curr = curr.parent;
      }
      return { zoneId, mascotGroup };
    };

    const onPointerDown = (e) => {
      downPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e) => {
      const { zoneId } = findHitTargets(e.clientX, e.clientY);
      renderer.domElement.style.cursor = zoneId ? "pointer" : "grab";
      if (zoneId !== stateRef.current.hoveredZone) {
        setHoveredZone(zoneId);
        if (zoneId) onHoverLayer?.(zoneId);
      }
    };

    const onPointerUp = (e) => {
      if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 5) return;
      const { zoneId, mascotGroup } = findHitTargets(e.clientX, e.clientY);
      if (mascotGroup) {
        gsap.to(mascotGroup.rotation, { y: mascotGroup.rotation.y + Math.PI * 2, duration: 0.65, ease: "back.out(1.7)" });
        onShowToast?.(`${mascotGroup.userData.mascotName} waved!`);
      }
      if (zoneId) {
        onSelectZone(zoneId === stateRef.current.selectedZoneId ? null : zoneId);
        onHoverLayer?.(zoneId);
      }
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerup", onPointerUp);

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = Math.max(320, container.clientWidth);
      const h = Math.max(240, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();
    const projVec = new THREE.Vector3();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const { selectedZoneId: currSel, hoveredZone: currHov, wireframeMode: isWire } = stateRef.current;

      // Update background hue smoothly in wireframe mode
      scene.background.setHex(isWire ? 0x1e1e1e : 0xf4dfc0);
      scene.fog.color.setHex(isWire ? 0x1e1e1e : 0xf4dfc0);

      // Animate cute 3D mascots gently breathing/hopping
      animated.mascots.forEach((m) => {
        m.group.position.y = m.baseY + Math.abs(Math.sin(t * m.speed)) * m.amp;
      });

      // Animate lagoon water ripples & palm fronds
      animated.ripples.forEach((rip) => {
        const s = 0.65 + ((t * 0.45) % 1) * 1.15;
        rip.scale.setScalar(s);
        rip.material.opacity = Math.max(0, 0.72 * (1 - ((t * 0.45) % 1)));
      });
      animated.foliage.forEach((fg) => {
        fg.rotation.z = Math.sin(t * 1.4) * 0.05;
      });

      // Smoothly lift & illuminate hovered or active island
      zoneGroups.forEach((zg) => {
        const id = zg.userData.zoneId;
        const active = currSel === id || currHov === id;
        const targetY = active ? 0.14 : 0;
        zg.position.y += (targetY - zg.position.y) * 0.14;

        const halo = zoneHalos[id];
        if (halo) {
          halo.material.opacity += ((active ? 0.7 : 0) - halo.material.opacity) * 0.14;
        }
      });

      controls.update();
      renderer.render(scene, camera);

      // Project 3D anchors smoothly onto 2D DOM speech bubbles
      const cw = renderer.domElement.clientWidth;
      const ch = renderer.domElement.clientHeight;
      zoneGroups.forEach((zg) => {
        const pinEl = pinDomRefs.current[zg.userData.zoneId];
        if (!pinEl) return;
        projVec.copy(zg.userData.anchorLocal).add(zg.position);
        projVec.project(camera);
        if (projVec.z > 1) {
          pinEl.style.opacity = "0";
          return;
        }
        const x = (projVec.x * 0.5 + 0.5) * cw;
        const y = (-projVec.y * 0.5 + 0.5) * ch;
        pinEl.style.opacity = "1";
        pinEl.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      });
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      controls.dispose();
      disposeAll();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      cameraRigRef.current = null;
    };
  }, []);

  const activeZone = MAP_ZONES.find((z) => z.id === selectedZoneId) || null;
  const activeZoneIdx = activeZone ? MAP_ZONES.findIndex((z) => z.id === activeZone.id) : -1;

  const cycleZone = (dir) => {
    const nextIdx = (activeZoneIdx + dir + MAP_ZONES.length) % MAP_ZONES.length;
    const nextZone = MAP_ZONES[nextIdx];
    onSelectZone(nextZone.id);
    onHoverLayer?.(nextZone.id);
  };

  const handleResetView = () => {
    onSelectZone(null);
    setActiveTool("all");
    const rig = cameraRigRef.current;
    if (rig) {
      gsap.to(rig.camera.position, {
        x: OVERVIEW_CAM.pos.x,
        y: OVERVIEW_CAM.pos.y,
        z: OVERVIEW_CAM.pos.z,
        duration: 0.75,
        ease: "power3.out"
      });
      gsap.to(rig.controls.target, {
        x: OVERVIEW_CAM.target.x,
        y: OVERVIEW_CAM.target.y,
        z: OVERVIEW_CAM.target.z,
        duration: 0.75,
        ease: "power3.out",
        onUpdate: () => rig.controls.update()
      });
    }
    onShowToast?.("3D Village View reset");
  };

  const adjustCameraZoom = (factor) => {
    const rig = cameraRigRef.current;
    if (!rig) return;
    const offset = rig.camera.position.clone().sub(rig.controls.target).multiplyScalar(factor);
    const len = offset.length();
    if (len < 7.5 || len > 26) return;
    const nextPos = rig.controls.target.clone().add(offset);
    gsap.to(rig.camera.position, {
      x: nextPos.x,
      y: nextPos.y,
      z: nextPos.z,
      duration: 0.35,
      ease: "power2.out"
    });
  };

  return (
    <div className="bento-artboard relative aspect-video w-full overflow-hidden rounded-2xl border-[6px] border-[#fff7e8] bg-[#f4dfc0] shadow-2xl select-none">
      {/* LIVE 3D THREE.JS WEBGL STAGE */}
      <div ref={canvasMountRef} className="h-full w-full" />

      {/* PROJECTED LIVE 3D->2D SPEECH BUBBLE PINS */}
      {MAP_ZONES.map((zone) => {
        const isSelected = selectedZoneId === zone.id;
        const isHovered = hoveredZone === zone.id;
        return (
          <button
            key={zone.id}
            ref={(el) => {
              pinDomRefs.current[zone.id] = el;
            }}
            type="button"
            onClick={() => {
              onSelectZone(zone.id === selectedZoneId ? null : zone.id);
              onHoverLayer?.(zone.id);
            }}
            onMouseEnter={() => {
              setHoveredZone(zone.id);
              onHoverLayer?.(zone.id);
            }}
            onMouseLeave={() => setHoveredZone(null)}
            style={{ left: 0, top: 0 }}
            className="absolute z-20 cursor-pointer focus:outline-none"
          >
            <div
              className={`relative rounded-2xl border-2 px-3 py-1 text-center shadow-[0_6px_14px_rgba(90,62,38,0.22)] transition duration-200 ${
                isSelected
                  ? "scale-110 border-[#4e3621] bg-[#fff4d6] ring-2 ring-white"
                  : isHovered
                    ? "scale-105 border-[#6e5238] bg-[#fffdf7]"
                    : "border-[#76563b] bg-[#fffcf5]/95"
              }`}
            >
              <span
                className="font-mono-code absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full border border-[#6e5238] px-2 py-0.5 text-[8.5px] leading-none font-bold whitespace-nowrap text-white shadow-xs"
                style={{ backgroundColor: zone.badgeColor }}
              >
                {zone.tag}
              </span>
              <div className="mt-1 text-[12px] font-extrabold whitespace-nowrap text-[#4a3320] sm:text-[13px]">
                {zone.title}
              </div>
              <span
                className={`absolute -bottom-[7px] left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-r-2 border-b-2 ${
                  isSelected
                    ? "border-[#4e3621] bg-[#fff4d6]"
                    : "border-[#76563b] bg-[#fffcf5]"
                }`}
              />
            </div>
          </button>
        );
      })}

      {/* =========================================================
          FLOATING HUD OVERLAY
         ========================================================= */}
      <button
        type="button"
        onClick={handleResetView}
        className="absolute top-3.5 left-4 z-30 flex flex-col items-start text-left transition hover:scale-[1.04]"
        title="Reset 3D Isometric Camera"
      >
        <span
          className="text-[24px] font-black tracking-tight text-[#fffcf2] drop-shadow-[0_2px_0_#6d4e34]"
          style={{ WebkitTextStroke: "1.4px #6d4e34" }}
        >
          {DESIGNER_INFO.name.split(" ")[0]}
        </span>
        <span className="font-mono-code -mt-1.5 rounded-full border-2 border-[#3357a8] bg-[#ffd43b] px-2.5 py-0.5 text-[9.5px] font-black tracking-wider text-[#26468c] shadow-sm">
          PORTFOLIO 3D
        </span>
      </button>

      {/* Top-Right Counter Pills */}
      <div className="absolute top-3.5 right-4 z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            onSelectZone("work");
            onHoverLayer?.("work");
          }}
          title="Explore Work Experience"
          className="flex items-center gap-1.5 rounded-2xl border-2 border-[#e3caa2] bg-[#fff9ec]/95 px-2.5 py-1 text-[13px] font-bold text-[#61452d] shadow-md transition hover:-translate-y-0.5"
        >
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#ffe270] text-[11px]">
            🌼
          </span>
          <span className="tabular-nums">845</span>
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#92db58] text-white">
            <Plus size={10} strokeWidth={3} />
          </span>
        </button>

        <button
          type="button"
          onClick={() => onOpenProject(PROJECTS[0])}
          title="Inspect Case Studies"
          className="flex items-center gap-1.5 rounded-2xl border-2 border-[#e3caa2] bg-[#fff9ec]/95 px-2.5 py-1 text-[13px] font-bold text-[#61452d] shadow-md transition hover:-translate-y-0.5"
        >
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#ffe270] text-[11px]">
            ✨
          </span>
          <span className="tabular-nums">1,954</span>
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#92db58] text-white">
            <Plus size={10} strokeWidth={3} />
          </span>
        </button>
      </div>

      {/* Left Floating Vertical Tool Dock */}
      <div className="absolute top-1/2 left-3.5 z-30 flex -translate-y-1/2 flex-col gap-2 rounded-2xl border-2 border-[#e4cca6] bg-[#fff9ee]/95 p-1.5 shadow-xl backdrop-blur-xs">
        <button
          type="button"
          onClick={handleResetView}
          className={`flex flex-col items-center gap-1 rounded-xl p-1.5 transition ${
            activeTool === "all" && !selectedZoneId ? "bg-[#f5e7cb]" : "hover:bg-[#f9efd8]"
          }`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#d6be96] bg-[#c7ef96] text-[#553c26]">
            <Compass size={18} />
          </span>
          <span className="text-[9px] font-bold text-[#61452d]">View All</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTool("projects");
            onOpenProject(PROJECTS[0]);
          }}
          className={`flex flex-col items-center gap-1 rounded-xl p-1.5 transition ${
            activeTool === "projects" ? "bg-[#f5e7cb]" : "hover:bg-[#f9efd8]"
          }`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#d6be96] bg-[#ffe09c] text-[#553c26]">
            <FolderKanban size={18} />
          </span>
          <span className="text-[9px] font-bold text-[#61452d]">Projects</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTool("contact");
            onOpenResume();
          }}
          className={`flex flex-col items-center gap-1 rounded-xl p-1.5 transition ${
            activeTool === "contact" ? "bg-[#f5e7cb]" : "hover:bg-[#f9efd8]"
          }`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#d6be96] bg-[#d4bdfb] text-[#553c26]">
            <UserCheck size={18} />
          </span>
          <span className="text-[9px] font-bold text-[#61452d]">Resume</span>
        </button>
      </div>

      {/* Bottom-Left City & 3D Orbit Controls */}
      <div className="absolute bottom-3 left-4 z-30 hidden items-center gap-2 sm:flex">
        <div className="pointer-events-none inline-flex items-center gap-1.5 rounded-full border border-[#e3caa2] bg-[#fff9ec]/95 px-3 py-1 text-[10.5px] font-semibold text-[#6e5238] shadow-sm">
          <MapPin size={12} className="text-[#ec6a52]" />
          <span>{DESIGNER_INFO.city} · Drag to orbit 3D · Click island or mascot</span>
        </div>

        <div className="inline-flex items-center gap-0.5 rounded-full border border-[#e3caa2] bg-[#fff9ec]/95 p-0.5 text-[#61452d] shadow-sm">
          <button
            type="button"
            onClick={() => adjustCameraZoom(1.18)}
            title="Zoom Out"
            className="rounded-full p-1 hover:bg-[#f3e1c3]"
          >
            <ZoomOut size={12} />
          </button>
          <button
            type="button"
            onClick={handleResetView}
            title="Reset Angle"
            className="rounded-full p-1 hover:bg-[#f3e1c3]"
          >
            <RotateCcw size={11} />
          </button>
          <button
            type="button"
            onClick={() => adjustCameraZoom(0.84)}
            title="Zoom In"
            className="rounded-full p-1 hover:bg-[#f3e1c3]"
          >
            <ZoomIn size={12} />
          </button>
        </div>
      </div>

      {/* Bottom-Right Interactive Heart Counter */}
      <button
        type="button"
        onClick={() => {
          setLikes((n) => (liked ? n - 1 : n + 1));
          setLiked((prev) => !prev);
        }}
        className="absolute right-4 bottom-3.5 z-30 flex flex-col items-center gap-0.5 rounded-2xl border-2 border-[#e3caa2] bg-[#fff9ec]/95 px-3 py-1.5 text-[#5b3f29] shadow-md transition hover:scale-105 active:scale-95"
      >
        <Heart
          size={20}
          className={liked ? "fill-[#ec6a52] text-[#ec6a52]" : "text-[#6e5238]"}
        />
        <span className="font-mono-code text-[11px] font-bold tabular-nums">
          {likes.toLocaleString()}
        </span>
      </button>

      {/* INTERACTIVE ZONE DETAIL DRAWER */}
      {activeZone && (
        <div className="absolute right-4 bottom-16 z-40 w-[calc(100%-2rem)] max-w-[340px] rounded-2xl border-2 border-[#76563b] bg-[#fffaf0]/98 p-4 text-[#4a3320] shadow-2xl backdrop-blur-sm">
          <div className="flex items-start justify-between gap-2 border-b border-[#ebd6b5] pb-2.5">
            <div>
              <span
                className="inline-block rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                style={{ backgroundColor: activeZone.badgeColor }}
              >
                {activeZone.tag} Island
              </span>
              <h3 className="mt-1 text-[16px] font-bold">{activeZone.title}</h3>
              <p className="text-[11px] text-[#83664b]">{activeZone.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => onSelectZone(null)}
              className="rounded-lg p-1 text-[#83664b] hover:bg-[#f4e4c7] hover:text-[#4a3320]"
            >
              <X size={15} />
            </button>
          </div>

          <div className="mt-3 space-y-2.5">
            {activeZone.items?.map((item) => (
              <div
                key={item.heading}
                className="rounded-xl border border-[#eddac0] bg-[#fff5e2] p-2.5"
              >
                <div className="text-[12.5px] font-bold text-[#4a3320]">{item.heading}</div>
                <div className="text-[10.5px] font-medium text-[#98785a]">{item.meta}</div>
                <p className="mt-1 text-[11px] leading-relaxed text-[#6b5039]">{item.detail}</p>
              </div>
            ))}

            {activeZone.skills && (
              <div className="space-y-2">
                {activeZone.skills.map((sk) => (
                  <div key={sk.name}>
                    <div className="flex justify-between text-[11.5px] font-semibold">
                      <span>{sk.name}</span>
                      <span className="font-mono-code text-[#83664b]">{sk.level}</span>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#efdfc4]">
                      <div
                        className="h-full rounded-full"
                        style={{ width: sk.level, backgroundColor: activeZone.accent }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-3.5 flex items-center justify-between border-t border-[#ebd6b5] pt-2.5">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => cycleZone(-1)}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#e3caa2] bg-[#fff4df] text-[#61452d] hover:bg-[#f5e3c3]"
              >
                <ChevronLeft size={14} />
              </button>
              <button
                type="button"
                onClick={() => cycleZone(1)}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#e3caa2] bg-[#fff4df] text-[#61452d] hover:bg-[#f5e3c3]"
              >
                <ChevronRight size={14} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onOpenProject(PROJECTS[0])}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#6d4e34] px-3 py-1.5 text-[11px] font-semibold text-[#fff9ec] transition hover:bg-[#573c26]"
            >
              <Sparkles size={12} />
              Inspect Case Studies
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
