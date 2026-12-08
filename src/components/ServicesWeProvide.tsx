import { Cpu, Code, Palette, BarChart3, Shield, Cloud } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

gsap.registerPlugin(MotionPathPlugin, ScrollTrigger);

const services = [
  {
    icon: Cpu,
    titleWhite: "AI &",
    titleGold: "Emerging Tech",
    descBefore: "Machine learning, automation, and ",
    descGold: "cutting-edge AI",
    descAfter: " solutions for business transformation.",
  },
  {
    icon: Code,
    titleWhite: "Software",
    titleGold: "Development",
    descBefore: "Custom web and mobile applications built with ",
    descGold: "modern frameworks",
    descAfter: " and best practices.",
  },
  {
    icon: Palette,
    titleWhite: "UI/UX",
    titleGold: "Design",
    descBefore: "User-centered design solutions that ",
    descGold: "enhance engagement",
    descAfter: " and drive conversions.",
  },
  {
    icon: BarChart3,
    titleWhite: "Data",
    titleGold: "Analytics",
    descBefore: "Transform raw data into ",
    descGold: "actionable insights",
    descAfter: " with advanced analytics and visualization.",
  },
  {
    icon: Shield,
    titleWhite: "Cyber",
    titleGold: "Security",
    descBefore: "Comprehensive security solutions to protect your ",
    descGold: "digital assets",
    descAfter: " and data.",
  },
  {
    icon: Cloud,
    titleWhite: "IT Outsourcing &",
    titleGold: "Cloud",
    descBefore: "Scalable cloud infrastructure and ",
    descGold: "managed IT services",
    descAfter: " for business continuity.",
  },
];

const STAR_COUNT = 14;

function GoldenRocket({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      width="44"
      height="44"
      aria-hidden
    >
      <defs>
        <linearGradient id="rocket-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff4d8" />
          <stop offset="45%" stopColor="#e2c48a" />
          <stop offset="100%" stopColor="#b8924f" />
        </linearGradient>
        <linearGradient id="rocket-flame" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#ffe6a8" />
          <stop offset="55%" stopColor="#f0a35a" />
          <stop offset="100%" stopColor="#e45a2b" />
        </linearGradient>
      </defs>
      <path
        d="M18 38 L10 50 L22 44 Z"
        fill="url(#rocket-gold)"
        opacity="0.9"
      />
      <path
        d="M46 38 L54 50 L42 44 Z"
        fill="url(#rocket-gold)"
        opacity="0.9"
      />
      <path
        d="M32 4 C24 14 22 28 22 40 L22 46 C22 50 26 52 32 52 C38 52 42 50 42 46 L42 40 C42 28 40 14 32 4 Z"
        fill="url(#rocket-gold)"
      />
      <circle cx="32" cy="26" r="5.5" fill="#1a1510" opacity="0.55" />
      <circle cx="32" cy="26" r="3.2" fill="#f7e7c0" opacity="0.85" />
      <path
        className="services-rocket__flame"
        d="M27 52 C28 58 30 62 32 64 C34 62 36 58 37 52 C35 54 33 54 32 52 C31 54 29 54 27 52 Z"
        fill="url(#rocket-flame)"
      />
    </svg>
  );
}

/** Open path: arcs around the title, then lands at center under the subcopy. */
const ROCKET_PATH =
  "M 110 210 C 160 70, 320 18, 500 42 C 700 70, 880 95, 940 190 C 980 255, 900 300, 740 318 C 640 328, 560 334, 500 340";

type FanPose = { x: number; y: number; rotation: number; scale: number };

/**
 * Measure each card’s grid slot, then compute transform that stacks them
 * in a radial fan at the grid center (screenshot 1 → screenshot 2).
 */
function measureFanPoses(
  grid: HTMLElement,
  cardEls: HTMLElement[]
): FanPose[] {
  const gridRect = grid.getBoundingClientRect();
  const cx = gridRect.left + gridRect.width / 2;
  const cy = gridRect.top + Math.min(gridRect.height * 0.42, 220);
  const n = cardEls.length;
  const scale = window.innerWidth < 768 ? 0.52 : 0.66;

  return cardEls.map((card, i) => {
    // Read true grid slot without wiping GSAP mid-scrub
    const prev = card.style.transform;
    card.style.transform = "none";
    const r = card.getBoundingClientRect();
    card.style.transform = prev;

    const finalCx = r.left + r.width / 2;
    const finalCy = r.top + r.height / 2;
    return {
      x: cx - finalCx,
      y: cy - finalCy,
      rotation: (360 / n) * i,
      scale,
    };
  });
}

