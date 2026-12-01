import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import Hero3DCanvas from "./Hero3DCanvas";
import MagneticButton from "./MagneticButton";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(
          headlineRef.current,
          {
            opacity: 0,
            y: 40,
            duration: 1,
            stagger: 0.08,
          }
        )
        .from(
          subtitleRef.current,
          {
            opacity: 0,
            y: 25,
            duration: 0.9,
          },
          "-=0.6"
        )
        .from(
          ctaRef.current,
          {
            opacity: 0,
            y: 20,
            duration: 0.8,
          },
          "-=0.5"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden"
    >
      {/* Section grid — fades into mixed shade */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Mixed shade wash: black top → violet bloom (Hostinger-like) */}
      <div className="absolute inset-0 pointer-events-none hostinger-mixed-shade opacity-90" />
      <div className="absolute bottom-[-18%] left-1/2 -translate-x-1/2 w-[130%] max-w-[1200px] h-[50%] rounded-full pointer-events-none blur-[100px] bg-[#673de6]/40 mixed-shade-pulse" />
      <div className="absolute top-[12%] right-[5%] w-[360px] h-[360px] rounded-full pointer-events-none blur-[100px] bg-[#7b66ff]/15 mixed-shade-pulse-delayed" />

      <div className="container mx-auto max-w-7xl px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left z-20">
            {/* Split Character/Word Headline */}
            <h1
              ref={headlineRef}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-white leading-[1.08] mb-6"
            >
              AI-Powered Software That Builds the{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                Future
              </span>{" "}
              of Your Business.
            </h1>

            {/* Supporting Copy */}
            <p
              ref={subtitleRef}
              className="text-base sm:text-lg lg:text-xl text-gray-300 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8"
            >
              We engineer intelligent, scalable platforms — combining product thinking, automation, and next-gen technologies that accelerate your growth.
            </p>

            {/* Single Action CTA */}
            <div ref={ctaRef} className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-5">
              <MagneticButton to="/portfolio" variant="primary" className="!px-8 !py-4 text-base font-bold shadow-cyan-glow">
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4 text-cyan-300" />
              </MagneticButton>
            </div>
          </div>

          {/* Right Column: Interactive 3D Cyber Metallic Sphere Canvas */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="w-full max-w-[500px] lg:max-w-none aspect-square relative">
              <Hero3DCanvas />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
