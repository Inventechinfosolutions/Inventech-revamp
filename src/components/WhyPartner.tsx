import { useRef, useEffect } from "react";
import { Cpu, ShieldCheck, Users2, TrendingUp } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const differentiators = [
  {
    icon: Cpu,
    title: "AI-Powered Strategic Expertise",
    desc: "Predict trends, reduce risks, and make smarter business decisions with real-time market intelligence.",
  },
  {
    icon: ShieldCheck,
    title: "Industry-Proven Technology Leadership",
    desc: "Powered by 15+ years delivering outcomes for government and enterprise sectors.",
  },
  {
    icon: Users2,
    title: "Human + Machine Intelligence",
    desc: "Consultants embedded with AI decision systems for aligned, adaptive growth.",
  },
  {
    icon: TrendingUp,
    title: "Impact At Scale",
    desc: "From experimentation to enterprise rollout, we deliver measurable transformation.",
  },
];

export default function WhyPartner() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".why-card-item",
        { y: 35, opacity: 0 },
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
    <section ref={containerRef} className="py-20 md:py-28 relative overflow-hidden bg-navy-950/40 border-y border-white/5">
      {/* Background cyber grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#673de608_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Partner With Us
          </h2>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {differentiators.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="why-card-item group rounded-2xl p-7 bg-navy-950/80 border border-white/10 hover:border-cyan-400/50 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.5)] flex flex-col justify-between relative overflow-hidden"
              >
                {/* Subtle top gradient glow */}
                <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-cyan-500/20 to-blue-500/10 opacity-50 pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 text-cyan-400 group-hover:bg-cyan-400 group-hover:text-navy-950 transition-colors shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-300 leading-relaxed font-normal">
                    {item.desc}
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
