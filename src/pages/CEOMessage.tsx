import { Briefcase, Cpu, Cloud, Landmark } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const BUSINESS_UNITS = [
  {
    icon: Landmark,
    title: "GovTech",
    desc: "Secure, compliant modernization for government and regulated ecosystems—where trust and accountability are non-negotiable.",
  },
  {
    icon: Cpu,
    title: "AI IT Services & Solutions",
    desc: "Practical AI enablement—automation, analytics, AI integration, and operational workflows that improve productivity and decision-making.",
  },
  {
    icon: Cloud,
    title: "Products (Scalable IP & Platforms)",
    desc: "Reusable IP that converts delivery excellence into platforms, accelerators, and productized offerings that scale beyond one-off projects.",
  },
  {
    icon: Briefcase,
    title: "IT Consulting & Talent Deployment",
    desc: "Execution velocity—deployment-ready expertise that accelerates delivery, adoption, and continuity.",
  },
];

const STAKEHOLDERS = [
  {
    to: "To our customers",
    message:
      "You should expect clarity, speed, and accountability. We will reduce complexity—not add to it. Our promise is simple: measurable outcomes, secure implementations, and delivery models that scale with your needs.",
  },
  {
    to: "To our employees and future talent",
    message:
      "This is a builder's journey. We are creating a culture where high standards are supported by strong systems—clear ownership, repeatable playbooks, continuous learning, and global exposure.",
  },
  {
    to: "To our investors",
    message:
      "We are building an aggressive-growth company with a long horizon—grounded in scalable economics: recurring services, repeatable delivery, and IP-led products that compound value over time.",
  },
  {
    to: "To our partners",
    message:
      "The next decade will be shaped by ecosystems. We are committed to transparent collaboration—co-selling, co-delivery, platform partnerships, and shared execution standards.",
  },
];

