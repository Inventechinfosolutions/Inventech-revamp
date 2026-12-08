import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const metrics = [
  {
    value: "4M+",
    labelWhite: "Citizens impacted through",
    labelGold: "GovTech systems",
  },
  {
    value: "70%",
    labelWhite: "Operational efficiency improvement",
    labelGold: "for clients",
  },
  {
    value: "30+",
    labelWhite: "Projects executed",
    labelGold: "local & globally",
  },
  {
    value: "600+",
    labelWhite: "Skilled Talent Pool for",
    labelGold: "Managed Service Offering",
  },
];

const FLY_COUNT = 32;
const FLY_POOL = [
  "0",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "4M",
  "70",
  "30",
  "600",
  "%",
  "+",
  "M+",
];

function buildFlyers() {
  return Array.from({ length: FLY_COUNT }, (_, i) => ({
    id: i,
    text: FLY_POOL[i % FLY_POOL.length],
    left: 4 + ((i * 37) % 92),
    top: 8 + ((i * 53) % 78),
    size: 0.75 + ((i * 17) % 40) / 40,
    drift: 10 + (i % 5) * 6,
  }));
}

function centerPercent(el: HTMLElement, stage: HTMLElement) {
  const s = stage.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  return {
    left: ((r.left + r.width / 2 - s.left) / s.width) * 100,
    top: ((r.top + r.height / 2 - s.top) / s.height) * 100,
  };
}

export default function Metrics() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const flyLayerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const flyers = useMemo(() => buildFlyers(), []);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const flyLayer = flyLayerRef.current;
    const grid = gridRef.current;
    if (!section || !stage || !flyLayer || !grid) return;

    const cardEls = gsap.utils.toArray<HTMLElement>(
      grid.querySelectorAll(".metrics-card")
    );
    const valueEls = gsap.utils.toArray<HTMLElement>(
      grid.querySelectorAll(".metrics-card-value")
    );
    const flyEls = gsap.utils.toArray<HTMLElement>(
      flyLayer.querySelectorAll(".metrics-fly-num")
    );

    if (reduced) {
      gsap.set(flyEls, { opacity: 0 });
      gsap.set(cardEls, { opacity: 1, y: 0, scale: 1 });
      gsap.set(valueEls, { opacity: 1, scale: 1 });
      return;
    }

    gsap.set(cardEls, { opacity: 0, y: 70, scale: 0.88 });
    gsap.set(valueEls, { opacity: 0, scale: 0.6 });
    gsap.set(flyEls, { opacity: 0, x: 0, y: 0, scale: 1 });

    const ctx = gsap.context(() => {
      const floatTweens = flyEls.map((el, i) => {
        const amp = flyers[i]?.drift ?? 16;
        return gsap.to(el, {
          y: `+=${amp}`,
          x: `+=${(i % 2 === 0 ? 1 : -1) * (8 + (i % 4) * 3)}`,
          duration: 2.2 + (i % 5) * 0.35,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: (i % 7) * 0.12,
          paused: true,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 68%",
          toggleActions: "restart none none reverse",
          onReverseComplete: () => {
            floatTweens.forEach((t) => t.pause(0));
            gsap.set(flyEls, { opacity: 0, x: 0, y: 0, scale: 1, clearProps: "left,top" });
            flyers.forEach((f, i) => {
              if (flyEls[i]) {
                flyEls[i].style.left = `${f.left}%`;
                flyEls[i].style.top = `${f.top}%`;
              }
            });
          },
        },
      });

      // Numbers appear + start floating
      tl.add(() => {
        floatTweens.forEach((t) => t.play(0));
      }, 0);

      tl.to(
        flyEls,
        {
          opacity: (i) => (i % 5 === 0 ? 0.95 : 0.4 + (i % 4) * 0.12),
          duration: 0.14,
          stagger: { each: 0.006, from: "random" },
          ease: "power2.out",
        },
        0
      );

      // Brief float, then land
      tl.to({}, { duration: 0.1 });

      cardEls.forEach((card, idx) => {
        const at = tl.duration();
        const valueEl = valueEls[idx];
        const assigned = flyEls.filter((_, fi) => fi % cardEls.length === idx);

        // Card lands
        tl.to(
          card,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.2,
            ease: "power3.out",
          },
          at
        );

        // Pause ambient float, then dive into the value slot
        tl.add(() => {
          assigned.forEach((fly) => {
            const tw = floatTweens[flyEls.indexOf(fly)];
            tw?.pause();
            gsap.set(fly, { x: 0, y: 0 });
            const pos = centerPercent(fly, stage);
            fly.style.left = `${pos.left}%`;
            fly.style.top = `${pos.top}%`;
          });
        }, at);

        tl.to(
          assigned,
          {
            left: () => `${centerPercent(valueEl, stage).left}%`,
            top: () => `${centerPercent(valueEl, stage).top}%`,
            scale: 0.4,
            opacity: 0.2,
            duration: 0.18,
            stagger: 0.01,
            ease: "power2.in",
          },
          at + 0.02
        );

        // Metric value lands
        tl.to(
          valueEl,
          {
            opacity: 1,
            scale: 1,
            duration: 0.14,
            ease: "back.out(1.5)",
          },
          at + 0.12
        );

        tl.to(
          assigned,
          {
            opacity: 0,
            scale: 0,
            duration: 0.08,
            ease: "power1.in",
          },
          at + 0.16
        );
      });

      // Leftover floaters fade
      tl.add(() => {
        floatTweens.forEach((t) => t.pause());
      });
      tl.to(flyEls, {
        opacity: 0,
        duration: 0.1,
        ease: "power1.out",
      });
    }, section);

    return () => ctx.revert();
  }, [reduced, flyers]);

  return (
    <section
      ref={sectionRef}
      className="metrics-section py-10 md:py-20 container mx-auto px-6 relative z-10"
    >
      <div ref={stageRef} className="metrics-stage relative z-10">
        <div className="text-center mb-8 md:mb-12 relative z-[2]">
          <h2 className="section-heading mb-3">
            <span className="text-white">Proof Through</span>{" "}
            <span className="metrics-heading-gold">Metrics</span>
          </h2>
          <p className="section-sub metrics-sub mb-8 md:mb-14">
            Measurable impact across{" "}
            <span className="metrics-sub-gold">digital transformation</span>{" "}
            projects
          </p>
        </div>

        <div ref={flyLayerRef} className="metrics-fly-layer" aria-hidden>
          {flyers.map((f) => (
            <span
              key={f.id}
              className="metrics-fly-num"
              style={{
                left: `${f.left}%`,
                top: `${f.top}%`,
                fontSize: `${0.7 + f.size * 0.85}rem`,
              }}
            >
              {f.text}
            </span>
          ))}
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-[2]"
        >
          {metrics.map((metric) => (
            <div key={metric.value} className="metrics-card group">
              <span className="metrics-card-sheen" aria-hidden />
              <div className="metrics-card-value font-display text-4xl md:text-5xl font-semibold relative z-10">
                <span className="metrics-value-white">{metric.value}</span>
              </div>
              <div className="text-sm relative z-10 leading-relaxed max-w-[14rem]">
                <span className="text-stone-400">{metric.labelWhite} </span>
                <span className="metrics-label-gold">{metric.labelGold}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