export default function ServicesWeProvide() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const rocketRef = useRef<HTMLDivElement>(null);
  const starsLayerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const path = pathRef.current;
    const rocket = rocketRef.current;
    const starsLayer = starsLayerRef.current;
    const cards = cardsRef.current;
    if (!section || !track || !path || !rocket || !starsLayer || !cards) return;

    const cardEls = gsap.utils.toArray<HTMLElement>(
      cards.querySelectorAll(".services-provide-card")
    );

    if (reduced) {
      gsap.set(rocket, { opacity: 0 });
      gsap.set(cardEls, { clearProps: "all" });
      return;
    }

    gsap.set(path, { opacity: 0, visibility: "hidden" });
    gsap.set(rocket, { opacity: 0, scale: 0.55 });

    let fanPoses = measureFanPoses(cards, cardEls);
    cardEls.forEach((card, i) => {
      gsap.set(card, {
        ...fanPoses[i],
        opacity: 0,
        transformOrigin: "50% 50%",
        force3D: true,
      });
    });

    let lastSpawn = 0;
    const spawnStar = () => {
      const now = performance.now();
      if (now - lastSpawn < 42) return;
      lastSpawn = now;

      const stage = rocket.parentElement;
      if (!stage) return;
      const rr = rocket.getBoundingClientRect();
      const sr = stage.getBoundingClientRect();
      if (rr.width === 0) return;

      const star = document.createElement("span");
      star.className = "services-rocket-star";
      star.setAttribute("aria-hidden", "true");
      const x = rr.left + rr.width * 0.5 - sr.left + gsap.utils.random(-6, 6);
      const y = rr.top + rr.height * 0.72 - sr.top + gsap.utils.random(-4, 4);
      star.style.left = `${x}px`;
      star.style.top = `${y}px`;
      starsLayer.appendChild(star);

      gsap.set(star, {
        width: gsap.utils.random(3, 7),
        height: gsap.utils.random(3, 7),
        rotate: gsap.utils.random(0, 45),
      });
      gsap.to(star, {
        opacity: 0,
        x: gsap.utils.random(-28, 28),
        y: gsap.utils.random(18, 48),
        scale: 0,
        duration: gsap.utils.random(0.45, 0.85),
        ease: "power2.out",
        onComplete: () => star.remove(),
      });
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          invalidateOnRefresh: true,
          onRefreshInit: () => {
            fanPoses = measureFanPoses(cards, cardEls);
          },
        },
      });

      // Rocket appear + fly
      tl.to(
        rocket,
        {
          opacity: 1,
          scale: 1,
          ease: "power2.out",
          duration: 0.08,
        },
        0.02
      );

      tl.to(
        rocket,
        {
          ease: "none",
          duration: 0.55,
          motionPath: {
            path,
            align: path,
            alignOrigin: [0.5, 0.5],
            autoRotate: 90,
            start: 0,
            end: 1,
          },
          onUpdate: spawnStar,
        },
        0.05
      );

      tl.to(
        rocket,
        {
          scale: 0.85,
          opacity: 0,
          ease: "power2.in",
          duration: 0.1,
        },
        0.58
      );

      // Cards appear already in radial fan at center
      tl.to(
        cardEls,
        {
          opacity: 1,
          duration: 0.08,
          stagger: 0.015,
          ease: "power1.out",
        },
        0.5
      );

      // Fan → row/grid landing (rotate + spread into slots)
      tl.fromTo(
        cardEls,
        {
          x: (i: number) => fanPoses[i]?.x ?? 0,
          y: (i: number) => fanPoses[i]?.y ?? 0,
          rotation: (i: number) => fanPoses[i]?.rotation ?? 0,
          scale: (i: number) => fanPoses[i]?.scale ?? 0.66,
        },
        {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1,
          duration: 0.42,
          stagger: 0.03,
          ease: "power2.inOut",
        },
        0.58
      );
    }, section);

    const refresh = () => ScrollTrigger.refresh();
    const t = window.setTimeout(refresh, 160);
    window.addEventListener("load", refresh);

    return () => {
      window.clearTimeout(t);
      window.removeEventListener("load", refresh);
      starsLayer.replaceChildren();
      ctx.revert();
    };
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      className="services-provide-section container mx-auto px-6"
    >
      <div ref={trackRef} className="services-provide-track">
        <div className="services-provide-sticky">
          <div className="services-provide-stage relative mb-8 md:mb-10">
            <div className="services-provide-heading text-center relative z-[2]">
              <h2 className="section-heading services-provide-title mb-3">
                <span className="text-white">Services</span>{" "}
                <span className="services-provide-title-gold">We Provide</span>
              </h2>
              <p className="section-sub services-provide-sub max-w-2xl mx-auto">
                Comprehensive technology solutions for{" "}
                <span className="services-provide-sub-gold">modern businesses</span>
              </p>
            </div>

            <div className="services-rocket-stage" aria-hidden>
              <svg
                className="services-rocket-path-svg"
                viewBox="0 0 1000 380"
                preserveAspectRatio="xMidYMid meet"
              >
                <path
                  ref={pathRef}
                  className="services-rocket-path"
                  d={ROCKET_PATH}
                  fill="none"
                />
              </svg>

              <div ref={starsLayerRef} className="services-rocket-stars-layer" />

              <div ref={rocketRef} className="services-rocket">
                <div className="services-rocket-emitter">
                  {Array.from({ length: STAR_COUNT }, (_, i) => (
                    <span
                      key={i}
                      className="services-rocket-star-css"
                      style={{
                        ["--i" as string]: i,
                        ["--delay" as string]: `${(i * 0.08).toFixed(2)}s`,
                        ["--x" as string]: `${((i % 5) - 2) * 5}px`,
                      }}
                    />
                  ))}
                </div>
                <GoldenRocket />
              </div>
            </div>
          </div>

          <div
            ref={cardsRef}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 services-provide-grid"
          >
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={`${service.titleWhite}-${service.titleGold}`}
                  className="services-provide-card p-8 text-left group relative overflow-hidden"
                >
                  <span className="services-provide-card-sheen" aria-hidden />
                  <span className="services-provide-card-corner" aria-hidden />
                  <div className="services-card-icon-wrapper mb-6 relative z-10">
                    <Icon className="w-6 h-6 text-champagne" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-3 relative z-10">
                    <span className="text-white">{service.titleWhite}</span>{" "}
                    <span className="services-card-title-gold">
                      {service.titleGold}
                    </span>
                  </h3>
                  <p className="text-sm text-stone-400 leading-relaxed relative z-10 group-hover:text-stone-300 transition-colors duration-300">
                    {service.descBefore}
                    <span className="services-card-desc-gold">
                      {service.descGold}
                    </span>
                    {service.descAfter}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