export default function CEOMessage() {
  const reducedMotion = usePrefersReducedMotion();
  const [heroVisible, setHeroVisible] = useState(true);
  const [introVisible, setIntroVisible] = useState(false);
  const [strategyVisible, setStrategyVisible] = useState(false);
  const [unitsVisible, setUnitsVisible] = useState(false);
  const [stakeholdersVisible, setStakeholdersVisible] = useState(false);
  const [roadmapVisible, setRoadmapVisible] = useState(false);
  const [commitmentVisible, setCommitmentVisible] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);

  const introRef = useRef<HTMLDivElement>(null);
  const strategyRef = useRef<HTMLDivElement>(null);
  const unitsRef = useRef<HTMLDivElement>(null);
  const unitsGridRef = useRef<HTMLDivElement>(null);
  const stakeholdersRef = useRef<HTMLDivElement>(null);
  const roadmapRef = useRef<HTMLDivElement>(null);
  const commitmentRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHeroVisible(true);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const watch = (
      el: HTMLElement | null,
      onIn: () => void,
      threshold = 0.15
    ) => {
      if (!el) return;
      const o = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) onIn();
        },
        { threshold, rootMargin: "0px 0px -40px 0px" }
      );
      o.observe(el);
      observers.push(o);
    };

    watch(introRef.current, () => setIntroVisible(true));
    watch(strategyRef.current, () => setStrategyVisible(true));
    watch(unitsRef.current, () => setUnitsVisible(true));
    watch(stakeholdersRef.current, () => setStakeholdersVisible(true));
    watch(roadmapRef.current, () => setRoadmapVisible(true));
    watch(commitmentRef.current, () => setCommitmentVisible(true));
    watch(ctaRef.current, () => setCtaVisible(true), 0.2);

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    const grid = unitsGridRef.current;
    if (!grid || !unitsVisible) return;
    const cards = gsap.utils.toArray<HTMLElement>(
      grid.querySelectorAll(".insight-card")
    );
    if (!cards.length) return;
    if (reducedMotion) {
      gsap.set(cards, { opacity: 1, y: 0 });
      return;
    }
    gsap.set(cards, { opacity: 0, y: 36 });
    const ctx = gsap.context(() => {
      gsap.to(cards, {
        opacity: 1,
        y: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: "power2.out",
      });
    }, grid);
    return () => ctx.revert();
  }, [unitsVisible, reducedMotion]);

  return (
    <div className="ceo-page relative z-10 pb-8 md:pb-10">
      {/* Hero */}
      <section className="ceo-hero relative overflow-hidden min-h-[58vh] md:min-h-[70vh] flex items-center px-6 pt-24 md:pt-28 pb-12">
        <div className="ceo-hero-shade" aria-hidden />
        <div className="ceo-hero-glow ceo-hero-glow-a" aria-hidden />
        <div className="ceo-hero-glow ceo-hero-glow-b" aria-hidden />

        <div className="container mx-auto relative z-10 grid md:grid-cols-2 gap-10 md:gap-14 items-center">
          <div
            className={`text-center md:text-left ${
              heroVisible ? "insight-hero-in" : "insight-hero-out"
            }`}
          >
            <p className="text-[11px] uppercase tracking-[0.2em] text-champagne font-semibold mb-4">
              Leadership
            </p>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold text-white mb-5 leading-tight">
              A Message from{" "}
              <span className="hero-heading-gold">Our CEO</span>
            </h1>
            <p className="text-base md:text-lg text-stone-300 italic max-w-xl mx-auto md:mx-0 leading-relaxed">
              “Vision, strategy, and commitment for Inventech's next decade of
              growth.”
            </p>
          </div>
          <div
            className={`flex justify-center ${
              heroVisible ? "insight-hero-in delay" : "insight-hero-out"
            }`}
          >
            <div className="ceo-portrait">
              <img
                src="/ceo-new.png"
                alt="Kempe Gowda, Founder and CEO"
                style={{ objectPosition: "center 28%" }}
              />
              <div className="ceo-portrait-meta">
                <div className="text-white font-semibold">Kempe Gowda</div>
                <div className="text-champagne text-xs">Founder & CEO</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section
        ref={introRef}
        className="ceo-intro-section relative overflow-hidden py-12 md:py-16"
      >
        <div className="about-section-shade" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-3xl">
          <div
            className={`space-y-6 text-stone-300 text-base md:text-lg leading-relaxed ${
              introVisible ? "insight-fade-in" : "insight-fade-out"
            }`}
          >
            <p>
              Inventech is entering a defining stage—one that will set the tone
              for a new decade of growth, resilience, and global impact.
            </p>
            <p>
              Our aspiration is bold: to build toward a{" "}
              <span className="text-champagne font-semibold">100X growth</span>{" "}
              trajectory over the next five years by scaling four strategic
              business units as one integrated execution engine—GovTech, AI IT
              Services & Solutions, Products, and IT Consulting & Talent
              Deployment.
            </p>
          </div>
        </div>
      </section>

      {/* Strategy */}
      <section
        ref={strategyRef}
        className="ceo-strategy-section relative overflow-hidden py-12 md:py-16"
      >
        <div className="about-section-shade-alt" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-4xl">
          <article
            className={`insight-panel ${strategyVisible ? "is-visible" : ""}`}
          >
            <span className="insight-card-sheen" aria-hidden />
            <div className="relative z-10 p-6 md:p-10 space-y-8">
              <div>
                <h2 className="font-display text-2xl md:text-3xl font-semibold text-white mb-4">
                  Why this moment{" "}
                  <span className="hero-heading-gold">matters</span>
                </h2>
                <p className="text-stone-300 text-sm md:text-base leading-relaxed">
                  Across industries, automation is becoming default, AI is
                  moving from experiments to enterprise operations, and
                  public-sector modernization is accelerating. Inventech's
                  strategy is built for this reality.
                </p>
              </div>
              <div className="pt-6 border-t border-white/10">
                <h3 className="font-display text-xl md:text-2xl font-semibold text-white mb-3">
                  Our operating belief
                </h3>
                <p className="text-stone-300 text-sm md:text-base leading-relaxed mb-4">
                  We believe scale is earned through delivered outcomes—working
                  systems, measurable efficiency gains, secure operations, and
                  solutions that can replicate across teams and regions.
                </p>
                <p className="text-stone-400 text-sm italic leading-relaxed">
                  Together, these SBUs form one growth system: services that
                  deliver outcomes today, and IP that multiplies outcomes
                  tomorrow.
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Units */}
      <section
        ref={unitsRef}
        className="ceo-units-section relative overflow-hidden py-12 md:py-16"
      >
        <div className="about-section-shade" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-2">
              Four Strategic{" "}
              <span className="hero-heading-gold">Business Units</span>
            </h2>
            <p className="text-stone-400 text-sm md:text-base max-w-2xl mx-auto">
              Each designed to address specific market needs while contributing
              to a unified ecosystem of innovation.
            </p>
          </div>
          <div
            ref={unitsGridRef}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5"
          >
            {BUSINESS_UNITS.map((unit) => (
              <article key={unit.title} className="insight-card">
                <span className="insight-card-sheen" aria-hidden />
                <div className="relative z-10 p-5 md:p-6">
                  <div className="insight-icon-wrap mb-4">
                    <unit.icon className="w-5 h-5 text-champagne" />
                  </div>
                  <h3 className="text-white font-semibold text-base mb-2 leading-snug">
                    {unit.title}
                  </h3>
                  <p className="text-stone-400 text-sm leading-relaxed">
                    {unit.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Stakeholders */}
      <section
        ref={stakeholdersRef}
        className="ceo-stakeholders-section relative overflow-hidden py-12 md:py-16"
      >
        <div className="about-section-shade-alt" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-3xl">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-8 text-center">
            A Message to Our{" "}
            <span className="hero-heading-gold">Stakeholders</span>
          </h2>
          <div className="space-y-4">
            {STAKEHOLDERS.map((item, idx) => (
              <article
                key={item.to}
                className={`ceo-stake-card ${
                  stakeholdersVisible ? "is-visible" : ""
                }`}
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <h3 className="text-champagne font-semibold text-sm md:text-base mb-2">
                  {item.to}
                </h3>
                <p className="text-stone-300 text-sm leading-relaxed">
                  {item.message}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section
        ref={roadmapRef}
        className="ceo-roadmap-section relative overflow-hidden py-12 md:py-16"
      >
        <div className="about-section-shade" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-3xl">
          <div
            className={`${roadmapVisible ? "insight-fade-in" : "insight-fade-out"}`}
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-6">
              Innovation Roadmap —{" "}
              <span className="hero-heading-gold">AI now, Quantum next</span>
            </h2>
            <div className="space-y-5 text-stone-300 text-sm md:text-base leading-relaxed">
              <p>
                Over the next five years, our focus is to industrialize
                AI-enabled delivery—securely, responsibly, and at scale—across
                government and enterprise use cases.
              </p>
              <p className="text-white font-semibold">
                At the same time, we are preparing for the next goalpost.
              </p>
              <p>
                Our Quantum Vision represents our forward strategic direction
                for the second half of this decade—building readiness early so
                Inventech is positioned ahead of the curve, not reacting to it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section
        ref={commitmentRef}
        className="ceo-commitment-section relative overflow-hidden py-12 md:py-16"
      >
        <div className="about-section-shade-alt" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-3xl">
          <article
            className={`insight-panel ${commitmentVisible ? "is-visible" : ""}`}
          >
            <span className="insight-card-sheen" aria-hidden />
            <div className="relative z-10 p-6 md:p-10">
              <h2 className="font-display text-2xl md:text-3xl font-semibold text-white mb-4">
                The <span className="hero-heading-gold">Commitment</span>
              </h2>
              <p className="text-stone-300 text-sm md:text-base leading-relaxed mb-4">
                A growth chapter of this magnitude demands discipline and trust.
                We will hold ourselves to non-negotiables: execution excellence,
                measurable outcomes, security and compliance, responsible AI,
                and a culture that attracts serious builders.
              </p>
              <p className="text-stone-300 text-sm md:text-base leading-relaxed mb-8">
                If you are a customer, professional, investor, or partner ready
                to shape markets together—I invite you to join us in building
                Inventech's next chapter.
              </p>
              <div className="flex items-center justify-between border-t border-white/10 pt-6">
                <div>
                  <div className="text-white font-bold text-lg">
                    Kempe Gowda
                  </div>
                  <div className="text-stone-400 text-sm">CEO, Inventech</div>
                </div>
                <div className="insight-icon-wrap">
                  <Cpu className="w-5 h-5 text-champagne" />
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* CTA */}
      <section
        ref={ctaRef}
        className="ceo-final-cta-section relative overflow-hidden py-10 md:py-14"
      >
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div
            className={`services-final-cta-card relative overflow-hidden text-center ${
              ctaVisible ? "is-visible" : ""
            }`}
          >
            <span className="services-final-cta-sheen" aria-hidden />
            <span
              className="services-final-cta-glow services-final-cta-glow-a"
              aria-hidden
            />
            <span
              className="services-final-cta-glow services-final-cta-glow-b"
              aria-hidden
            />
            <div className="relative z-10 px-6 py-10 md:px-14 md:py-14">
              <h2 className="font-display text-3xl md:text-5xl font-semibold text-white mb-4">
                Ready to Build the{" "}
                <span className="hero-heading-gold">Next Chapter</span>?
              </h2>
              <p className="text-stone-400 max-w-xl mx-auto mb-8 text-sm md:text-base">
                Partner with Inventech for modernization, AI, and scalable
                delivery.
              </p>
              <Link
                to="/contact"
                className="inline-block btn-luxury px-10 py-3.5 text-base font-bold hover:scale-105 active:scale-95"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
