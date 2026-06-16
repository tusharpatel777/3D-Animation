import React from "react";

interface LogoItem {
  name: string;
  symbol: string;
}

const BRAND_LOGOS: LogoItem[] = [
  { name: "GitHub", symbol: "🅶" },
  { name: "Twilio", symbol: "🆃" },
  { name: "Zendesk", symbol: "🆆" },
  { name: "OpenAI", symbol: "🅾" },
  { name: "Pendo", symbol: "🅿" },
  { name: "Glide", symbol: "🅶" },
  { name: "Canva", symbol: "🅲" },
  { name: "Google", symbol: "🅶" },
];

export default function Marquee() {
  // We duplicate the list to make a seamless infinite loop scrolling effect
  const doubleLogos = [...BRAND_LOGOS, ...BRAND_LOGOS, ...BRAND_LOGOS, ...BRAND_LOGOS];

  return (
    <div id="marquee-section" className="w-full py-8 border-y border-white/5 bg-black/40 backdrop-blur-sm overflow-hidden select-none">
      <div className="flex whitespace-nowrap overflow-hidden">
        {/* Infinite scrolling animation containers */}
        <div className="flex animate-[infinite-scroll_28s_linear_infinite] gap-12 sm:gap-20 items-center justify-around min-w-full">
          {doubleLogos.map((brand, i) => (
            <div
              key={`marquee-item-1-${i}`}
              id={`marquee-brand-${brand.name.toLowerCase()}-${i}`}
              className="flex items-center gap-3 text-white/50 hover:text-white transition-colors duration-300 pointer-events-auto cursor-pointer"
            >
              <span className="font-mono text-sm tracking-widest text-[#ff0055] font-semibold">{brand.symbol}</span>
              <span className="font-sans text-xs tracking-[0.25em] uppercase font-medium">{brand.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tailwind inline styling injection for core infinite-scroll raw performance and speed */}
      <style>{`
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 28s linear infinite;
        }
      `}</style>
    </div>
  );
}
