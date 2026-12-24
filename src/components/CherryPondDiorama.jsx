import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";

/**
 * Deterministic 3D-Shaded Isometric Voxel Block Builder:
 * Generates crisp layered Minecraft cubes (top, front/left, side/right faces)
 * with subtle blossom highlight speckles instead of flat rectangles.
 */
function buildCherryTreeCubes() {
  // Hand-curated cube clusters forming the large iconic right cherry blossom tree
  const clusters = [
    // Left overhanging bough above lantern
    { cx: 980, cy: 318, cols: 5, rows: 3, s: 24, shade: 0 },
    { cx: 1020, cy: 266, cols: 6, rows: 3, s: 24, shade: 1 },
    // Upper center dome canopy
    { cx: 1085, cy: 196, cols: 7, rows: 4, s: 26, shade: 2 },
    { cx: 1185, cy: 132, cols: 7, rows: 4, s: 26, shade: 2 },
    // Deep lower right canopy & trunk foliage
    { cx: 1140, cy: 332, cols: 4, rows: 2, s: 22, shade: 0 },
    { cx: 1270, cy: 205, cols: 7, rows: 5, s: 26, shade: 1 },
    { cx: 1320, cy: 96, cols: 6, rows: 4, s: 26, shade: 2 }
  ];

  const cubes = [];
  clusters.forEach((cl, ci) => {
    for (let r = 0; r < cl.rows; r++) {
      for (let c = 0; c < cl.cols; c++) {
        // Organic stepped voxel edge trim (skip random corners deterministically)
        const edgeHash = (ci * 17 + r * 31 + c * 13) % 7;
        if ((r === 0 || r === cl.rows - 1) && (c === 0 || c === cl.cols - 1) && edgeHash < 3) {
          continue;
        }
        const x = cl.cx + c * (cl.s * 0.92) + (r % 2) * 5;
        const y = cl.cy + r * (cl.s * 0.78) + ((c + ci) % 3) * 3;
        const isBright = (r + c + ci + cl.shade) % 3 !== 0;
        cubes.push({
          id: `c-${ci}-${r}-${c}`,
          x,
          y,
          s: cl.s,
          bright: isBright,
          hasPetal: (r * 3 + c + ci) % 2 === 0
        });
      }
    }
  });
  return cubes;
}

function buildDistantTrees() {
  return [
    { x: 430, y: 506, s: 0.42, mist: 0.42 },
    { x: 472, y: 492, s: 0.48, mist: 0.48 },
    { x: 525, y: 472, s: 0.56, mist: 0.52 },
    { x: 582, y: 454, s: 0.62, mist: 0.46 },
    { x: 642, y: 484, s: 0.55, mist: 0.42 },
    { x: 702, y: 508, s: 0.46, mist: 0.38 },
    { x: 855, y: 488, s: 0.54, mist: 0.46 },
    { x: 912, y: 446, s: 0.68, mist: 0.58 },
    { x: 985, y: 422, s: 0.76, mist: 0.66 },
    { x: 1068, y: 452, s: 0.68, mist: 0.62 },
    { x: 1142, y: 486, s: 0.58, mist: 0.54 }
  ];
}

/**
 * Pure 2D Vector + 60fps Canvas Reflective Cherry Grove Lake Diorama:
 * Matches the pastel lavender-pink sunset, square horizon sun + shimmering water
 * reflection, 3D diagonal voxel clouds, misty cherry hillside, and detailed
 * 3D-shaded voxel foreground cherry tree with swaying glowing lantern.
 */
