import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Flag, Globe, Award, Target, Rocket } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeading from "./SectionHeading";

gsap.registerPlugin(ScrollTrigger);

interface Milestone {
  year: string;
  title: string;
  description: string;
  icon: typeof Flag;
  tag: string;
}

const milestones: Milestone[] = [
  {
    year: "2011",
    title: "Inception & Core Foundation",
    description: "Established in Bengaluru with a mission to deliver resilient enterprise engineering and IT consulting services.",
    icon: Flag,
    tag: "Genesis",
  },
  {
    year: "2016",
    title: "GovTech Public Platform Expansion",
    description: "Pioneered mission-critical state governance platforms, digitizing public procurement and civic grievance workflows.",
    icon: Globe,
    tag: "Civic Scale",
  },
  {
    year: "2020",
    title: "Statewide Impact & Certifications",
    description: "Achieved ISO 9001 and CMMI verified processes, impacting over 4 Million citizens across high-concurrency public systems.",
    icon: Award,
    tag: "Excellence",
  },
  {
    year: "2024",
    title: "AI & Autonomous Architectures",
    description: "Launched dedicated AI engineering practice, embedding machine learning, predictive analytics, and automated testing.",
    icon: Target,
    tag: "AI Frontier",
  },
  {
    year: "2026",
    title: "The 100X Growth Horizon",
    description: "Unifying GovTech, AI IT Services, Enterprise IP Platforms, and Global Talent into an integrated high-velocity engine.",
    icon: Rocket,
    tag: "Next Decade",
  },
];

export default function CompanyStoryTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".timeline-milestone-node",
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
    <section ref={containerRef} className="py-20 md:py-28 relative overflow-hidden" id="about-story">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 blur-[170px] rounded-full pointer-events-none -z-10" />

      <div className="container mx-auto max-w-7xl px-6 relative z-10">
        <SectionHeading
          badge="Our Journey & Scale"
          title="From Foundation to"
          titleAccent="Global AI Leadership"
          subtitle="Explore the defining milestones that established InvenTech as a trusted technology partner for state governments and global enterprises."
        />

        {/* Horizontal Scrollable / Grid Timeline */}
        <div className="relative mt-12">
          {/* Subtle horizontal connecting line on desktop */}
          <div className="hidden lg:block absolute top-12 left-8 right-8 h-0.5 bg-gradient-to-r from-cyan-500/20 via-cyan-400 to-blue-500/20 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
            {milestones.map((m, idx) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.year}
                  className="timeline-milestone-node group rounded-2xl p-6 bg-navy-950/80 border border-white/10 hover:border-cyan-400/50 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(103, 61, 230,0.15)] flex flex-col justify-between"
                >
                  <div>
                    {/* Node Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 flex items-center justify-center font-display font-extrabold group-hover:bg-cyan-400 group-hover:text-navy-950 transition-colors shadow-sm">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xl font-display font-black text-cyan-400">
                        {m.year}
                      </span>
                    </div>

                    <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-300 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-400/20 inline-block mb-3">
                      {m.tag}
                    </span>

                    <h3 className="text-lg font-display font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                      {m.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal">
                      {m.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-500">
                    <span>Phase 0{idx + 1}</span>
                    <span className="text-cyan-400">Verified</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Story Link Callout */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white">
                Discover the People & Vision Behind InvenTech
              </h4>
              <p className="text-xs sm:text-sm text-gray-400">
                Learn about our leadership philosophy, engineering ethos, and global footprint.
              </p>
            </div>
          </div>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/30 text-cyan-300 text-sm font-semibold transition-all shrink-0 hover:border-cyan-400"
          >
            <span>Read Our Complete Story</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
