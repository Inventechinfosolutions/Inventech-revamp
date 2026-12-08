import { useEffect, useRef, useState } from "react";

type Brand = {
  name: string;
  logo: string;
};

const brands: Brand[] = [
  { name: "Lowe's", logo: "/brands/lowes.svg" },
  { name: "Target", logo: "/brands/target.svg" },
  { name: "PB", logo: "/brands/potterybarn.svg" },
  { name: "IBM", logo: "/brands/ibm.svg" },
  { name: "ACG Inspection", logo: "/brands/acg.svg" },
  { name: "redBus", logo: "/brands/redbus.svg" },
  { name: "BIJAK", logo: "/brands/bijak.svg" },
  { name: "Capgemini", logo: "/brands/capgemini.svg" },
  { name: "falabella.", logo: "/brands/falabella.svg" },
  { name: "NTT DATA", logo: "/brands/nttdata.svg" },
  { name: "LTIMindtree", logo: "/brands/ltimindtree.svg" },
];

function BrandCard({ brand }: { brand: Brand }) {
  const [failed, setFailed] = useState(false);
  const monogram = brand.name.replace(/[^a-zA-Z0-9]/g, "").slice(0, 2).toUpperCase();

  return (
    <div className="trusted-brand-card group/item" title={brand.name}>
      <div className="trusted-logo-wrap">
        {!failed ? (
          <img
            src={brand.logo}
            alt={`${brand.name} logo`}
            className="trusted-brand-logo"
            loading="lazy"
            onError={() => setFailed(true)}
          />
        ) : (
          <span className="trusted-brand-orb" aria-hidden>
            {monogram}
          </span>
        )}
      </div>
      <span className="trusted-brand-name">{brand.name}</span>
      <span className="trusted-brand-corner trusted-brand-corner-tl" aria-hidden />
      <span className="trusted-brand-corner trusted-brand-corner-br" aria-hidden />
    </div>
  );
}

export default function TrustedBy() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.18 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const row = [...brands, ...brands];

  return (
    <section
      ref={sectionRef}
      className={`trusted-section py-10 md:py-14 relative overflow-hidden ${
        visible ? "is-visible" : ""
      }`}
    >
      <div className="absolute inset-0 pointer-events-none z-[1]">
        <div className="trusted-glow trusted-glow-left" />
        <div className="trusted-glow trusted-glow-right" />
        <div className="trusted-grid" aria-hidden />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div
          className={`text-center mb-6 md:mb-8 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="trusted-eyebrow">
            <span className="trusted-eyebrow-dot" />
            Our partners
            <span className="trusted-eyebrow-dot" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight mb-3">
            Trusted by{" "}
            <span className="hero-heading-gold">Leading Organizations</span>
          </h2>
          <div className="trusted-divider mx-auto" />
        </div>

        <div
          className={`transition-all duration-700 delay-150 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="trusted-marquee">
            <div className="trusted-fade trusted-fade-left" />
            <div className="trusted-fade trusted-fade-right" />
            <div className="flex overflow-hidden">
              <div className="animate-scroll trusted-track flex gap-3 md:gap-4 items-center">
                {row.map((brand, idx) => (
                  <BrandCard key={`${brand.name}-${idx}`} brand={brand} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
