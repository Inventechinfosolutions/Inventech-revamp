import { useEffect, useRef } from "react";
import {
  Landmark,
  Cpu,
  Cloud,
  Briefcase,
  Quote,
  ArrowRight,
  Sparkles,
  Users2,
  TrendingUp,
  Globe2,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeading from "../components/SectionHeading";
import MagneticButton from "../components/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export default function CEOMessage() {
  const containerRef = useRef<HTMLDivElement>(null);

  const businessUnits = [
    {
      icon: Landmark,
      title: "GovTech",
      desc: "Secure, compliant modernization for government and regulated ecosystems—where trust and accountability are non-negotiable.",
      tag: "Public Trust",
    },
    {
      icon: Cpu,
      title: "AI IT Services & Solutions",
      desc: "Practical AI enablement—automation, analytics, AI integration, and operational workflows that improve productivity and decision-making.",
      tag: "Cognitive Scale",
    },
    {
      icon: Cloud,
      title: "Products (Scalable IP & Platforms)",
      desc: "Reusable IP that converts delivery excellence into platforms, accelerators, and productized offerings that scale beyond one-off projects.",
      tag: "Productized IP",
    },
    {
      icon: Briefcase,
      title: "IT Consulting & Talent Deployment",
      desc: "Execution velocity—deployment-ready expertise that accelerates delivery, adoption, and continuity.",
      tag: "Talent Squads",
    },
  ];

  const stakeholderMessages = [
    {
      to: "To our customers",
      icon: Users2,
      message:
        "You should expect clarity, speed, and accountability. We will reduce complexity—not add to it. Our promise is simple: measurable outcomes, secure implementations, and delivery models that scale with your needs. We aim to be the partner you trust when the work is mission-critical.",
    },
    {
      to: "To our employees and future talent",
      icon: Sparkles,
      message:
        "This is a builder's journey. We are creating a culture where high standards are supported by strong systems—clear ownership, repeatable playbooks, continuous learning, and global exposure. If you want to build where AI is a practical operating principle (not a buzzword), and where platforms and solutions are engineered to scale, InvenTech will be a compelling place to grow your career.",
    },
    {
      to: "To our investors",
      icon: TrendingUp,
      message:
        "We are building an aggressive-growth company with a long horizon—grounded in scalable economics: recurring services, repeatable delivery, and IP-led products that compound value over time. Our focus is durable execution, market expansion, and disciplined scaling across geographies—while protecting quality and trust.",
    },
    {
      to: "To our partners",
      icon: Globe2,
      message:
        "The next decade will be shaped by ecosystems. We are committed to transparent collaboration—co-selling, co-delivery, platform partnerships, and shared execution standards. If you build capabilities that align with our SBUs and growth priorities, there is significant opportunity to create repeatable wins together.",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ceo-hero-anim",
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

      {/* Hero Section */}
      <section className="container mx-auto max-w-7xl px-6 min-h-[75vh] flex flex-col justify-center items-center text-center">
        <div className="ceo-hero-anim inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 backdrop-blur-xl mb-6">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs uppercase font-mono tracking-widest text-cyan-300 font-semibold">
            Executive Publication & Address
          </span>
        </div>

        <h1 className="ceo-hero-anim text-4xl sm:text-6xl md:text-7xl font-display font-extrabold text-white mb-6 leading-tight max-w-5xl">
          A Message from <br />
          <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
            Our CEO
          </span>
        </h1>

        <p className="ceo-hero-anim text-base sm:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
          "Vision, strategy, and commitment for InvenTech's next decade of growth."
        </p>

        <div className="ceo-hero-anim flex flex-wrap justify-center gap-5">
          <MagneticButton to="/contact" variant="primary" className="!px-8 !py-4 text-base">
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4 text-cyan-300" />
          </MagneticButton>
        </div>
      </section>

      {/* Executive Overview Card */}
      <section className="container mx-auto max-w-5xl px-6 py-16">
        <div className="rounded-3xl p-8 sm:p-12 lg:p-14 bg-navy-950/85 border border-white/10 hover:border-cyan-400/40 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-10">
            <div className="md:col-span-4 flex justify-center md:justify-start">
              <div className="relative w-44 h-56 rounded-2xl overflow-hidden border-2 border-cyan-400/40 shadow-xl">
                <img
                  src="/ceo-new.png"
                  alt="Kempe Gowda, Founder and CEO"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <div className="md:col-span-8 text-center md:text-left">
              <Quote className="w-8 h-8 text-cyan-400 mb-3 mx-auto md:mx-0 opacity-80" />
              <blockquote className="text-xl sm:text-2xl font-display font-bold text-white mb-4 leading-snug">
                “InvenTech is entering a defining stage—one that will set the tone for a new decade of growth, resilience, and global impact.”
              </blockquote>
              <div className="text-base font-bold text-white">Kempe Gowda</div>
              <div className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                Founder & Chief Executive Officer
              </div>
            </div>
          </div>

          <div className="space-y-6 text-sm sm:text-base text-gray-300 leading-relaxed font-normal pt-8 border-t border-white/10">
            <p>
              Inventech is entering a defining stage—one that will set the tone for a new decade of growth, resilience, and global impact.
            </p>
            <p>
              Our aspiration is bold: to build toward a 100X growth trajectory over the next five years by scaling four strategic business units as one integrated execution engine—GovTech, AI IT Services & Solutions, Products (Scalable IP & Platforms), and IT Consulting & Talent Deployment. This is not ambition for its own sake. The world is changing fast, and our customers, teams, and partners need a technology company that can modernize systems, operationalize AI, and deliver outcomes at speed—repeatedly and responsibly.
            </p>
          </div>
        </div>
      </section>

      {/* Why This Moment Matters */}
      <section className="container mx-auto max-w-5xl px-6 py-12">
        <div className="rounded-3xl p-8 sm:p-12 bg-navy-950/75 border border-white/10 backdrop-blur-xl space-y-6">
          <SectionHeading
            align="left"
            className="!mb-6"
            badge="Macro Shift"
            title="Why this moment"
            titleAccent="matters"
            subtitle="Across industries and geographies, we are witnessing a structural shift."
          />
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal">
            Across industries and geographies, we are witnessing a structural shift: automation is becoming default, AI is moving from experiments to enterprise operations, and public-sector modernization is accelerating under real pressure for transparency, compliance, and efficiency. In parallel, the talent model is being redesigned—organizations want agile, accountable delivery rather than slow, fragmented execution.
          </p>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal">
            InvenTech's strategy is built for this reality.
          </p>
          <div className="pt-6 border-t border-white/10">
            <h4 className="text-lg font-display font-bold text-white mb-2">Our operating belief</h4>
            <p className="text-sm text-gray-300 leading-relaxed">
              We believe scale is earned through delivered outcomes—working systems, measurable efficiency gains, secure operations, and solutions that can replicate across teams and regions. That is why our four SBUs are designed to reinforce one another:
            </p>
            <p className="text-sm text-gray-400 leading-relaxed italic mt-4">
              Together, these SBUs form one growth system: services that deliver outcomes today, and IP that multiplies outcomes tomorrow—supported by rigorous governance, security-by-design, and disciplined program execution.
            </p>
          </div>
        </div>
      </section>

      {/* Four Strategic Business Units (SBUs) */}
      <section className="container mx-auto max-w-7xl px-6 py-16">
        <SectionHeading
          badge="Growth Pillars"
          title="Four Strategic"
          titleAccent="Business Units"
          subtitle="To deliver on our vision, we have structured our operations around four strategic business units (SBUs), each designed to address specific market needs while contributing to a unified ecosystem of innovation:"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {businessUnits.map((unit, idx) => {
            const Icon = unit.icon;
            return (
              <div
                key={unit.title}
                className="rounded-2xl p-7 bg-navy-950/80 border border-white/10 hover:border-cyan-400/50 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 flex items-center justify-center group-hover:bg-cyan-400 group-hover:text-navy-950 transition-colors shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-400/20">
                      {unit.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-display font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                    {unit.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal">
                    {unit.desc}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-white/5 text-[10px] font-mono text-gray-500 uppercase">
                  SBU 0{idx + 1}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Stakeholder Commitments */}
      <section className="container mx-auto max-w-5xl px-6 py-16">
        <SectionHeading
          badge="Accountability"
          title="A message to our"
          titleAccent="stakeholders"
          subtitle="Our explicit commitments to the organizations, engineers, investors, and partners who place their trust in InvenTech."
        />

        <div className="space-y-6">
          {stakeholderMessages.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.to}
                className="rounded-2xl p-7 bg-navy-950/80 border border-white/10 hover:border-cyan-400/40 backdrop-blur-xl transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-display font-bold text-white">{item.to}</h4>
                </div>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal">
                  {item.message}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Innovation Roadmap: AI Now, Quantum Next */}
      <section className="container mx-auto max-w-5xl px-6 py-12">
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-navy-950 via-cyan-950/30 to-navy-950 border border-cyan-500/30 backdrop-blur-2xl">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold mb-2 block">
            Future Horizon
          </span>
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-4">
            Innovation roadmap - AI now, Quantum next
          </h3>
          <div className="space-y-4 text-sm sm:text-base text-gray-300 leading-relaxed font-normal">
            <p>
              Over the next five years, our focus is to industrialize AI-enabled delivery—securely, responsibly, and at scale—across government and enterprise use cases. We will deepen capabilities in automation, applied AI, agentic workflows, data engineering, and operational governance.
            </p>
            <p className="text-white font-semibold">
              At the same time, we are preparing for the next goalpost.
            </p>
            <p>
              Our Quantum Vision represents our forward strategic direction for the second half of this decade. As quantum technologies mature, they will influence security, optimization, simulation, and computation. We intend to build readiness early—through research-led partnerships, capability development, and practical pathways—so InvenTech is positioned ahead of the curve, not reacting to it.
            </p>
          </div>
        </div>
      </section>

      {/* Final Commitment Signoff */}
      <section className="container mx-auto max-w-5xl px-6 py-12">
        <div className="rounded-3xl p-8 sm:p-12 bg-navy-950/75 border border-white/10 backdrop-blur-xl space-y-6">
          <SectionHeading
            align="left"
            className="!mb-6"
            badge="Closing Note"
            title="The"
            titleAccent="commitment"
            subtitle=""
          />
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal">
            A growth chapter of this magnitude demands discipline and trust. We will hold ourselves to non-negotiables: execution excellence, measurable outcomes, security and compliance, responsible AI, and a culture that attracts serious builders.
          </p>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal">
            If you are a customer looking for a modernization partner, a professional looking to build at the frontier, an investor seeking scalable growth, or a partner ready to shape markets together—I invite you to join us in building InvenTech's next chapter.
          </p>
          <div className="pt-6 border-t border-white/10 flex items-center justify-between">
            <div>
              <div className="text-xl font-display font-bold text-white">Kempe Gowda</div>
              <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                CEO, InvenTech
              </div>
            </div>
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-600/30 flex items-center justify-center">
              <Cpu className="w-6 h-6 text-cyan-400" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
