import { ShieldCheck, TrendingUp, Users, Cpu } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  {
    icon: Cpu,
    titleWhite: "AI-Powered",
    titleGold: "Strategic Expertise",
    descBefore: "Predict trends, reduce risks, and make ",
    descGold: "smarter business decisions",
    descAfter: " with real-time market intelligence.",
    backTitle: "Intelligence First",
    backDesc: "Market signals, risk foresight, and AI guidance in one partner bench.",
  },
  {
    icon: ShieldCheck,
    titleWhite: "Industry-Proven",
    titleGold: "Technology Leadership",
    descBefore: "Powered by ",
    descGold: "15+ years",
    descAfter: " delivering outcomes for government and enterprise sectors.",
    backTitle: "Trusted Delivery",
    backDesc: "GovTech and enterprise programs shipped with rigor and accountability.",
  },
  {
    icon: Users,
    titleWhite: "Human +",
    titleGold: "Machine Intelligence",
    descBefore: "Consultants embedded with ",
    descGold: "AI decision systems",
    descAfter: " for aligned, adaptive growth.",
    backTitle: "Aligned Growth",
    backDesc: "People and models working together — strategy that stays adaptive.",
  },
  {
    icon: TrendingUp,
    titleWhite: "Impact",
    titleGold: "At Scale",
    descBefore: "From experimentation to enterprise rollout, we deliver ",
    descGold: "measurable transformation",
    descAfter: ".",
    backTitle: "Scale With Proof",
    backDesc: "Pilot to production paths built for outcomes you can measure.",
  },
];

export default function WhyPartner() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    const flips = gsap.utils.toArray<HTMLElement>(
      grid.querySelectorAll(".why-partner-flip")
    );

    if (reduced) {
      gsap.set(flips, { rotateY: 0, opacity: 1 });
      return;
    }

    gsap.set(flips, {
      rotateY: -90,
      opacity: 0,
      transformOrigin: "50% 50%",
      transformPerspective: 1200,
    });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          toggleActions: "restart none none reverse",
        },
      });

      // First → last: each card flips in, briefly shows back, lands on front
      flips.forEach((el, i) => {
        const at = i * 0.28;

        tl.to(
          el,
          {
            opacity: 1,
            rotateY: 180, // land on back first
            duration: 0.55,
            ease: "power2.out",
          },
          at
        );

        tl.to(
          el,
          {
            rotateY: 360, // flip through to front and settle
            duration: 0.65,
            ease: "power2.inOut",
          },
          at + 0.45
        );

        // Normalize to 0 so hover/layout stay clean after settle
        tl.set(el, { rotateY: 0 }, at + 1.1);
      });
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      className="why-partner-section py-10 md:py-20 container mx-auto px-6"
    >
      <div className="text-center mb-8 md:mb-14">
        <h2 className="section-heading why-partner-heading mb-2">
          <span className="text-white">Why Partner</span>{" "}
          <span className="why-partner-heading-gold">With Us</span>
        </h2>
        <p className="section-sub why-partner-sub max-w-xl mx-auto">
          Built for outcomes —{" "}
          <span className="why-partner-sub-gold">gold-standard delivery</span>{" "}
          with human judgment and AI precision.
        </p>
      </div>

      <div
        ref={gridRef}
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 why-partner-grid"
        style={{ perspective: "1400px" }}
      >
        {reasons.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.backTitle} className="why-partner-card-wrap">
              <div className="why-partner-flip">
                {/* Front */}
                <div className="why-partner-face why-partner-face-front">
                  <span className="why-partner-sheen" aria-hidden />
                  <div className="why-partner-icon">
                    <Icon className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-4 leading-tight relative z-10">
                    <span className="text-white">{item.titleWhite}</span>{" "}
                    <span className="why-partner-title-gold">{item.titleGold}</span>
                  </h3>
                  <p className="text-sm text-stone-400 leading-relaxed relative z-10">
                    {item.descBefore}
                    <span className="why-partner-desc-gold">{item.descGold}</span>
                    {item.descAfter}
                  </p>
                </div>

                {/* Back — golden shade */}
                <div className="why-partner-face why-partner-face-back">
                  <span className="why-partner-sheen" aria-hidden />
                  <p className="why-partner-back-label">Inventech</p>
                  <h3 className="font-display text-2xl font-semibold mb-3 leading-tight relative z-10">
                    {item.backTitle}
                  </h3>
                  <p className="why-partner-back-desc text-sm leading-relaxed relative z-10">
                    {item.backDesc}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
