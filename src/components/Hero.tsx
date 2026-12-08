import { Link } from "react-router-dom";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export default function Hero() {
  const reduceMotion = usePrefersReducedMotion();
  const reveal = reduceMotion ? "" : "hero-reveal";

  return (
    <section
      className={`hero relative min-h-[100svh] flex items-end md:items-center overflow-hidden ${
        reduceMotion ? "" : "hero-animating"
      }`}
    >
      <div className="container mx-auto max-w-[1400px] px-6 md:px-8 pt-28 pb-16 md:pt-32 md:pb-24 relative z-10">
        <div className="max-w-xl lg:max-w-2xl">
          <p
            className={`mb-5 text-xs md:text-sm uppercase tracking-[0.35em] text-champagne font-sans font-medium ${reveal} hero-reveal-1`}
          >
            Inventech Info Solutions
          </p>

          <h1
            className={`font-display text-5xl md:text-6xl lg:text-[4.75rem] font-semibold leading-[1.05] mb-6 ${reveal} hero-reveal-2`}
          >
            <span className="text-champagne-soft">AI-Powered</span>{" "}
            <span className="text-white">Software</span>{" "}
            <span className="text-stone-200">That Builds the</span>{" "}
            <span className="hero-heading-gold">Future</span>{" "}
            <span className="text-stone-200">of Your</span>{" "}
            <span className="text-white">Business.</span>
          </h1>

          <p
            className={`section-sub max-w-xl mb-10 text-stone-300/90 ${reveal} hero-reveal-3`}
          >
            We engineer intelligent, scalable platforms — combining product
            thinking, automation, and next-gen technologies that accelerate
            your growth.
          </p>

          <div
            className={`flex flex-wrap gap-4 ${reveal} hero-reveal-4`}
          >
            <Link to="/portfolio" className="btn-gold-border hero-cta">
              Explore Our Work
            </Link>
            <Link to="/contact" className="btn-luxury hero-cta hero-cta-solid">
              Start a Conversation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
