import { useEffect, useRef } from "react";
import { Award, ShieldCheck, Medal, Star } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export interface AwardPropItem {
  Icon: typeof Medal;
  text: string;
}

interface AwardsProps {
  items?: AwardPropItem[];
}

const defaultAwardsData = [
  {
    icon: Medal,
    title: "ISO Certified",
  },
  {
    icon: Award,
    title: "CMMI Certified",
  },
  {
    icon: ShieldCheck,
    title: "Top Performer Award",
  },
  {
    icon: Star,
    title: "Star Partner Recognition",
  },
];

export default function Awards({ items }: AwardsProps = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const displayItems = items || defaultAwardsData.map(d => ({ Icon: d.icon, text: d.title }));

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".award-badge-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-20 md:py-28 relative overflow-hidden" id="awards">
      <div className="container mx-auto max-w-7xl px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-8 md:mb-16">
            Awards & Recognitions
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {displayItems.map((item) => {
            const Icon = item.Icon;
            return (
              <div
                key={item.text}
                className="award-badge-card group rounded-2xl p-7 bg-navy-950/75 border border-white/10 hover:border-cyan-400/50 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_12px_35px_rgba(103, 61, 230,0.15)] flex flex-col justify-between relative overflow-hidden text-center"
              >
                {/* Holographic light reflection */}
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/5 via-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 text-white flex items-center justify-center group-hover:scale-110 group-hover:rotate-[360deg] transition-all duration-700 shadow-lg shadow-cyan-500/30">
                    <Icon className="w-8 h-8" />
                  </div>

                  <p className="font-semibold text-sm text-white">
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
