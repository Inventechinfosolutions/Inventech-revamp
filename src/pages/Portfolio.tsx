import TrustedBy from "../components/TrustedBy";
import Awards from "../components/Awards";
import { Award, Star, ThumbsUp, Medal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const CASE_STUDIES = [
  {
    title: "KEONICS Marketplace Procurement",
    category: "KEONICS",
    desc: "AI-powered platform to centralize procurement for government operations.",
    stats: "75% less manual work",
    image: "/keonics-project.png",
    caseStudyPath: "/case-study/keonics",
  },
  {
    title: "Web-Based HR Management System",
    category: "IEBA",
    desc: "AI-enabled HR automation boosting accuracy and workforce intelligence.",
    stats: "60% efficiency boost",
    image: "/ieba-workforce-management-hub-card.png",
    caseStudyPath: null as string | null,
  },
  {
    title: "BDA Grievance Management Portal",
    category: "BDA",
    desc: "SOP-based grievance handling with workflows, SLA tracking, and audit trails.",
    stats: "Faster resolution",
    image: "/bda-grievance-portal.png",
    caseStudyPath: "/case-study/bda",
  },
  {
    title: "BDA CA Site Allotment Portal",
    category: "BDA",
    desc: "Digitised CA site tracking and transparent allotment workflows.",
    stats: "Transparent allotment",
    image: "/moments/cas-site-allotment-portal.png",
    caseStudyPath: null,
  },
  {
    title: "KSAAD Audit & Accounts Dashboard",
    category: "KSAAAD",
    desc: "Secure AI-enabled audit system that simplifies data management.",
    stats: "80% time reduction",
    image: "/ksaad-project.png",
    caseStudyPath: "/case-study/ksaad",
    imagePosition: "center 35%",
  },
  {
    title: "Startup Synergy Portal",
    category: "KITS",
    desc: "AI-powered hub for collaboration and growth across Karnataka startups.",
    stats: "500+ startups active",
    image: "/KITS Startup–Government Bridge.png",
    caseStudyPath: null as string | null,
  },
];

const METRICS = [
  { value: "4M+", label: "Citizens impacted through GovTech systems" },
  { value: "70%", label: "Operational efficiency improvement for clients" },
  { value: "15+", label: "AI-driven enterprise platforms built" },
  { value: "10+", label: "Years of trusted digital transformation" },
];

const PSU_CLIENTS = [
  "Department of Collegiate Education, Government of Karnataka",
  "Department of Telecommunications",
  "Department of Tourism, Karnataka",
  "CA.gov",
  "K-tech",
  "Advanced Centre for Integrated Water Resources Management",
  "Department of Youth Empowerment and Sports, Karnataka",
  "Karnataka School Examination and Assessment Board",
  "KEONICS",
  "Karnataka State Audit And Accounts Department",
];

export default function Portfolio() {
  const reducedMotion = usePrefersReducedMotion();
  const [heroVisible, setHeroVisible] = useState(true);
  const [caseStudiesVisible, setCaseStudiesVisible] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);
  const [metricsVisible, setMetricsVisible] = useState(false);
  const [clientsVisible, setClientsVisible] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const caseStudiesRef = useRef<HTMLDivElement>(null);
  const caseGridRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const clientsRef = useRef<HTMLDivElement>(null);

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
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) onIn();
        },
        { threshold, rootMargin: "0px 0px -40px 0px" }
      );
      observer.observe(el);
      observers.push(observer);
    };

    watch(caseStudiesRef.current, () => setCaseStudiesVisible(true), 0.08);
    watch(metricsRef.current, () => setMetricsVisible(true));
    watch(clientsRef.current, () => setClientsVisible(true));
    watch(ctaRef.current, () => setCtaVisible(true), 0.2);

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  /* Compact case cards: rise and land */
  useEffect(() => {
    const grid = caseGridRef.current;
    if (!grid || !caseStudiesVisible) return;

    const cards = gsap.utils.toArray<HTMLElement>(
      grid.querySelectorAll(".portfolio-case-card")
    );
    if (!cards.length) return;

    if (reducedMotion) {
      gsap.set(cards, { opacity: 1, y: 0, scale: 1 });
      return;
    }

    gsap.set(cards, { opacity: 0, y: 48, scale: 0.96 });

    const ctx = gsap.context(() => {
      gsap.to(cards, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        stagger: 0.07,
        ease: "power3.out",
      });
    }, grid);

    return () => ctx.revert();
  }, [caseStudiesVisible, reducedMotion]);

  /* Metrics cards */
  useEffect(() => {
    const section = metricsRef.current;
    if (!section || !metricsVisible) return;

    const cards = gsap.utils.toArray<HTMLElement>(
      section.querySelectorAll(".portfolio-metric-card")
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
    }, section);

    return () => ctx.revert();
  }, [metricsVisible, reducedMotion]);

  /* Client chips */
  useEffect(() => {
    const section = clientsRef.current;
    if (!section || !clientsVisible) return;

    const cards = gsap.utils.toArray<HTMLElement>(
      section.querySelectorAll(".portfolio-client-chip")
    );
    if (!cards.length) return;

    if (reducedMotion) {
      gsap.set(cards, { opacity: 1, y: 0 });
      return;
    }

    gsap.set(cards, { opacity: 0, y: 20 });
    const ctx = gsap.context(() => {
      gsap.to(cards, {
        opacity: 1,
        y: 0,
        duration: 0.35,
        stagger: 0.04,
        ease: "power2.out",
      });
    }, section);

    return () => ctx.revert();
  }, [clientsVisible, reducedMotion]);

  return (
    <div className="portfolio-page relative z-10 pb-8 md:pb-10">
      {/* Hero */}
      <section
        ref={heroRef}
        className="portfolio-hero relative overflow-hidden min-h-[58vh] md:min-h-[72vh] flex flex-col justify-center items-center text-center px-6 pt-24 md:pt-28"
      >
        <div className="portfolio-hero-shade" aria-hidden />
        <div className="portfolio-hero-glow portfolio-hero-glow-a" aria-hidden />
        <div className="portfolio-hero-glow portfolio-hero-glow-b" aria-hidden />

        <div className="relative z-10 max-w-5xl mx-auto">
          <h1
            className={`font-display text-4xl md:text-6xl lg:text-7xl font-semibold text-white mb-5 leading-tight ${
              heroVisible
                ? "portfolio-hero-title-visible"
                : "portfolio-hero-title-hidden"
            }`}
          >
            Where Innovation Becomes
            <br />
            <span className="hero-heading-gold">Intelligent Reality</span>
          </h1>
          <p
            className={`text-base md:text-xl text-stone-300 max-w-3xl mx-auto mb-8 ${
              heroVisible
                ? "portfolio-hero-desc-visible"
                : "portfolio-hero-desc-hidden"
            }`}
          >
            Explore how we build smarter digital ecosystems using AI,
            automation, and engineering excellence that drive measurable
            business outcomes.
          </p>
          <div
            className={`flex justify-center ${
              heroVisible
                ? "portfolio-hero-buttons-visible"
                : "portfolio-hero-buttons-hidden"
            }`}
          >
            <Link
              to="/contact#contact-form"
              className="inline-block btn-gold-border px-8 py-3.5 text-base font-bold transition-all hover:scale-105 active:scale-95"
            >
              Work With Us
            </Link>
          </div>
        </div>
      </section>

      {/* Smart Case Studies — compact cards */}
      <section
        ref={caseStudiesRef}
        id="case-studies"
        className="portfolio-cases-section relative overflow-hidden py-12 md:py-16"
      >
        <div className="portfolio-cases-shade" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-2">
              Smart{" "}
              <span className="hero-heading-gold">Case Studies</span>
            </h2>
            <p className="text-stone-400 text-sm md:text-base">
              AI-powered solutions delivering measurable results.
            </p>
          </div>

          <div
            ref={caseGridRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 md:gap-4 max-w-6xl mx-auto"
          >
            {CASE_STUDIES.map((study) => {
              const card = (
                <article className="portfolio-case-card group">
                  <span className="portfolio-case-sheen" aria-hidden />
                  <div className="portfolio-case-media">
                    <img
                      src={study.image}
                      alt={study.title}
                      className="portfolio-case-img"
                      loading="lazy"
                      style={{
                        objectPosition: study.imagePosition ?? "center center",
                      }}
                    />
                    <span className="portfolio-case-tag">{study.category}</span>
                  </div>
                  <div className="portfolio-case-body">
                    <h3 className="font-display text-base md:text-lg font-semibold text-white mb-1.5 leading-snug group-hover:text-[#f0e2c4] transition-colors">
                      {study.title}
                    </h3>
                    <p className="text-xs md:text-sm text-stone-400 leading-relaxed mb-3 line-clamp-2">
                      {study.desc}
                    </p>
                    <span className="portfolio-case-stat">{study.stats}</span>
                  </div>
                </article>
              );

              return study.caseStudyPath ? (
                <Link
                  key={study.title}
                  to={study.caseStudyPath}
                  className="block h-full"
                >
                  {card}
                </Link>
              ) : (
                <div key={study.title} className="block h-full">
                  {card}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Proof Through Metrics */}
      <section
        ref={metricsRef}
        className="portfolio-metrics-section relative overflow-hidden py-12 md:py-16"
      >
        <div className="portfolio-metrics-shade" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-2">
            Proof Through{" "}
            <span className="hero-heading-gold">Metrics</span>
          </h2>
          <p className="text-stone-400 text-sm md:text-base mb-8 md:mb-10">
            Measurable impact across digital transformation projects
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 max-w-6xl mx-auto">
            {METRICS.map((metric) => (
              <div key={metric.value} className="portfolio-metric-card">
                <span className="portfolio-metric-sheen" aria-hidden />
                <div className="relative z-10 text-3xl md:text-4xl font-bold text-champagne mb-2">
                  {metric.value}
                </div>
                <div className="relative z-10 text-stone-400 text-xs md:text-sm leading-snug">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TrustedBy />

      {/* Our PSU Clients */}
      <section
        ref={clientsRef}
        className="portfolio-clients-section relative overflow-hidden py-10 md:py-14"
      >
        <div className="portfolio-clients-shade" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <h3 className="font-display text-xl md:text-2xl font-semibold text-white text-center mb-7 md:mb-9">
            Our{" "}
            <span className="hero-heading-gold">PSU Clients</span>
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-5xl mx-auto list-none">
            {PSU_CLIENTS.map((name, idx) => (
              <li key={name} className="portfolio-client-chip">
                <span className="portfolio-client-num">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-stone-300 text-xs md:text-sm leading-snug">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Awards
        items={[
          { Icon: Medal, text: "ISO Certified" },
          { Icon: Award, text: "CMMI Certified" },
          { Icon: ThumbsUp, text: "Top Performer Award" },
          { Icon: Star, text: "Star Partner Recognition" },
        ]}
      />

      {/* CTA */}
      <section
        ref={ctaRef}
        className="portfolio-final-cta-section relative overflow-hidden py-10 md:py-14"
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
                Let's Build the Next
                <br />
                <span className="hero-heading-gold">Case Study</span> Together
              </h2>
              <p className="text-stone-400 max-w-xl mx-auto mb-8 text-sm md:text-base leading-relaxed">
                Ready to transform your business with intelligent solutions?
                Let's create something extraordinary.
              </p>
              <Link
                to="/contact"
                className="inline-block btn-luxury px-10 py-3.5 text-base font-bold hover:scale-105 active:scale-95"
              >
                Start Your Project
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
