import {
  Rocket,
  Eye,
  Settings,
  Building2,
  Lightbulb,
  ArrowRight,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import gsap from "gsap";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const STATS = [
  { target: 15, label: "Years of Excellence", suffix: "+" },
  { target: 100, label: "Digital Transformations", suffix: "+" },
  { target: 25, label: "Industry Verticals", suffix: "+" },
  { target: 10, label: "Government Partnerships", suffix: "+" },
];

const MILESTONES = [
  {
    year: "2010",
    title: "Inception & Early Wins",
    desc: "Founded in Bangalore with a vision to deliver intelligent IT solutions.",
  },
  {
    year: "2014",
    title: "Global Expansion",
    desc: "Expanded into enterprise development and managed services.",
  },
  {
    year: "2018",
    title: "Platform Revolution",
    desc: "Opened offices in Hyderabad and the USA.",
  },
  {
    year: "2024",
    title: "AI Leadership",
    desc: "Introduced AI and automation-driven consulting solutions.",
  },
  {
    year: "Today",
    title: "Market Leader",
    desc: "Partnering with global enterprises to build the future with AI.",
    highlight: true,
  },
];

const WHY_ITEMS = [
  {
    icon: Settings,
    title: "AI-Infused Development",
    desc: "Empowering systems with predictive intelligence and automation.",
  },
  {
    icon: Building2,
    title: "Proven Industry Expertise",
    desc: "Decades of experience across GovTech, Healthcare, and Enterprise.",
  },
  {
    icon: Lightbulb,
    title: "Human-Centric Design",
    desc: "Designing intuitive experiences that bridge tech and usability.",
  },
  {
    icon: Rocket,
    title: "Trusted Delivery",
    desc: "Precision, transparency, and measurable business impact.",
  },
];

const LEADER_VALUES = [
  { icon: Rocket, label: "Innovation First", desc: "Leading with cutting-edge solutions" },
  { icon: Eye, label: "Transparency", desc: "Open communication and honest practices" },
  { icon: Users, label: "Collaboration", desc: "Partnership-driven approach" },
  { icon: ShieldCheck, label: "Ethical AI", desc: "Responsible technology development" },
];

const TESTIMONIALS = [
  {
    name: "Vadiraj Karanam",
    designation: "Senior Technology Consultant",
    quote:
      "Being part of Inventech aligns strongly with my professional values and passion for building meaningful, scalable solutions. The culture of trust, innovation, and technical excellence makes this a place where I truly feel I belong.",
    image: "/Vadiraj.png",
  },
  {
    name: "Raghavendra Murthy",
    designation: "VP Infra services",
    quote:
      "Our Infrastructure Services practice is focused on delivering secure, scalable, and resilient technology foundations that enable business continuity and growth.",
    image: "/Raghavendra%20Murthy%201.png",
  },
  {
    name: "Sanjay B. Jain",
    designation: "Strategist & Implementation Consultant",
    quote:
      "Inventech demonstrates strong technical depth combined with a clear new age execution mindset. The team consistently brings practical, scalable solutions while maintaining focus on quality and long-term value.",
    image: "",
  },
  {
    name: "Harsha Arali",
    designation: "General Manager",
    quote:
      "My journey from Sales Manager to GM within a decade at Inventech was tenacious. I've seen the company evolve with technology and innovation while maintaining its core values. Our leaders inspire — their support makes every challenge achievable.",
    image: "/harsha.png",
  },
];

export default function AboutUs() {
  const reducedMotion = usePrefersReducedMotion();
  const location = useLocation();
  const [heroVisible, setHeroVisible] = useState(true);
  const [storyVisible, setStoryVisible] = useState(false);
  const [visionVisible, setVisionVisible] = useState(false);
  const [timelineVisible, setTimelineVisible] = useState(false);
  const [whyVisible, setWhyVisible] = useState(false);
  const [leadersVisible, setLeadersVisible] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);
  const [statValues, setStatValues] = useState<number[]>([0, 0, 0, 0]);
  const [statsDone, setStatsDone] = useState(false);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  const storyRef = useRef<HTMLDivElement>(null);
  const visionRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const whyRef = useRef<HTMLDivElement>(null);
  const leadersRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const whyGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHeroVisible(true);
  }, []);

  useEffect(() => {
    setImageError(false);
  }, [testimonialIndex]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const watch = (
      el: HTMLElement | null,
      onIn: () => void,
      threshold = 0.12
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

    watch(storyRef.current, () => setStoryVisible(true));
    watch(visionRef.current, () => setVisionVisible(true));
    watch(timelineRef.current, () => setTimelineVisible(true), 0.08);
    watch(whyRef.current, () => setWhyVisible(true));
    watch(leadersRef.current, () => setLeadersVisible(true));
    watch(ctaRef.current, () => setCtaVisible(true), 0.2);

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    if (location.hash === "#meet-our-leaders") {
      const el = document.getElementById("meet-our-leaders");
      if (el) {
        const pos =
          el.getBoundingClientRect().top + window.pageYOffset - 100;
        setTimeout(() => window.scrollTo({ top: pos, behavior: "smooth" }), 100);
      }
    }
  }, [location.hash]);

  useEffect(() => {
    if (!storyVisible || statsDone) return;
    if (reducedMotion) {
      setStatValues(STATS.map((s) => s.target));
      setStatsDone(true);
      return;
    }
    const duration = 1600;
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setStatValues(STATS.map((s) => Math.floor(eased * s.target)));
      if (t < 1) raf = requestAnimationFrame(tick);
      else {
        setStatValues(STATS.map((s) => s.target));
        setStatsDone(true);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [storyVisible, statsDone, reducedMotion]);

  useEffect(() => {
    const grid = whyGridRef.current;
    if (!grid || !whyVisible) return;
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
  }, [whyVisible, reducedMotion]);

  const scrollToLeaders = (e: React.MouseEvent) => {
    if (location.pathname !== "/about") return;
    e.preventDefault();
    const el = document.getElementById("meet-our-leaders");
    if (!el) return;
    const pos = el.getBoundingClientRect().top + window.pageYOffset - 100;
    window.scrollTo({ top: pos, behavior: "smooth" });
  };

  const t = TESTIMONIALS[testimonialIndex];

  return (
    <div className="about-page relative z-10 pb-8 md:pb-10">
      {/* Hero */}
      <section className="about-hero relative overflow-hidden min-h-[58vh] md:min-h-[70vh] flex items-center px-6 pt-24 md:pt-28 pb-12">
        <div className="about-hero-shade" aria-hidden />
        <div className="about-hero-glow about-hero-glow-a" aria-hidden />
        <div className="about-hero-glow about-hero-glow-b" aria-hidden />

        <div className="container mx-auto relative z-10 grid md:grid-cols-2 gap-10 md:gap-14 items-center">
          <div
            className={`text-center md:text-left ${
              heroVisible ? "insight-hero-in" : "insight-hero-out"
            }`}
          >
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold text-white mb-5 leading-tight">
              15+ Years of Innovation, &{" "}
              <span className="hero-heading-gold">Impact.</span>
            </h1>
            <p className="text-base md:text-lg text-stone-300 mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
              From IT consulting to AI-driven transformation — we empower
              enterprises and governments to build intelligent, scalable, and
              future-ready solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <Link
                to="/contact#global-location"
                className="btn-gold-border px-7 py-3.5 text-sm font-bold text-center hover:scale-105 active:scale-95 transition-transform"
              >
                View Our Location
              </Link>
              <Link
                to="/about#meet-our-leaders"
                onClick={scrollToLeaders}
                className="btn-glass px-7 py-3.5 text-sm font-bold text-center hover:scale-105 active:scale-95 transition-transform"
              >
                Meet our Leaders
              </Link>
            </div>
          </div>
          <div
            className={`relative flex justify-center ${
              heroVisible ? "insight-hero-in delay" : "insight-hero-out"
            }`}
          >
            <div className="about-hero-media">
              <img
                src="/ai-software-v2.png"
                alt="Inventech innovation"
                className="w-full h-auto"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story + stats */}
      <section
        ref={storyRef}
        className="about-story-section relative overflow-hidden py-12 md:py-16"
      >
        <div className="about-section-shade" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-3">
            The Inventech{" "}
            <span className="hero-heading-gold">Story</span>
          </h2>
          <p className="text-stone-400 text-sm md:text-base max-w-2xl mx-auto mb-10 leading-relaxed">
            Since 2010, Inventech has been at the forefront of digital
            transformation — from early IT infrastructure to building modern
            AI-powered ecosystems that reimagine workflows and decision-making.
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5 max-w-5xl mx-auto">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`insight-stat-card ${
                  storyVisible ? "is-visible" : ""
                }`}
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <span className="insight-card-sheen" aria-hidden />
                <div className="relative z-10 text-3xl md:text-5xl font-bold text-champagne mb-2 tabular-nums">
                  {statValues[idx]}
                  {stat.suffix}
                </div>
                <div className="relative z-10 text-[11px] md:text-xs text-stone-400 uppercase tracking-wider font-semibold">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section
        ref={visionRef}
        className="about-vision-section relative overflow-hidden py-12 md:py-16"
      >
        <div className="about-section-shade-alt" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-5 md:gap-6">
            <article
              className={`insight-panel ${visionVisible ? "is-visible" : ""}`}
            >
              <span className="insight-card-sheen" aria-hidden />
              <div className="relative z-10">
                <h3 className="font-display text-xl md:text-2xl font-semibold text-white mb-4 flex items-center gap-3">
                  <span className="insight-icon-wrap">
                    <Eye className="w-5 h-5 text-champagne" />
                  </span>
                  Our Vision
                </h3>
                <p className="text-stone-300 text-sm md:text-base leading-relaxed mb-6">
                  To become a next-generation technology company that unifies
                  GovTech, AI services, product IP, and talent-led delivery into
                  one execution engine for digital modernization.
                </p>
                <div className="insight-panel-media">
                  <img src="/ourvision.png" alt="Our vision" loading="lazy" />
                </div>
              </div>
            </article>
            <article
              className={`insight-panel ${visionVisible ? "is-visible" : ""}`}
              style={{ transitionDelay: "100ms" }}
            >
              <span className="insight-card-sheen" aria-hidden />
              <div className="relative z-10">
                <h3 className="font-display text-xl md:text-2xl font-semibold text-white mb-4 flex items-center gap-3">
                  <span className="insight-icon-wrap">
                    <Rocket className="w-5 h-5 text-champagne" />
                  </span>
                  Our Mission
                </h3>
                <p className="text-stone-300 text-sm md:text-base leading-relaxed mb-6">
                  To help governments and enterprises modernize faster and
                  smarter by delivering AI-enabled solutions, productized
                  platforms, and deployment-ready teams—while building reusable
                  IP that scales across sectors.
                </p>
                <div className="insight-panel-media">
                  <img src="/mission.png" alt="Our mission" loading="lazy" />
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section
        ref={timelineRef}
        className="about-timeline-section relative overflow-hidden py-12 md:py-16"
      >
        <div className="about-section-shade" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-2">
              A Decade of{" "}
              <span className="hero-heading-gold">Innovation</span>
            </h2>
            <p className="text-stone-400 text-sm md:text-base">
              Milestones that shaped who we are today
            </p>
          </div>

          <div className="relative max-w-3xl mx-auto">
            <div className="about-timeline-line" aria-hidden />
            <ul className="space-y-5 md:space-y-6 list-none">
              {MILESTONES.map((m, idx) => (
                <li
                  key={m.year}
                  className={`about-timeline-item ${
                    timelineVisible ? "is-visible" : ""
                  } ${m.highlight ? "is-highlight" : ""}`}
                  style={{ transitionDelay: `${idx * 90}ms` }}
                >
                  <span className="about-timeline-dot" aria-hidden />
                  <article className="insight-card about-timeline-card">
                    <span className="insight-card-sheen" aria-hidden />
                    <div className="relative z-10">
                      <div className="text-champagne font-bold text-lg mb-1">
                        {m.year}
                      </div>
                      <h3 className="text-white font-semibold text-base mb-1.5">
                        {m.title}
                      </h3>
                      <p className="text-stone-400 text-sm leading-relaxed">
                        {m.desc}
                      </p>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Why Inventech */}
      <section
        ref={whyRef}
        className="about-why-section relative overflow-hidden py-12 md:py-16"
      >
        <div className="about-section-shade-alt" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-2">
            Why <span className="hero-heading-gold">Inventech?</span>
          </h2>
          <p className="text-stone-400 text-sm md:text-base mb-8 md:mb-10">
            Core strengths that set us apart in digital transformation
          </p>
          <div
            ref={whyGridRef}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5"
          >
            {WHY_ITEMS.map((item) => (
              <article key={item.title} className="insight-card text-left">
                <span className="insight-card-sheen" aria-hidden />
                <div className="relative z-10 p-5 md:p-6">
                  <div className="insight-icon-wrap mb-4">
                    <item.icon className="w-5 h-5 text-champagne" />
                  </div>
                  <h3 className="text-white font-semibold text-base mb-2">
                    {item.title}
                  </h3>
                  <p className="text-stone-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Leaders */}
      <section
        id="meet-our-leaders"
        ref={leadersRef}
        className="about-leaders-section relative overflow-hidden py-12 md:py-16 scroll-mt-24"
      >
        <div className="about-section-shade" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-2">
              Driven by Expertise.{" "}
              <span className="hero-heading-gold">United by Innovation.</span>
            </h2>
            <p className="text-stone-400 text-sm md:text-base">
              Meet the leaders who drive our mission forward
            </p>
          </div>

          <div
            className={`insight-panel max-w-4xl mx-auto ${
              leadersVisible ? "is-visible" : ""
            }`}
          >
            <span className="insight-card-sheen" aria-hidden />
            <div className="relative z-10 px-5 py-8 md:px-12 md:py-12">
              <div className="flex items-center justify-between mb-6">
                <button
                  type="button"
                  className="about-nav-btn"
                  aria-label="Previous"
                  onClick={() =>
                    setTestimonialIndex(
                      (i) => (i + TESTIMONIALS.length - 1) % TESTIMONIALS.length
                    )
                  }
                >
                  ←
                </button>
                <button
                  type="button"
                  className="about-nav-btn"
                  aria-label="Next"
                  onClick={() =>
                    setTestimonialIndex((i) => (i + 1) % TESTIMONIALS.length)
                  }
                >
                  →
                </button>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="about-leader-avatar mb-5">
                  {t.image && !imageError ? (
                    <img
                      src={t.image}
                      alt={t.name}
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    <span className="text-2xl font-bold text-champagne">
                      {t.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </span>
                  )}
                </div>
                <p className="text-stone-300 text-sm md:text-base leading-relaxed max-w-2xl mb-5 italic">
                  “{t.quote}”
                </p>
                <div className="text-white font-semibold text-lg">{t.name}</div>
                <div className="text-champagne text-sm font-medium mt-0.5">
                  {t.designation}
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10 pt-8 border-t border-white/10">
                {LEADER_VALUES.map((v) => (
                  <div key={v.label} className="text-center">
                    <div className="insight-icon-wrap mx-auto mb-2">
                      <v.icon className="w-4 h-4 text-champagne" />
                    </div>
                    <div className="text-xs text-white font-semibold mb-0.5">
                      {v.label}
                    </div>
                    <div className="text-[10px] text-stone-500">{v.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        ref={ctaRef}
        className="about-final-cta-section relative overflow-hidden py-10 md:py-14"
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
                Let's Build the{" "}
                <span className="hero-heading-gold">Future</span> Together
              </h2>
              <p className="text-stone-400 max-w-xl mx-auto mb-8 text-sm md:text-base">
                Partner with us to transform your digital vision into
                intelligent, scalable reality.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 btn-luxury px-10 py-3.5 text-base font-bold hover:scale-105 active:scale-95"
              >
                Start Your AI Journey
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
