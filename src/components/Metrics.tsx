import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface MetricItem {
  numeric: number;
  suffix: string;
  prefix?: string;
  label: string;
  sublabel: string;
  progress: number;
}

const verifiedMetrics: MetricItem[] = [
  {
    numeric: 4,
    suffix: "M+",
    label: "Citizens impacted through GovTech systems",
    sublabel: "Across statewide GovTech and public welfare portals",
    progress: 92,
  },
  {
    numeric: 70,
    suffix: "%",
    label: "Operational efficiency improvement for clients",
    sublabel: "Average cycle time reduction for enterprise clients",
    progress: 85,
  },
  {
    numeric: 30,
    suffix: "+",
    label: "Projects executed local & globally",
    sublabel: "Successfully executed locally and across international markets",
    progress: 78,
  },
  {
    numeric: 600,
    suffix: "+",
    label: "Skilled Talent Pool for Managed Service Offering",
    sublabel: "Engineers, cloud architects & domain consultants deployed",
    progress: 95,
  },
];

export default function Metrics() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const countersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Trigger counter roll-ups when section enters viewport
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 75%",
        once: true,
        onEnter: () => {
          verifiedMetrics.forEach((metric, idx) => {
            const el = countersRef.current[idx];
            if (!el) return;

            const targetObj = { val: 0 };
            gsap.to(targetObj, {
              val: metric.numeric,
              duration: 2.2,
              ease: "power2.out",
              onUpdate: () => {
                el.innerText = `${Math.floor(targetObj.val)}${metric.suffix}`;
              },
            });
          });

          // Animate progress bars
          gsap.from(".metric-progress-fill", {
            width: "0%",
            duration: 1.8,
            ease: "power3.out",
            stagger: 0.15,
          });
        },
      });

      // Card entrance animation
      gsap.fromTo(
        ".metric-counter-card",
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-28 relative overflow-hidden" id="metrics">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[550px] h-[550px] bg-cyan-500/10 blur-[160px] rounded-full pointer-events-none -z-10" />

      <div className="container mx-auto max-w-7xl px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Proof Through Metrics
          </h2>
          <p className="text-cyan-300 opacity-90 text-lg">
            Measurable impact across digital transformation projects
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {verifiedMetrics.map((item, idx) => (
            <div
              key={item.label}
              className="metric-counter-card group rounded-2xl p-8 bg-navy-950/75 border border-white/10 hover:border-cyan-400/50 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(103, 61, 230,0.15)] flex flex-col justify-between relative overflow-hidden"
            >
              {/* Dynamic hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400">
                    Stat 0{idx + 1}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                </div>

                {/* Animated Number Counter */}
                <div className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight mb-2 group-hover:text-cyan-300 transition-colors">
                  <span
                    ref={(el) => {
                      countersRef.current[idx] = el;
                    }}
                  >
                    0{item.suffix}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-gray-100 mb-2 leading-snug">
                  {item.label}
                </h3>

                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-normal">
                  {item.sublabel}
                </p>
              </div>

              {/* Progress Indicator */}
              <div className="mt-6 pt-4 border-t border-white/10">
                <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="metric-progress-fill h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
