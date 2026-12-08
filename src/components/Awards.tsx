import { Award, Star, ThumbsUp, Medal } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

gsap.registerPlugin(MotionPathPlugin, ScrollTrigger);

type AwardItem = {
  Icon: typeof Medal;
  text: string;
};

const defaultItems: AwardItem[] = [
  { Icon: Medal, text: "ISO Certified" },
  { Icon: Award, text: "CMMI Certified" },
  { Icon: ThumbsUp, text: "Top Performer Award" },
  { Icon: Star, text: "Star Partner Recognition" },
];

/** Fly right → left. SVG nose must point +X — GSAP autoRotate aims +X along the path. */
const PLANE_PATH =
  "M 980 70 C 860 30, 720 20, 580 50 C 440 80, 300 45, 160 95 C 100 120, 60 150, 30 175";

/** Nose points right (+X). autoRotate turns it to face travel (right → left). */
function PaperPlane() {
  return (
    <svg viewBox="0 0 64 64" width="42" height="42" aria-hidden>
      <defs>
        <linearGradient id="awards-plane-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff4d8" />
          <stop offset="50%" stopColor="#e2c48a" />
          <stop offset="100%" stopColor="#b8924f" />
        </linearGradient>
      </defs>
      <path
        d="M8 20 L56 32 L8 44 L18 32 Z"
        fill="url(#awards-plane-gold)"
      />
      <path d="M18 32 L8 44 L22 38 Z" fill="#c4a574" opacity="0.9" />
      <path
        d="M18 32 L30 32"
        stroke="rgba(26,21,16,0.3)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Plane flies with continuous sparkle trail.
 * Trail seeds fall and each becomes one circular award badge.
 */
export default function Awards({
  items = defaultItems,
}: {
  items?: AwardItem[];
}) {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const path = pathRef.current;
    const plane = planeRef.current;
    const heading = headingRef.current;
    const trail = trailRef.current;
    const badges = badgesRef.current;
    if (!section || !stage || !path || !plane || !heading || !trail || !badges) {
      return;
    }

    const badgeEls = gsap.utils.toArray<HTMLElement>(
      badges.querySelectorAll(".awards-badge")
    );

    if (reduced) {
      gsap.set(plane, { opacity: 0 });
      gsap.set(heading, { opacity: 1, y: 0 });
      gsap.set(badgeEls, { opacity: 1, scale: 1, y: 0 });
      return;
    }

    const clearTrail = () => {
      trail.replaceChildren();
    };

    const stagePointFromPlane = () => {
      const pr = plane.getBoundingClientRect();
      const sr = stage.getBoundingClientRect();
      return {
        // Trail behind the plane while flying right → left
        x: pr.left + pr.width * 0.55 - sr.left,
        y: pr.top + pr.height * 0.55 - sr.top,
      };
    };

    /** Tiny decorative sprinkles while flying */
    let lastTrail = 0;
    const spawnTrailSpeck = () => {
      const now = performance.now();
      if (now - lastTrail < 28) return;
      lastTrail = now;
      if (plane.getBoundingClientRect().width === 0) return;

      const { x, y } = stagePointFromPlane();
      const speck = document.createElement("span");
      speck.className = "awards-trail-speck";
      speck.style.left = `${x + gsap.utils.random(-4, 4)}px`;
      speck.style.top = `${y + gsap.utils.random(-4, 4)}px`;
      trail.appendChild(speck);

      const size = gsap.utils.random(2, 6);
      gsap.set(speck, {
        width: size,
        height: size,
        rotate: gsap.utils.random(0, 45),
      });
      gsap.to(speck, {
        opacity: 0,
        x: gsap.utils.random(-18, 8),
        y: gsap.utils.random(14, 42),
        scale: 0,
        duration: gsap.utils.random(0.45, 0.8),
        ease: "power2.out",
        onComplete: () => speck.remove(),
      });
    };

    /**
     * A seed sparkle that falls from the plane and becomes one badge circle.
     */
    const dropSeedForBadge = (badge: HTMLElement, index: number) => {
      const { x, y } = stagePointFromPlane();
      const seed = document.createElement("span");
      seed.className = "awards-seed";
      seed.style.left = `${x}px`;
      seed.style.top = `${y}px`;
      trail.appendChild(seed);

      // Burst sparks on the seed
      for (let s = 0; s < 5; s++) {
        const spark = document.createElement("span");
        spark.className = "awards-seed-spark";
        seed.appendChild(spark);
        gsap.fromTo(
          spark,
          { opacity: 1, x: 0, y: 0, scale: 1 },
          {
            opacity: 0,
            x: gsap.utils.random(-16, 16),
            y: gsap.utils.random(-16, 16),
            scale: 0,
            duration: 0.45,
            delay: s * 0.02,
            ease: "power2.out",
          }
        );
      }

      const br = badge.getBoundingClientRect();
      const sr = stage.getBoundingClientRect();
      const targetX = br.left + br.width / 2 - sr.left;
      const targetY = br.top + br.height / 2 - sr.top;

      const fall = gsap.timeline();
      fall.to(seed, {
        left: targetX,
        top: targetY,
        duration: 0.32 + index * 0.03,
        ease: "power2.in",
      });
      fall.to(
        seed,
        {
          scale: 2.8,
          opacity: 0,
          duration: 0.2,
          ease: "power2.out",
        },
        "-=0.04"
      );
      fall.to(
        badge,
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.32,
          ease: "back.out(1.5)",
        },
        "-=0.14"
      );
      fall.add(() => seed.remove());
    };

    const reset = () => {
      clearTrail();
      gsap.set(plane, { opacity: 0, scale: 0.7, clearProps: "transform" });
      gsap.set(heading, { opacity: 0, y: 28, scale: 0.96 });
      gsap.set(badgeEls, { opacity: 0, scale: 0.12, y: -28 });
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      const flightDur = 0.7;
      const seedAts = badgeEls.map(
        (_, i) => 0.12 + (i / Math.max(badgeEls.length - 1, 1)) * (flightDur * 0.75)
      );

      // Plane appears and flies right → left (nose faces forward)
      tl.to(plane, { opacity: 1, scale: 1, duration: 0.1, ease: "power2.out" }, 0);
      tl.to(
        plane,
        {
          duration: flightDur,
          ease: "power1.inOut",
          motionPath: {
            path,
            align: path,
            alignOrigin: [0.5, 0.5],
            // Align element +X with path tangent (nose faces travel)
            autoRotate: true,
            start: 0,
            end: 1,
          },
          onUpdate: spawnTrailSpeck,
        },
        0.02
      );

      // Heading lands mid-flight
      tl.to(
        heading,
        { opacity: 1, y: 0, scale: 1, duration: 0.32, ease: "power3.out" },
        0.12
      );

      // While flying: drop a seed for each badge — falls → becomes that circle
      badgeEls.forEach((badge, i) => {
        tl.add(() => dropSeedForBadge(badge, i), seedAts[i]);
      });

      // Soft plane exit after last drop
      tl.to(
        plane,
        { opacity: 0, scale: 0.65, duration: 0.15, ease: "power2.in" },
        flightDur + 0.02
      );

      const play = () => {
        reset();
        tl.restart(true, false);
      };

      ScrollTrigger.create({
        trigger: section,
        start: "top 72%",
        onEnter: play,
        onEnterBack: play,
        onLeave: () => {
          tl.pause(0);
          reset();
        },
        onLeaveBack: () => {
          tl.pause(0);
          reset();
        },
      });

      reset();
    }, section);

    return () => {
      clearTrail();
      ctx.revert();
    };
  }, [reduced, items]);

  return (
    <section
      ref={sectionRef}
      className="awards-section container mx-auto px-6 py-10 md:py-20 text-center"
    >
      <div ref={stageRef} className="awards-stage relative">
        <svg
          className="awards-plane-svg"
          viewBox="0 0 1000 220"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden
        >
          <path ref={pathRef} d={PLANE_PATH} fill="none" stroke="none" />
        </svg>

        <div ref={planeRef} className="awards-plane" aria-hidden>
          <PaperPlane />
        </div>

        <div ref={trailRef} className="awards-trail-layer" aria-hidden />

        <h2
          ref={headingRef}
          className="section-heading awards-heading mb-10 md:mb-16 relative z-[2]"
        >
          <span className="text-white">Awards &amp;</span>{" "}
          <span className="awards-heading-gold">Recognitions</span>
        </h2>

        <div
          ref={badgesRef}
          className="awards-badges flex flex-wrap justify-center gap-6 md:gap-10 relative z-[2]"
        >
          {items.map(({ Icon, text }, i) => (
            <div key={`${text}-${i}`} className="awards-badge group">
              <div className="awards-badge-inner">
                <div className="awards-badge-icon">
                  <Icon size={22} strokeWidth={1.5} />
                </div>
                <p className="awards-badge-text">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
