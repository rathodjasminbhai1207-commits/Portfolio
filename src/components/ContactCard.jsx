import { DESIGNER_INFO } from "../data/portfolioData";

/**
 * Contact Card matching uploaded reference:
 * Top Contact + bold ↗ arrow, hairline divider + Phone/Email, open center space,
 * bottom hairline + Other/My Resume, and crisp LinkedIn / Instagram / X icons.
 */
export default function ContactCard({ onCopyPhone, onCopyEmail, onOpenResume, onSocialClick }) {
  return (
    <div
      style={{
        background:
          "radial-gradient(circle at 65% 45%, #555555 0%, #444444 45%, #373737 100%)"
      }}
      className="flex h-full flex-col justify-between rounded-[18px] border border-white/10 p-4 text-white shadow-sm"
    >
      {/* Top Header + Bold Arrow */}
      <div>
        <div className="flex items-start justify-between pb-3">
          <span className="text-[12px] font-medium text-white/55">Contact</span>
          <svg
            viewBox="0 0 28 28"
            className="h-7 w-7 text-white/30"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M7 21L21 7M21 7H10M21 7V18"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="square"
            />
          </svg>
        </div>

        {/* Phone & Email rows */}
        <div className="border-t border-white/15 pt-2.5 text-[11px]">
          <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
            <span className="text-white/45">Phone:</span>
            <button
              type="button"
              onClick={onCopyPhone}
              className="font-medium text-white transition hover:opacity-75"
            >
              Copy number
            </button>
          </div>

          <div className="flex items-center justify-between pt-2.5">
            <span className="text-white/45">E-mail:</span>
            <button
              type="button"
              onClick={onCopyEmail}
              title={DESIGNER_INFO.email}
              className="font-medium text-white transition hover:opacity-75"
            >
              Email Me
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Other/Resume + Social Icons */}
      <div>
        <div className="flex items-center justify-between border-t border-white/15 pt-2.5 pb-3.5 text-[11px]">
          <span className="text-white/45">Other:</span>
          <button
            type="button"
            onClick={onOpenResume}
            className="font-medium text-white transition hover:opacity-75"
          >
            My Resume
          </button>
        </div>

        <div className="flex items-center justify-center gap-3.5 pb-1">
          {/* LinkedIn */}
          <button
            type="button"
            title="LinkedIn"
            onClick={() => onSocialClick("LinkedIn")}
            className="text-white/55 transition hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
            </svg>
          </button>

          {/* Instagram */}
          <button
            type="button"
            title="Instagram"
            onClick={() => onSocialClick("Instagram")}
            className="text-white/55 transition hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.9">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </button>

          {/* X */}
          <button
            type="button"
            title="X"
            onClick={() => onSocialClick("X")}
            className="text-white/55 transition hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
