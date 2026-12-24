import { useEffect, useState } from "react";
import { DESIGNER_INFO } from "../data/portfolioData";
import WorldspanGlobe from "./WorldspanGlobe";
import BentoClock from "./BentoClock";
import StatsCard from "./StatsCard";
import MoodboardCard from "./MoodboardCard";
import ContactCard from "./ContactCard";
import ModeSwitchCard from "./ModeSwitchCard";
import ClientsCard from "./ClientsCard";

export default function BentoBoard({
  theme,
  onToggleTheme,
  onSelectLayerById,
  onCopyText,
  onOpenProject,
  onOpenResume,
  onShowToast
}) {
  const [cityIdx, setCityIdx] = useState(0);
  const [typedWord, setTypedWord] = useState("creative.");
  const [now, setNow] = useState(() => new Date());

  const cities = [DESIGNER_INFO.city, "Singapore", "Sydney"];

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const words = ["developer.", "creative.", "designer."];
    let wordIdx = 0;
    let charIdx = words[0].length;
    let deleting = true;
    let pauseTicks = 12;

    const id = setInterval(() => {
      if (pauseTicks > 0) {
        pauseTicks -= 1;
        return;
      }
      const current = words[wordIdx];
      if (deleting) {
        charIdx -= 1;
        setTypedWord(current.slice(0, charIdx));
        if (charIdx === 0) {
          deleting = false;
          wordIdx = (wordIdx + 1) % words.length;
        }
      } else {
        charIdx += 1;
        setTypedWord(current.slice(0, charIdx));
        if (charIdx === current.length) {
          deleting = true;
          pauseTicks = 14;
        }
      }
    }, 95);

    return () => clearInterval(id);
  }, []);

  const formattedDate = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  const formattedTime = now.toLocaleTimeString("en-GB", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  return (
    <div className="bento-artboard rounded-2xl border border-[var(--ui-border)] bg-[var(--bg-page)] p-3 shadow-2xl">
      <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-12">
        <div className="flex flex-col gap-2.5 lg:col-span-6">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
            <div
              id="bioCard"
              onMouseEnter={() => onSelectLayerById("bioCard")}
              className="bento-card flex flex-col justify-between p-4 sm:col-span-8"
            >
              <div>
                <div className="flex items-center gap-2.5 border-b border-[var(--border)] pb-3">
                  <span className="inline-block h-6 w-6 shrink-0 rounded-full bg-[#00F0FF]" />
                  <div>
                    <div className="text-[12.5px] leading-tight font-medium">
                      {DESIGNER_INFO.name}
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)]">
                      {DESIGNER_INFO.role}
                    </div>
                  </div>
                </div>

                <h1 className="mt-3.5 text-[17px] font-medium tracking-tight">
                  I am a <span className="text-[var(--text-muted)]">{typedWord}</span>
                  <span className="ml-0.5 inline-block h-[17px] w-[1.5px] animate-pulse bg-[var(--text-muted)] align-middle" />
                </h1>
                <p className="mt-2 text-[10.5px] leading-relaxed text-[var(--text-secondary)]">
                  {DESIGNER_INFO.bio}
                </p>
              </div>

              <div className="mt-3.5 flex items-center justify-between pt-1.5 text-[10.5px] text-[var(--text-muted)]">
                <span>{formattedDate}</span>
                <span className="font-mono-code tabular-nums">{formattedTime}</span>
              </div>
            </div>

            <div
              id="globeCard"
              onMouseEnter={() => onSelectLayerById("globeCard")}
              onClick={() => setCityIdx((i) => (i + 1) % cities.length)}
              title="Click to rotate city"
              className="bento-card flex cursor-pointer flex-col items-center justify-between p-4 sm:col-span-4"
            >
              <div className="w-full text-left text-[11.5px] font-medium text-[var(--text-muted)]">
                Worldspan
              </div>
              <WorldspanGlobe
                theme={theme === "dark" ? "light" : "dark"}
                activeCityIdx={cityIdx}
              />
              <div className="text-[11px] font-medium text-[var(--text-muted)]">
                {cities[cityIdx]}
              </div>
            </div>
          </div>

          <section
            id="moodCard"
            onMouseEnter={() => onSelectLayerById("moodCard")}
            className="flex-1 rounded-[14px]"
          >
            <MoodboardCard onOpenProject={onOpenProject} />
          </section>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-6 lg:col-span-6 lg:grid-rows-[minmax(0,1.25fr)_minmax(0,0.45fr)_minmax(0,0.85fr)]">
          <section
            id="contactCard"
            onMouseEnter={() => onSelectLayerById("contactCard")}
            className="rounded-[18px] sm:col-span-2 lg:row-span-2"
          >
            <ContactCard
              onCopyPhone={() => onCopyText(DESIGNER_INFO.phone, "Copied number")}
              onCopyEmail={() => onCopyText(DESIGNER_INFO.email, "Copied email")}
              onOpenResume={onOpenResume}
              onSocialClick={(name) => onShowToast(`Opening ${name}`)}
            />
          </section>

          <section
            id="statsCard"
            onMouseEnter={() => onSelectLayerById("statsCard")}
            className="rounded-[14px] sm:col-span-2 lg:row-span-2"
          >
            <StatsCard />
          </section>

          <section
            id="currentCard"
            onMouseEnter={() => onSelectLayerById("currentCard")}
            style={{
              background:
                "radial-gradient(ellipse at 14% 96%, rgba(255, 118, 87, 0.36) 0%, transparent 56%), " +
                "radial-gradient(ellipse at 48% 100%, rgba(16, 214, 134, 0.44) 0%, transparent 58%), " +
                "radial-gradient(ellipse at 92% 94%, rgba(62, 168, 255, 0.42) 0%, transparent 56%), " +
                "linear-gradient(180deg, #fafafa 0%, #f4f4f6 44%, #eaf3fa 100%)"
            }}
            className="bento-card relative flex min-h-[215px] flex-col justify-between overflow-hidden rounded-[18px] p-4 sm:col-span-2 lg:row-span-1"
          >
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-medium text-[var(--text-muted)]">Currently at</span>
              <span className="font-bold text-[#a3a3a3]">G</span>
            </div>

            <div className="my-auto flex items-center justify-center">
              <svg viewBox="0 0 48 48" className="h-10 w-10" aria-label="Company emblem">
                <defs>
                  <linearGradient id="googlePrismG" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#EA4335" />
                    <stop offset="38%" stopColor="#FBBC05" />
                    <stop offset="68%" stopColor="#34A853" />
                    <stop offset="100%" stopColor="#4285F4" />
                  </linearGradient>
                </defs>
                <path
                  fill="url(#googlePrismG)"
                  d="M44.5 24.4c0-1.6-.14-3.15-.41-4.64H24.4v8.79h11.25c-.49 2.6-1.97 4.81-4.18 6.29v5.23h6.76c3.96-3.65 6.27-9.03 6.27-15.67zM24.4 44.8c5.67 0 10.42-1.88 13.89-5.08l-6.76-5.23c-1.88 1.26-4.29 2.01-7.13 2.01-5.48 0-10.12-3.7-11.78-8.68H5.64v5.39C9.09 40.06 16.19 44.8 24.4 44.8zM12.62 27.82a12.1 12.1 0 0 1 0-7.64v-5.39H5.64a20.43 20.43 0 0 0 0 18.42l6.98-5.39zM24.4 11.5c3.08 0 5.84 1.06 8.02 3.14l6.01-6.01C34.81 5.25 30.06 3.2 24.4 3.2 16.19 3.2 9.09 7.94 5.64 14.79l6.98 5.39c1.66-4.98 6.3-8.68 11.78-8.68z"
                />
              </svg>
            </div>

            <div className="text-right">
              <div className="text-[12px] font-medium text-[#52525b]">
                {DESIGNER_INFO.currentRole}
              </div>
              <div className="text-[10px] text-[#71717a]">{DESIGNER_INFO.currentTeam}</div>
            </div>
          </section>

          <div
            id="switchCard"
            onMouseEnter={() => onSelectLayerById("switchCard")}
            className="rounded-[14px] sm:col-span-2 lg:row-span-1"
          >
            <ModeSwitchCard theme={theme} onToggle={onToggleTheme} />
          </div>

          <div
            id="clockCard"
            onMouseEnter={() => onSelectLayerById("clockCard")}
            className="rounded-[14px] sm:col-span-2 lg:row-span-1"
          >
            <BentoClock />
          </div>

          <div
            id="clientsCard"
            onMouseEnter={() => onSelectLayerById("clientsCard")}
            className="rounded-[14px] sm:col-span-4 lg:row-span-1"
          >
            <ClientsCard onOpenProject={onOpenProject} />
          </div>
        </div>
      </div>
    </div>
  );
}

