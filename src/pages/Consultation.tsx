import WhyPartner from "../components/WhyPartner";
import {
  Cpu,
  Lightbulb,
  BarChart3,
  Workflow,
  Cloud,
  ShieldCheck,
  ShieldCheck as ShieldIcon,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

function randomInRange(min: number, max: number, decimals = 0): number {
  const v = min + Math.random() * (max - min);
  return decimals
    ? Math.round(v * Math.pow(10, decimals)) / Math.pow(10, decimals)
    : Math.round(v);
}

const KEY_OFFERINGS = [
  {
    icon: Cpu,
    titleWhite: "AI Transformation",
    titleGold: "Consulting",
    descBefore: "Reimagine operations with automation, ML, and ",
    descGold: "scalable AI adoption",
    descAfter: "",
  },
  {
    icon: Lightbulb,
    titleWhite: "Product & Innovation",
    titleGold: "Strategy",
    descBefore: "Turn ideas into ",
    descGold: "profitable, scalable",
    descAfter: " digital products",
  },
  {
    icon: BarChart3,
    titleWhite: "Data & Market",
    titleGold: "Intelligence",
    descBefore: "Deep analytics for customers, competitors, and ",
    descGold: "market opportunities",
    descAfter: ".",
  },
  {
    icon: Workflow,
    titleWhite: "Change Adoption &",
    titleGold: "Automation",
    descBefore: "AI-driven workflows to boost ",
    descGold: "efficiency and speed",
    descAfter: "",
  },
  {
    icon: Cloud,
    titleWhite: "Cloud + Infrastructure",
    titleGold: "Modernization",
    descBefore: "Secure, resilient, ",
    descGold: "future-ready platforms",
    descAfter: "",
  },
  {
    icon: ShieldCheck,
    titleWhite: "Governance, Risk &",
    titleGold: "Compliance with AI",
    descBefore: "Intelligent compliance automation for ",
    descGold: "enterprise trust",
    descAfter: "",
  },
];

const PROCESS_STEPS = [
  {
    title: "Discover & Diagnose",
    desc: "Understanding your current state and challenges",
  },
  {
    title: "Co-Innovate & Prototype",
    desc: "Collaborative solution design and rapid prototyping",
  },
  {
    title: "AI-Driven Implementation",
    desc: "Smart deployment with continuous optimization",
  },
  {
    title: "Scale & Optimize",
    desc: "Enterprise-wide rollout and performance tuning",
  },
];

export default function Consultation() {
  const reducedMotion = usePrefersReducedMotion();
  const proofRef = useRef<HTMLDivElement>(null);
  const offeringsRef = useRef<HTMLDivElement>(null);
  const offeringsGridRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [impact, setImpact] = useState({
    keonics: { efficiency: 65, faster: 3, accuracy: 99.5 },
    ksaad: { timeRed: 80, coverage: 95, compliance: 100 },
  });
  const [currentStep, setCurrentStep] = useState(0);
  const [ctaVisible, setCtaVisible] = useState(false);
  const [offeringsVisible, setOfferingsVisible] = useState(false);
  const [processVisible, setProcessVisible] = useState(false);

  useEffect(() => {
    const el = proofRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;

        const interval = setInterval(() => {
          setImpact({
            keonics: {
              efficiency: randomInRange(10, 99),
              faster: randomInRange(1, 10),
              accuracy: randomInRange(80, 100, 1),
            },
            ksaad: {
              timeRed: randomInRange(10, 99),
              coverage: randomInRange(10, 99),
              compliance: randomInRange(80, 100),
            },
          });
        }, 100);

        setTimeout(() => {
          clearInterval(interval);
          setImpact({
            keonics: { efficiency: 65, faster: 3, accuracy: 99.5 },
            ksaad: { timeRed: 80, coverage: 95, compliance: 100 },
          });
        }, 2000);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!processVisible) return;
    const id = setInterval(() => {
      setCurrentStep((prev) => (prev >= 3 ? 0 : prev + 1));
    }, 700);
    return () => clearInterval(id);
  }, [processVisible]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    const watch = (
      el: HTMLElement | null,
      setter: (v: boolean) => void,
      threshold = 0.18
    ) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setter(true);
        },
        { threshold }
      );
      observer.observe(el);
      observers.push(observer);
    };

    watch(ctaRef.current, setCtaVisible, 0.2);
    watch(offeringsRef.current, setOfferingsVisible, 0.15);
    watch(processRef.current, setProcessVisible, 0.2);

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  /* Offerings cards: drop and land */
  useEffect(() => {
    const grid = offeringsGridRef.current;
    if (!grid || !offeringsVisible) return;

    const cards = gsap.utils.toArray<HTMLElement>(
      grid.querySelectorAll(".consult-offer-card")
    );
    if (!cards.length) return;

    if (reducedMotion) {
      gsap.set(cards, { opacity: 1, y: 0, scale: 1 });
      return;
    }

    gsap.set(cards, { opacity: 0, y: -70, scale: 0.94 });

    const ctx = gsap.context(() => {
      const [first, ...rest] = cards;
      const tl = gsap.timeline();
      tl.to(first, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.55,
        ease: "bounce.out",
      });
      tl.to(
        rest,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: "bounce.out",
        },
        "-=0.1"
      );
    }, grid);

    return () => ctx.revert();
  }, [offeringsVisible, reducedMotion]);

  return (
    <div className="consult-page relative z-10 pb-8 md:pb-12">
      {/* Hero */}
      <section className="consult-hero relative overflow-hidden pt-24 md:pt-28 pb-14 md:pb-20">
        <div className="consult-hero-shade" aria-hidden />
        <div className="consult-hero-glow consult-hero-glow-a" aria-hidden />
        <div className="consult-hero-glow consult-hero-glow-b" aria-hidden />

        <div className="container mx-auto px-4 md:px-6 relative z-10 grid md:grid-cols-2 gap-10 md:gap-14 items-center">
          <div className="text-center md:text-left">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-white mb-5 md:mb-7 leading-tight">
              Engineer the Future.
              <br />
              Transform with{" "}
              <span className="hero-heading-gold">Intelligent Consulting.</span>
            </h1>
            <p className="text-lg md:text-xl text-stone-300 mb-7 md:mb-9 leading-relaxed max-w-xl mx-auto md:mx-0">
              We combine AI-driven foresight, product innovation, and strategy
              consulting to help enterprises build smarter, scalable, and
              future-ready business ecosystems.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 items-center md:items-start justify-center md:justify-start">
              <Link
                to="/contact"
                className="w-full sm:w-auto text-center inline-block btn-luxury px-8 py-3 font-bold transition-all"
              >
                Let's Transform Together
              </Link>
              <Link
                to="/portfolio"
                className="w-full sm:w-auto text-center inline-block btn-gold-border px-8 py-3 font-bold transition-all"
              >
                View Case Studies
              </Link>
            </div>
          </div>

          <div className="relative consult-hero-media">
            <span className="consult-hero-media-frame" aria-hidden />
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800"
              alt="Consulting Team"
              className="consult-hero-img"
            />
          </div>
        </div>
      </section>

      {/* Scrolling Banner */}
      <div className="consult-marquee py-5 overflow-hidden">
        <div className="animate-scroll-banner flex whitespace-nowrap">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 px-8">
              <span className="text-champagne text-sm font-medium tracking-wider">
                Powered by Responsible AI
              </span>
              <span className="text-white/30">•</span>
              <span className="text-champagne text-sm font-medium tracking-wider">
                Built for Scale
              </span>
              <span className="text-white/30">•</span>
              <span className="text-champagne text-sm font-medium tracking-wider">
                Security First
              </span>
              <span className="text-white/30">•</span>
              <span className="text-champagne text-sm font-medium tracking-wider">
                Future-Proof Engineering
              </span>
              <span className="text-white/30">•</span>
            </div>
          ))}
        </div>
      </div>

      <WhyPartner />

      {/* Consulting Services We Provide */}
      <section
        ref={offeringsRef}
        className="consult-offerings-section relative overflow-hidden py-14 md:py-20"
      >
        <div className="consult-offerings-shade" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-white text-center mb-10 md:mb-14">
            Consulting Services{" "}
            <span className="hero-heading-gold">We Provide</span>
          </h2>
          <div
            ref={offeringsGridRef}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {KEY_OFFERINGS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.titleWhite}
                  className="consult-offer-card services-provide-card p-8 text-left group relative overflow-hidden"
                >
                  <span className="services-provide-card-sheen" aria-hidden />
                  <div className="services-card-icon-wrapper mb-6 relative z-10">
                    <Icon className="w-6 h-6 text-champagne" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-3 relative z-10">
                    <span className="text-white">{item.titleWhite}</span>{" "}
                    <span className="services-card-title-gold">
                      {item.titleGold}
                    </span>
                  </h3>
                  <p className="text-sm text-stone-400 leading-relaxed relative z-10 group-hover:text-stone-300 transition-colors duration-300">
                    {item.descBefore}
                    <span className="services-card-desc-gold">{item.descGold}</span>
                    {item.descAfter}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Proof of Impact */}
      <section
        ref={proofRef}
        className="consult-proof-section relative overflow-hidden py-14 md:py-20"
      >
        <div className="consult-proof-shade" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-10 md:mb-14">
            Proof of{" "}
            <span className="hero-heading-gold">Impact</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8 w-full max-w-6xl mx-auto">
            <article className="consult-proof-card text-left group">
              <span className="consult-proof-sheen" aria-hidden />
              <div className="flex items-center gap-3 mb-5 relative z-10">
                <div className="consult-proof-icon">
                  <Zap className="text-champagne w-5 h-5" strokeWidth={1.5} />
                </div>
                <span className="font-bold text-white tracking-widest text-sm">
                  KEONICS
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-white mb-5 relative z-10">
                AI-Powered Training Ops Digitalization
              </h3>
              <div className="grid grid-cols-3 gap-3 md:gap-5 border-t border-white/10 pt-5 relative z-10">
                <div className="flex flex-col items-center text-center min-h-[4rem]">
                  <div className="text-2xl md:text-3xl font-bold text-champagne mb-1 tabular-nums">
                    {impact.keonics.efficiency}%
                  </div>
                  <div className="text-[10px] md:text-xs text-stone-400 uppercase tracking-wider">
                    Reduction in manual processing
                  </div>
                </div>
                <div className="flex flex-col items-center text-center min-h-[4rem]">
                  <div className="text-2xl md:text-3xl font-bold text-champagne mb-1 tabular-nums">
                    {impact.keonics.faster}x
                  </div>
                  <div className="text-[10px] md:text-xs text-stone-400 uppercase tracking-wider">
                    Decision speed improved
                  </div>
                </div>
                <div className="flex flex-col items-center text-center min-h-[4rem]">
                  <div className="text-2xl md:text-3xl font-bold text-champagne mb-1 tabular-nums">
                    {impact.keonics.accuracy}%
                  </div>
                  <div className="text-[10px] md:text-xs text-stone-400 uppercase tracking-wider">
                    Data Accuracy
                  </div>
                </div>
              </div>
            </article>

            <article className="consult-proof-card text-left group">
              <span className="consult-proof-sheen" aria-hidden />
              <div className="flex items-center gap-3 mb-5 relative z-10">
                <div className="consult-proof-icon">
                  <ShieldIcon
                    className="text-champagne w-5 h-5"
                    strokeWidth={1.5}
                  />
                </div>
                <span className="font-bold text-white tracking-widest text-sm">
                  KSAAD
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-white mb-5 relative z-10">
                Intelligent Audit Automation for Gov
              </h3>
              <div className="grid grid-cols-3 gap-3 md:gap-5 border-t border-white/10 pt-5 relative z-10">
                <div className="flex flex-col items-center text-center min-h-[4rem]">
                  <div className="text-2xl md:text-3xl font-bold text-champagne mb-1 tabular-nums">
                    {impact.ksaad.timeRed}%
                  </div>
                  <div className="text-[10px] md:text-xs text-stone-400 uppercase tracking-wider">
                    Time Reduction
                  </div>
                </div>
                <div className="flex flex-col items-center text-center min-h-[4rem]">
                  <div className="text-2xl md:text-3xl font-bold text-champagne mb-1 tabular-nums">
                    {impact.ksaad.coverage}%
                  </div>
                  <div className="text-[10px] md:text-xs text-stone-400 uppercase tracking-wider">
                    Accuracy improvement
                  </div>
                </div>
                <div className="flex flex-col items-center text-center min-h-[4rem]">
                  <div className="text-2xl md:text-3xl font-bold text-champagne mb-1 tabular-nums">
                    {impact.ksaad.compliance}%
                  </div>
                  <div className="text-[10px] md:text-xs text-stone-400 uppercase tracking-wider">
                    Compliance
                  </div>
                </div>
              </div>
            </article>
          </div>

          <div className="mt-10 md:mt-12">
            <Link
              to="/portfolio"
              className="inline-flex btn-luxury px-8 py-3.5 font-bold transition-all items-center gap-2 mx-auto group"
            >
              Explore Full Portfolio
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section
        ref={processRef}
        className="consult-process-section relative overflow-hidden py-14 md:py-20"
      >
        <div className="consult-process-shade" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-white mb-12 md:mb-16">
            Consulting Engagement{" "}
            <span className="hero-heading-gold">Process</span>
          </h2>

          <div className="consult-process-track relative flex flex-col md:flex-row justify-center gap-10 md:gap-0 items-start md:items-start">
            <div className="consult-process-line hidden md:block" aria-hidden>
              <div className="consult-process-line-base" />
              <div
                className="consult-process-line-progress"
                style={{
                  width:
                    currentStep === 0
                      ? "0%"
                      : currentStep === 1
                        ? "33.333%"
                        : currentStep === 2
                          ? "66.666%"
                          : "100%",
                }}
              />
              <div
                className={`consult-process-ball stepper-ball ${
                  currentStep === 0 ? "stepper-ball-snap" : ""
                }`}
                style={{
                  left:
                    currentStep === 0
                      ? "0%"
                      : currentStep === 1
                        ? "33.333%"
                        : currentStep === 2
                          ? "66.666%"
                          : "100%",
                }}
              />
            </div>

            {PROCESS_STEPS.map((step, i) => (
              <div
                key={step.title}
                className="flex flex-col items-center flex-1 relative z-10 group"
              >
                <div
                  className={`consult-process-step ${
                    i === currentStep ? "is-active" : ""
                  } ${currentStep > i ? "is-done" : ""}`}
                >
                  {i + 1}
                </div>
                <div
                  className={`min-h-[72px] w-full max-w-[200px] text-center transition-opacity duration-500 ${
                    currentStep >= i
                      ? "opacity-100"
                      : "opacity-0 pointer-events-none"
                  }`}
                >
                  <h3 className="font-display text-lg font-semibold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-stone-400">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        ref={ctaRef}
        className="consult-final-cta-section relative overflow-hidden py-10 md:py-16"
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
            <div className="relative z-10 px-6 py-10 md:px-16 md:py-16">
              <h2 className="font-display text-2xl md:text-4xl font-semibold text-white mb-3 md:mb-4 max-w-3xl mx-auto">
                Ready to Transform with{" "}
                <span className="hero-heading-gold">AI-Driven Strategy?</span>
              </h2>
              <p className="text-stone-400 text-sm md:text-base mb-7 md:mb-9 max-w-xl mx-auto">
                Let's accelerate your journey to a smarter future.
              </p>
              <Link
                to="/contact"
                className="inline-block btn-luxury px-8 py-3 font-semibold transition-all hover:scale-105"
              >
                Schedule a Strategy Call
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