export default function CherryPondDiorama({ mcNight = false, parallax = { x: 0, y: 0 } }) {
  const rootRef = useRef(null);
  const lakeCanvasRef = useRef(null);
  const nightRef = useRef(mcNight);

  const heroCubes = useMemo(() => buildCherryTreeCubes(), []);
  const distantTrees = useMemo(() => buildDistantTrees(), []);

  useEffect(() => {
    nightRef.current = mcNight;
  }, [mcNight]);

  // GSAP Vector Animations (Diagonal Clouds, Swaying Lantern, Canopy & Grass)
  useEffect(() => {
    if (!rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(".vc-cloud-top", {
        x: 32,
        y: -4,
        duration: 15,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to(".vc-cloud-mid", {
        x: -24,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to(".vc-lantern-swing", {
        rotation: 5,
        transformOrigin: "top center",
        duration: 2.3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to(".vc-lantern-aura", {
        scale: 1.16,
        opacity: 0.68,
        transformOrigin: "center center",
        duration: 1.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to(".vc-tree-sway", {
        y: -2.5,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to(".vc-grass-sway", {
        rotation: 3.5,
        transformOrigin: "bottom center",
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        stagger: 0.2,
        ease: "sine.inOut"
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // 60fps Canvas Lake Reflection Shader + Drifting Blossom Petals
  useEffect(() => {
    const canvas = lakeCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const W = 1280;
    const H = 680;
    const LAKE_TOP = 508; // y horizon of lake water

    const petals = Array.from({ length: 26 }, (_, i) => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: -0.35 - Math.random() * 0.45,
      vy: 0.35 + Math.random() * 0.55,
      rot: Math.random() * Math.PI,
      vrot: (Math.random() - 0.5) * 0.03,
      size: i % 3 === 0 ? 10 : i % 2 === 0 ? 7 : 5,
      phase: Math.random() * Math.PI * 2,
      color: i % 2 === 0 ? "#f45d96" : "#fb7185"
    }));

    let tick = 0;
    let rafId;

    const render = () => {
      tick += 1;
      const isNight = nightRef.current;
      ctx.clearRect(0, 0, W, H);

      // 1. Soft Sunset Reflective Lake Surface (y = LAKE_TOP..H)
      const lakeGrad = ctx.createLinearGradient(0, LAKE_TOP, 0, H);
      if (isNight) {
        lakeGrad.addColorStop(0, "#24224a");
        lakeGrad.addColorStop(0.5, "#1b1c3d");
        lakeGrad.addColorStop(1, "#13132b");
      } else {
        lakeGrad.addColorStop(0, "#f2b8d4");
        lakeGrad.addColorStop(0.32, "#e0b3db");
        lakeGrad.addColorStop(0.7, "#c9aee0");
        lakeGrad.addColorStop(1, "#bca2db");
      }
      ctx.fillStyle = lakeGrad;
      ctx.fillRect(0, LAKE_TOP, W, H - LAKE_TOP);

      // Soft warm salmon/peach reflection band under horizon hills
      const warmGlow = ctx.createRadialGradient(716, LAKE_TOP + 20, 12, 716, LAKE_TOP + 90, 320);
      warmGlow.addColorStop(0, isNight ? "rgba(165,180,252,0.34)" : "rgba(254,240,138,0.68)");
      warmGlow.addColorStop(0.45, isNight ? "rgba(139,92,246,0.16)" : "rgba(251,191,174,0.38)");
      warmGlow.addColorStop(1, "rgba(249,168,212,0)");
      ctx.fillStyle = warmGlow;
      ctx.fillRect(260, LAKE_TOP, 880, H - LAKE_TOP);

      // Blurred pink reflections from shoreline cherry trees
      const treeRefX = [455, 535, 610, 810, 895, 975];
      treeRefX.forEach((rx, idx) => {
        const w = 36 + (idx % 3) * 14;
        const h = 44 + (idx % 2) * 18;
        const shift = Math.sin(tick * 0.04 + idx) * 4;
        ctx.fillStyle = isNight ? "rgba(157,68,123,0.22)" : "rgba(244,114,182,0.28)";
        ctx.fillRect(rx + shift, LAKE_TOP + 4, w, h);
      });

      // Shimmering horizontal water ripple slices beneath the Sun (center x ~ 716)
      for (let row = 0; row < 28; row++) {
        const ry = LAKE_TOP + 4 + row * 6;
        const wave = Math.sin(tick * 0.055 + row * 0.6);
        const sunW = Math.max(22, 118 - row * 2.5 + wave * 18);
        ctx.fillStyle = isNight
          ? `rgba(224, 231, 255, ${(0.28 - row * 0.006).toFixed(2)})`
          : `rgba(255, 251, 235, ${(0.72 - row * 0.015).toFixed(2)})`;
        ctx.fillRect(Math.round(716 - sunW / 2 + wave * 7), ry, Math.round(sunW), 3);

        // Secondary subtle pastel water lines left/right
        if (row % 2 === 0) {
          const lx = 190 + ((row * 53) % 440) + Math.cos(tick * 0.03 + row) * 12;
          ctx.fillStyle = isNight ? "rgba(196,181,253,0.14)" : "rgba(255,255,255,0.28)";
          ctx.fillRect(Math.round(lx), ry + 2, 42, 2);
        }
      }

      // 2. Drifting Animated Pink Cherry Blossom Petals Across Sky
      petals.forEach((p) => {
        p.x += p.vx + Math.sin(tick * 0.025 + p.phase) * 0.35;
        p.y += p.vy;
        p.rot += p.vrot;
        if (p.y > H + 12) {
          p.y = -12;
          p.x = 180 + Math.random() * (W - 140);
        }
        if (p.x < -12) p.x = W + 10;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = isNight ? 0.65 : 0.88;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.72);
        ctx.restore();
      });

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div ref={rootRef} className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* 1. Pastel Lavender -> Blush Pink -> Peach Sunset Sky */}
      <div
        className="absolute inset-0 transition-colors duration-700"
        style={{
          background: mcNight
            ? "linear-gradient(128deg, #0d1024 0%, #1d1a3d 52%, #312146 100%)"
            : "linear-gradient(122deg, #e1ccf2 0%, #f5c2dc 34%, #fcd8be 68%, #fff1c9 100%)"
        }}
      />

      {/* 2. Sky Glow, Square Sunset Sun, Diagonal 3D Voxel Clouds & Far Mist Hills (0.25x Parallax) */}
      <svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
        shapeRendering="crispEdges"
        style={{
          transform: `translate3d(${parallax.x * 0.25}px, ${parallax.y * 0.25}px, 0) scale(1.03)`
        }}
        className="absolute inset-0 h-full w-full transition-transform duration-300 ease-out"
      >
        <defs>
          <radialGradient id="heroSunsetGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={mcNight ? "#a5b4fc" : "#fffbeb"} stopOpacity="0.98" />
            <stop offset="40%" stopColor={mcNight ? "#6366f1" : "#fde047"} stopOpacity="0.52" />
            <stop offset="100%" stopColor={mcNight ? "#312e81" : "#fbcfe8"} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sun Radial Atmospheric Bloom */}
        <circle cx="806" cy="442" r="245" fill="url(#heroSunsetGlow)" />

        {/* Glowing Square Sunset Sun */}
        {mcNight ? (
          <g>
            <rect x="742" y="388" width="122" height="104" fill="#fef08a" opacity="0.9" />
            <rect x="762" y="408" width="22" height="20" fill="#cbd5e1" opacity="0.4" />
            {[
              [220, 86], [420, 128], [600, 74], [970, 96], [1180, 78], [1340, 132]
            ].map(([sx, sy], si) => (
              <rect key={`st-${si}`} x={sx} y={sy} width="4" height="4" fill="#ffffff" opacity="0.75" />
            ))}
          </g>
        ) : (
          <g>
            <rect x="736" y="388" width="140" height="118" fill="#ffffff" />
            <rect x="746" y="398" width="120" height="98" fill="#fffef0" />
          </g>
        )}

        {/* Angled 3D Pastel Voxel Clouds (Matching Stepped Pink/White Clouds) */}
        <g className="vc-cloud-top" opacity="0.92">
          <polygon points="860,164 1040,94 1140,126 960,196" fill={mcNight ? "#3c3761" : "#ffffff"} />
          <polygon points="960,196 1140,126 1140,148 960,218" fill={mcNight ? "#2a2645" : "#f9c6df"} />
          <polygon points="860,164 960,196 960,218 860,186" fill={mcNight ? "#312d52" : "#fde2ef"} />

          <polygon points="1020,104 1110,70 1188,96 1098,130" fill={mcNight ? "#484273" : "#fff5f9"} />
          <polygon points="1098,130 1188,96 1188,116 1098,150" fill={mcNight ? "#2a2645" : "#f7b5d6"} />
        </g>

        <g className="vc-cloud-mid" opacity="0.82">
          <polygon points="602,226 742,190 830,212 690,248" fill={mcNight ? "#3c3761" : "#fff5f9"} />
          <polygon points="690,248 830,212 830,228 690,264" fill={mcNight ? "#2a2645" : "#f7b5d6"} />
        </g>

        {/* Distant Misty Pink/Lavender Ridges */}
        <polygon
          points="0,560 220,560 220,536 390,536 390,504 540,504 540,478 680,478 680,508 880,508 880,464 1070,464 1070,430 1280,430 1280,470 1440,470 1440,568 0,568"
          fill={mcNight ? "#252042" : "#edb3cb"}
          opacity="0.72"
        />
      </svg>

      {/* 3. 60fps Canvas Reflective Lake + Shimmering Sun Glints + Petals */}
      <canvas
        ref={lakeCanvasRef}
        width={1280}
        height={680}
        className="absolute inset-0 h-full w-full"
      />

      {/* 4. Midground Terraced Hills & Cluster of 11 Cherry Trees Along Shoreline (0.55x Parallax) */}
      <svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
        shapeRendering="crispEdges"
        style={{
          transform: `translate3d(${parallax.x * 0.55}px, ${parallax.y * 0.55}px, 0) scale(1.04)`
        }}
        className="absolute inset-0 h-full w-full transition-transform duration-300 ease-out"
      >
        {/* Stepped Green Shoreline Hills */}
        <polygon
          points="240,568 370,568 370,548 500,548 500,520 630,520 630,538 900,538 900,492 1140,492 1140,455 1440,455 1440,572 240,572"
          fill={mcNight ? "#213329" : "#7cab58"}
        />

        {/* Soft Misty & Crisp Cherry Trees Dotted Along Shoreline */}
        {distantTrees.map((tr, ti) => (
          <g
            key={`dt-${ti}`}
            transform={`translate(${tr.x}, ${tr.y}) scale(${tr.s})`}
            opacity={0.76 + tr.mist * 0.24}
          >
            {/* Dark Trunk */}
            <rect x="34" y="34" width="14" height="38" fill="#462229" />
            {/* Shaded 3D Cherry Canopy Layers */}
            <rect x="0" y="10" width="82" height="30" fill={mcNight ? "#7c2d5c" : "#f472b6"} />
            <rect x="12" y="-8" width="58" height="26" fill={mcNight ? "#9d447b" : "#f9a8d4"} />
            <rect x="22" y="-18" width="38" height="16" fill={mcNight ? "#be6399" : "#fbcfe8"} />
            <rect x="18" y="4" width="12" height="10" fill="#fff1f2" opacity="0.6" />
            <rect x="52" y="14" width="10" height="8" fill="#fff1f2" opacity="0.5" />
          </g>
        ))}
      </svg>

      {/* 5. HERO FOREGROUND RIGHT VOXEL CHERRY TREE, LANTERN, GRASS CLIFF & FENCE (1.0x Parallax) */}
      <svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
        shapeRendering="crispEdges"
        style={{
          transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.04)`
        }}
        className="absolute inset-0 h-full w-full transition-transform duration-300 ease-out"
      >
        {/* Foreground Sunlit Green Grass Meadow Bank (Center-Right to Right) */}
        <polygon
          points="560,720 740,720 740,694 980,694 980,645 1130,645 1130,596 1440,596 1440,760 560,760"
          fill={mcNight ? "#29402b" : "#a1d652"}
        />
        <polygon
          points="740,720 980,720 980,670 1130,670 1130,624 1440,624 1440,760 740,760"
          fill={mcNight ? "#1c2e1f" : "#7ab43c"}
        />

        {/* Stepped Voxel Dirt & Stone Cliff Under Hero Tree */}
        {[
          { x: 1020, y: 652, w: 96, h: 108 },
          { x: 1090, y: 616, w: 350, h: 144 }
        ].map((blk, bi) => (
          <g key={`clf-${bi}`}>
            <rect x={blk.x} y={blk.y + 18} width={blk.w} height={blk.h - 18} fill={mcNight ? "#3f281b" : "#784c2f"} />
            <rect x={blk.x} y={blk.y} width={blk.w} height="20" fill={mcNight ? "#2c4a2e" : "#75bd42"} />
            <rect x={blk.x + 14} y={blk.y + 34} width="26" height="16" fill={mcNight ? "#2d1b12" : "#5c3922"} />
          </g>
        ))}

        {/* Stone Cliff Corner Cubes */}
        <rect x="1325" y="654" width="58" height="48" fill={mcNight ? "#4b5563" : "#9ca3af"} />
        <rect x="1325" y="654" width="58" height="12" fill={mcNight ? "#6b7280" : "#cbd5e1"} />
        <rect x="1156" y="676" width="46" height="40" fill={mcNight ? "#4b5563" : "#78716c"} />
        <rect x="1156" y="676" width="46" height="10" fill={mcNight ? "#6b7280" : "#a8a29e"} />

        {/* Wooden Fence Beside Tree Base */}
        <g fill="#7c4723">
          {[1268, 1308, 1348, 1388].map((fx, fi) => (
            <rect key={`fpost-${fi}`} x={fx} y="576" width="12" height="42" />
          ))}
          <rect x="1268" y="586" width="132" height="7" fill="#9a592d" />
          <rect x="1268" y="602" width="132" height="7" fill="#9a592d" />
        </g>

        {/* ICONIC RIGHT HERO CHERRY BLOSSOM TREE */}
        <g className="vc-tree-sway">
          {/* Textured Multi-Tone Voxel Wood Trunk & Spreading Boughs */}
          <rect x="1282" y="346" width="76" height="274" fill="#3f1e1c" />
          <rect x="1302" y="346" width="38" height="274" fill="#5e302a" />
          <rect x="1340" y="346" width="18" height="274" fill="#733c33" />
          {/* Bark Grid Grain */}
          <rect x="1290" y="420" width="18" height="28" fill="#2c1413" />
          <rect x="1316" y="490" width="22" height="34" fill="#46221f" />

          {/* Branching Boughs */}
          <rect x="1090" y="310" width="204" height="42" fill="#4d2521" />
          <rect x="1135" y="294" width="160" height="24" fill="#6b372f" />
          <rect x="1180" y="242" width="175" height="44" fill="#5e302a" />
          <rect x="1340" y="290" width="90" height="36" fill="#3f1e1c" />

          {/* Hanging Warm Glowing Lantern Under Left Branch */}
          <g transform="translate(1094, 348)">
            <g className="vc-lantern-swing">
              <rect x="14" y="-4" width="4" height="32" fill="#27272a" />
              <circle cx="16" cy="44" r="38" fill="#fde047" opacity="0.34" className="vc-lantern-aura" />
              <rect x="4" y="24" width="24" height="36" fill="#27272a" />
              <rect x="8" y="20" width="16" height="6" fill="#3f3f46" />
              <rect x="7" y="29" width="18" height="24" fill="#f59e0b" />
              <rect x="10" y="32" width="12" height="17" fill="#fef08a" />
            </g>
          </g>

          {/* 70+ Shaded 3D Voxel Cherry Blossom Leaf Cubes */}
          {heroCubes.map((cb) => {
            const topColor = mcNight
              ? cb.bright
                ? "#c06c9e"
                : "#9d447b"
              : cb.bright
                ? "#fbcfe8"
                : "#f9a8d4";
            const frontColor = mcNight
              ? cb.bright
                ? "#9d447b"
                : "#833864"
              : cb.bright
                ? "#f472b6"
                : "#ec4899";
            const sideColor = mcNight ? "#6d2856" : "#db2777";
            const d = Math.round(cb.s * 0.28);

            return (
              <g key={cb.id}>
                {/* Front Face */}
                <rect x={cb.x} y={cb.y} width={cb.s} height={cb.s} fill={frontColor} />
                {/* 3D Top Bevel */}
                <polygon
                  points={`${cb.x},${cb.y} ${cb.x + d},${cb.y - d} ${cb.x + cb.s + d},${cb.y - d} ${cb.x + cb.s},${cb.y}`}
                  fill={topColor}
                />
                {/* 3D Right Shaded Face */}
                <polygon
                  points={`${cb.x + cb.s},${cb.y} ${cb.x + cb.s + d},${cb.y - d} ${cb.x + cb.s + d},${cb.y + cb.s - d} ${cb.x + cb.s},${cb.y + cb.s}`}
                  fill={sideColor}
                />
                {/* Crisp Blossom Pixel Texture Inside Cube */}
                {cb.hasPetal && (
                  <>
                    <rect x={cb.x + 5} y={cb.y + 5} width={5} height={5} fill="#ffffff" opacity="0.65" />
                    <rect x={cb.x + cb.s - 9} y={cb.y + cb.s - 9} width={4} height={4} fill="#fce7f3" opacity="0.7" />
                  </>
                )}
              </g>
            );
          })}
        </g>

        {/* Crisp Foreground Voxel Grass Blades & Pink Wildflowers */}
        {[245, 290, 360, 415, 760, 1065, 1135].map((gx, gi) => (
          <g key={`fg-g-${gi}`} className="vc-grass-sway" transform={`translate(${gx}, 682)`}>
            <rect x="0" y="24" width="8" height="54" fill="#166534" />
            <rect x="12" y="4" width="8" height="74" fill="#15803d" />
            <rect x="24" y="28" width="8" height="50" fill="#4d9e38" />
          </g>
        ))}

        {/* Pink Flowers Scattered on Sunlit Grass */}
        {[
          [1045, 646],
          [1112, 626],
          [1185, 608],
          [1224, 650],
          [895, 704],
          [660, 720]
        ].map(([fx, fy], fi) => (
          <g key={`fg-fl-${fi}`} transform={`translate(${fx}, ${fy})`}>
            <rect x="8" y="10" width="4" height="10" fill="#15803d" />
            <rect x="0" y="2" width="20" height="10" fill="#fbcfe8" />
            <rect x="6" y="4" width="8" height="6" fill="#fef08a" />
          </g>
        ))}

        {/* Soft Corner Cherry Leaf Clusters Framing Bottom Left & Bottom Right */}
        <g fill={mcNight ? "#6d2856" : "#f472b6"} opacity="0.7">
          <rect x="-10" y="674" width="128" height="94" />
          <rect x="44" y="644" width="76" height="44" fill={mcNight ? "#833864" : "#fbcfe8"} />
          <rect x="1296" y="684" width="150" height="84" />
        </g>
      </svg>
    </div>
  );
}
