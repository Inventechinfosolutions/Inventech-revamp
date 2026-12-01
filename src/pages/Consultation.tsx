import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Cpu,
  Lightbulb,
  BarChart3,
  Workflow,
  Cloud,
  ShieldCheck,
  Zap,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeading from "../components/SectionHeading";
import MagneticButton from "../components/MagneticButton";
import WhyPartner from "../components/WhyPartner";

gsap.registerPlugin(ScrollTrigger);

export default function Consultation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const consultingPillars = [
    {
      icon: Cpu,
      title: "AI Transformation Consulting",
      desc: "Reimagine operations with automation, ML, and scalable AI adoption",
      deliverables: ["AI Strategy", "ML Integration", "Automation Roadmap"],
    },
    {
      icon: Lightbulb,
      title: "Product & Innovation Strategy",
      desc: "Turn ideas into profitable, scalable digital products",
      deliverables: ["Product Strategy", "Innovation Planning", "Market Validation"],
    },
    {
      icon: BarChart3,
      title: "Data & Market Intelligence",
      desc: "Deep analytics for customers, competitors, and market opportunities.",
      deliverables: ["Analytics", "Market Research", "Competitive Intelligence"],
    },
    {
      icon: Workflow,
      title: "Change Adoption & Automation",
      desc: "AI-driven workflows to boost efficiency and speed",
      deliverables: ["Workflow Automation", "Change Management", "Efficiency Optimization"],
    },
    {
      icon: Cloud,
      title: "Cloud + Infrastructure Modernization",
      desc: "Secure, resilient, future-ready platforms",
      deliverables: ["Cloud Migration", "Infrastructure", "Platform Modernization"],
    },
    {
      icon: ShieldCheck,
      title: "Governance, Risk & Compliance with AI",
      desc: "Intelligent compliance automation for enterprise trust",
      deliverables: ["Compliance Automation", "Risk Management", "Governance"],
    },
  ];

  const engagementSteps = [
    {
      step: "01",
      title: "Discover & Diagnose",
      desc: "Understanding your current state and challenges",
    },
    {
      step: "02",
      title: "Co-Innovate & Prototype",
      desc: "Collaborative solution design and rapid prototyping",
    },
    {
      step: "03",
      title: "AI-Driven Implementation",
      desc: "Smart deployment with continuous optimization",
    },
    {
      step: "04",
      title: "Scale & Optimize",
      desc: "Enterprise-wide rollout and performance tuning",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".consult-hero-anim",
        { y: 35, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power3.out" }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="pt-28 pb-20 relative z-10">
      {/* Background ambient lighting */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[850px] h-[450px] bg-gradient-to-b from-cyan-500/10 via-blue-600/5 to-transparent blur-[160px] pointer-events-none -z-10" />

      {/* Consultation Hero */}
      <section className="container mx-auto max-w-7xl px-6 min-h-[75vh] flex flex-col justify-center items-center text-center">
        <div className="consult-hero-anim inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 backdrop-blur-xl mb-6">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs uppercase font-mono tracking-widest text-cyan-300 font-semibold">
            Powered by Responsible AI
          </span>
        </div>

        <h1 className="consult-hero-anim text-4xl sm:text-6xl md:text-7xl font-display font-extrabold text-white mb-6 leading-tight max-w-5xl">
          Engineer the Future. Transform with{" "}
          <br />
          <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
            Intelligent Consulting.
          </span>
        </h1>

        <p className="consult-hero-anim text-base sm:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
          We combine AI-driven foresight, product innovation, and strategy consulting to help enterprises build smarter, scalable, and future-ready business ecosystems.
        </p>

        <div className="consult-hero-anim flex flex-wrap justify-center gap-5">
          <MagneticButton to="/contact" variant="primary" className="!px-8 !py-4 text-base">
            <span>Let's Transform Together</span>
            <ArrowRight className="w-4 h-4 text-cyan-300" />
          </MagneticButton>
          <MagneticButton to="/portfolio" variant="secondary" className="!px-8 !py-4 text-base">
            <span>View Case Studies</span>
          </MagneticButton>
        </div>
      </section>

      {/* Pillars of Consulting */}
      <section className="container mx-auto max-w-7xl px-6 py-20">
        <SectionHeading
          badge="Advisory Frameworks"
          title="Consulting Services"
          titleAccent="We Provide"
          subtitle="From enterprise architecture roadmaps to algorithmic optimization, our partners deliver senior-level advisory grounded in real engineering execution."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {consultingPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group rounded-2xl p-8 bg-navy-950/75 border border-white/10 hover:border-cyan-400/50 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_35px_rgba(103, 61, 230,0.15)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-400/30 text-cyan-400 flex items-center justify-center group-hover:bg-cyan-400 group-hover:text-navy-950 transition-colors shadow-sm">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-mono text-gray-500">Practice 0{idx + 1}</span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-sm text-gray-300 leading-relaxed font-normal mb-6">
                    {pillar.desc}
                  </p>

                  <div className="space-y-2 pt-4 border-t border-white/5">
                    {pillar.deliverables.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-xs text-gray-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Engagement Process Stepper */}
      <section className="container mx-auto max-w-7xl px-6 py-20">
        <SectionHeading
          badge="Engagement Lifecycle"
          title="Consulting Engagement"
          titleAccent="Process"
          subtitle="A structured, high-transparency engagement model designed to move swiftly from diagnosis to measurable enterprise production."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {engagementSteps.map((step, idx) => (
            <div
              key={step.step}
              onClick={() => setActiveStep(idx)}
              className={`rounded-2xl p-7 transition-all duration-300 cursor-pointer flex flex-col justify-between border ${
                activeStep === idx
                  ? "bg-navy-950/95 border-cyan-400 shadow-[0_0_30px_rgba(103, 61, 230,0.2)]"
                  : "bg-navy-950/60 border-white/10 hover:border-white/25 hover:bg-navy-950/80"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-3xl font-display font-black text-cyan-400">
                    {step.step}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 px-2 py-0.5 rounded bg-white/[0.04]">
                    Stage {idx + 1}
                  </span>
                </div>

                <h4 className="text-lg font-display font-bold text-white mb-3">
                  {step.title}
                </h4>

                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal">
                  {step.desc}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-white/5 flex items-center justify-between text-xs text-cyan-400/80 font-mono">
                <span>Phase Complete</span>
                <span>Sprint Track</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Partner Component */}
      <WhyPartner />

      {/* Proof of Impact Case Summary */}
      <section className="container mx-auto max-w-7xl px-6 py-20">
        <SectionHeading
          badge="Verified ROI"
          title="Proof of"
          titleAccent="Impact"
          subtitle="Audited performance statistics demonstrating cycle reduction and operational gains for key partners."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* KEONICS Case */}
          <div className="rounded-2xl p-8 bg-navy-950/80 border border-white/10 hover:border-cyan-400/40 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-400">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">KEONICS</span>
                <h4 className="text-xl font-display font-bold text-white">AI-Powered Training Ops Digitalization</h4>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 border-y border-white/10 py-6 my-2 text-center">
              <div>
                <div className="text-3xl font-display font-extrabold text-cyan-400">65%</div>
                <div className="text-[11px] text-gray-400 uppercase mt-1">Reduction in manual processing</div>
              </div>
              <div>
                <div className="text-3xl font-display font-extrabold text-cyan-400">3x</div>
                <div className="text-[11px] text-gray-400 uppercase mt-1">Decision speed improved</div>
              </div>
              <div>
                <div className="text-3xl font-display font-extrabold text-cyan-400">99.5%</div>
                <div className="text-[11px] text-gray-400 uppercase mt-1">Data Accuracy</div>
              </div>
            </div>

            <div className="pt-4">
              <Link to="/case-study/keonics" className="inline-flex items-center gap-2 text-xs font-bold text-cyan-400 hover:text-cyan-300">
                <span>View Full Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* KSAAD Case */}
          <div className="rounded-2xl p-8 bg-navy-950/80 border border-white/10 hover:border-cyan-400/40 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">KSAAD</span>
                <h4 className="text-xl font-display font-bold text-white">Intelligent Audit Automation for Gov</h4>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 border-y border-white/10 py-6 my-2 text-center">
              <div>
                <div className="text-3xl font-display font-extrabold text-cyan-400">80%</div>
                <div className="text-[11px] text-gray-400 uppercase mt-1">Time Reduction</div>
              </div>
              <div>
                <div className="text-3xl font-display font-extrabold text-cyan-400">95%</div>
                <div className="text-[11px] text-gray-400 uppercase mt-1">Accuracy improvement</div>
              </div>
              <div>
                <div className="text-3xl font-display font-extrabold text-cyan-400">100%</div>
                <div className="text-[11px] text-gray-400 uppercase mt-1">Compliance</div>
              </div>
            </div>

            <div className="pt-4">
              <Link to="/case-study/ksaad" className="inline-flex items-center gap-2 text-xs font-bold text-cyan-400 hover:text-cyan-300">
                <span>View Full Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="container mx-auto max-w-7xl px-6 py-12">
        <div className="rounded-3xl bg-gradient-to-r from-navy-950 via-cyan-950/30 to-navy-950 border border-cyan-500/30 p-10 sm:p-14 text-center backdrop-blur-2xl shadow-[0_0_40px_rgba(103, 61, 230,0.1)] relative overflow-hidden">
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-white mb-4">
            Ready to Transform with AI-Driven Strategy?
          </h2>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto mb-8 font-normal">
            Let's accelerate your journey to a smarter future.
          </p>
          <MagneticButton to="/contact" variant="primary" className="!px-8 !py-4 text-base">
            <span>Schedule a Strategy Call</span>
            <ArrowRight className="w-4 h-4" />
          </MagneticButton>
        </div>
      </section>
    </div>
  );
}
