import { useEffect, useState } from "react";

/**
 * Standalone Circular Segmented Analog Clock matching uploaded reference:
 * Sky-blue outer ring, royal-blue arc, vermilion top-right wedge, magenta inner sector,
 * dark hour/minute hands, and live red second hand.
 */
export default function BentoClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const seconds = now.getSeconds();
  const minutes = now.getMinutes() + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;

  const secDeg = seconds * 6;
  const minDeg = minutes * 6;
  const hourDeg = hours * 30;

  return (
    <div className="flex h-full w-full items-center justify-center p-1">
      <div className="relative flex aspect-square h-full max-h-[172px] w-full max-w-[172px] items-center justify-center">
        <svg viewBox="0 0 200 200" className="h-full w-full">
          {/* Outer Sky-Blue Dial */}
          <circle cx="100" cy="100" r="96" fill="#3EC2FF" />

          {/* Dark Royal Blue Sector (from ~12 o'clock counter-clockwise around bottom to ~3 o'clock) */}
          <path d="M100,100 L176,100 A76,76 0 1,1 100,24 Z" fill="#003893" />

          {/* Top-Right Vermilion Orange Wedge (12 o'clock to 3 o'clock) */}
          <path d="M100,100 L100,48 A52,52 0 0,1 152,100 Z" fill="#FF3B1D" />

          {/* Inner Magenta-Pink Crescent Sector */}
          <path d="M100,100 L146,144 A64,64 0 0,1 54,56 Z" fill="#E853D6" />

          {/* Hour Hand */}
          <line
            x1="100"
            y1="100"
            x2="100"
            y2="52"
            stroke="#1e1e1e"
            strokeWidth="5.5"
            strokeLinecap="round"
            transform={`rotate(${hourDeg} 100 100)`}
          />

          {/* Minute Hand */}
          <line
            x1="100"
            y1="100"
            x2="100"
            y2="24"
            stroke="#222222"
            strokeWidth="4"
            strokeLinecap="round"
            transform={`rotate(${minDeg} 100 100)`}
          />

          {/* Live Red Second Hand */}
          <line
            x1="100"
            y1="112"
            x2="100"
            y2="16"
            stroke="#111111"
            strokeWidth="3.6"
            strokeLinecap="round"
            transform={`rotate(${secDeg} 100 100)`}
          />
          <line
            x1="100"
            y1="112"
            x2="100"
            y2="16"
            stroke="#FF2400"
            strokeWidth="2.2"
            strokeLinecap="round"
            transform={`rotate(${secDeg} 100 100)`}
          />

          {/* Center Pivot */}
          <circle cx="100" cy="100" r="5" fill="#ffffff" stroke="#FF3B1D" strokeWidth="2.4" />
        </svg>
      </div>
    </div>
  );
}
