import { useRef } from "react";

export default function TrustedBy() {
  const brands = [
    "Lowe's",
    "Target",
    "PB",
    "IBM",
    "ACG Inspection",
    "redBus",
    "BIJAK",
    "Capgemini",
    "falabella.",
    "NTT DATA",
    "LTIMindtree",
  ];

  const marqueeRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-12 md:py-16 border-y border-white/10 bg-navy-950/60 backdrop-blur-md relative overflow-hidden">
      {/* Subtle edge fade masks */}
      <div className="absolute left-0 top-0 bottom-0 w-24 md:w-44 bg-gradient-to-r from-navy-950 via-navy-950/80 to-transparent z-20 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 md:w-44 bg-gradient-to-l from-navy-950 via-navy-950/80 to-transparent z-20 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 mb-8 text-center">
        <span className="text-xs uppercase font-mono tracking-widest text-cyan-400 font-medium">
          Trusted by Leading Organizations
        </span>
      </div>

      <div
        ref={marqueeRef}
        className="flex overflow-hidden select-none group"
      >
        <div className="flex shrink-0 gap-6 md:gap-10 items-center animate-marquee group-hover:[animation-play-state:paused]">
          {[...brands, ...brands].map((brand, idx) => (
            <div
              key={`${brand}-${idx}`}
              className="px-7 py-3.5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-cyan-400/40 hover:bg-white/[0.06] backdrop-blur-md transition-all duration-300 flex items-center justify-center min-w-[140px] md:min-w-[190px] shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_0_25px_rgba(103, 61, 230,0.2)] group/item"
            >
              <span className="text-base md:text-lg font-display font-extrabold tracking-tight text-gray-300 group-hover/item:text-cyan-300 transition-colors whitespace-nowrap">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
