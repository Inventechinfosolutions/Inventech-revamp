import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Editorial CEO message — Infinity Socks–style alignment:
 * large portrait plane, staggered text reveal, gold accents.
 */
export default function CEOMessage() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const lines = gsap.utils.toArray<HTMLElement>(
      section.querySelectorAll(".ceo-reveal")
    );
    const media = mediaRef.current;
    const img = imgRef.current;

    if (reduced) {
      gsap.set(lines, { opacity: 1, y: 0, clearProps: "transform" });
      if (media) gsap.set(media, { opacity: 1, clearProps: "clipPath,transform" });
      if (img) gsap.set(img, { scale: 1 });
      return;
    }

    gsap.set(lines, { opacity: 0, y: 36 });
    if (media) {
      gsap.set(media, {
        opacity: 0,
        clipPath: "inset(12% 8% 12% 8%)",
        scale: 1.04,
      });
    }
    if (img) gsap.set(img, { scale: 1.18 });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.out" },
      });

      // Portrait reveals first (cinematic crop → full)
      if (media) {
        tl.to(
          media,
          {
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            scale: 1,
            duration: 1.05,
            ease: "power2.inOut",
          },
          0
        );
      }
      if (img) {
        tl.to(
          img,
          {
            scale: 1,
            duration: 1.35,
            ease: "power2.out",
          },
          0
        );
      }

      // Copy lines land in sequence (Infinity editorial stagger)
      tl.to(
        lines,
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
        },
        0.28
      );

      // Soft parallax while section is in view
      if (img) {
        gsap.to(img, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      ScrollTrigger.create({
        trigger: section,
        start: "top 72%",
        onEnter: () => tl.restart(true, false),
        onEnterBack: () => tl.restart(true, false),
        onLeave: () => {
          tl.pause(0);
          gsap.set(lines, { opacity: 0, y: 36 });
          if (media) {
            gsap.set(media, {
              opacity: 0,
              clipPath: "inset(12% 8% 12% 8%)",
              scale: 1.04,
            });
          }
          if (img) gsap.set(img, { scale: 1.18 });
        },
        onLeaveBack: () => {
          tl.pause(0);
          gsap.set(lines, { opacity: 0, y: 36 });
          if (media) {
            gsap.set(media, {
              opacity: 0,
              clipPath: "inset(12% 8% 12% 8%)",
              scale: 1.04,
            });
          }
          if (img) gsap.set(img, { scale: 1.18 });
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={sectionRef} className="ceo-message-section">
      <div className="ceo-message-inner container mx-auto px-6">
        <div className="ceo-message-grid">
          {/* Editorial copy — left aligned like Infinity feature copy */}
          <div className="ceo-message-copy">
            <p className="ceo-reveal ceo-eyebrow">Leadership</p>

            <h2 className="ceo-reveal ceo-heading">
              <span className="text-white">A Message from</span>{" "}
              <span className="ceo-heading-gold">Our CEO</span>
            </h2>

            <p className="ceo-reveal ceo-lede">
              InvenTech is entering a defining chapter—one that will set the
              tone for our next decade of{" "}
              <span className="ceo-gold-inline">growth, relevance,</span> and
              global impact.
            </p>

            <div className="ceo-reveal ceo-rule" aria-hidden />

            <p className="ceo-reveal ceo-body">
              Our aspiration is bold: to build toward a{" "}
              <span className="ceo-gold-inline">100X growth trajectory</span>{" "}
              over the next five years by scaling four strategic business units
              as one integrated execution engine—GovTech, AI IT Services &amp;
              Solutions, Products (Scalable IP &amp; Platforms), and IT
              Consulting &amp; Talent Deployment.
            </p>

            <p className="ceo-reveal ceo-body">
              Our mission has always been clear: to deliver intelligent,
              scalable, and ethical solutions that empower organizations to
              thrive in an increasingly complex digital landscape.
            </p>

            <div className="ceo-reveal ceo-cta-row">
              <Link to="/ceo-message" className="ceo-cta">
                Read the full message
              </Link>
            </div>
          </div>

          {/* Full-bleed portrait plane */}
          <div className="ceo-message-media-col">
            <div ref={mediaRef} className="ceo-message-media">
              <img
                ref={imgRef}
                src="/ceo-new.png"
                alt="Kempe Gowda, Founder and CEO"
                className="ceo-message-photo"
              />
              <div className="ceo-message-media-fade" aria-hidden />
              <div className="ceo-message-meta">
                <span className="ceo-message-meta-name">Kempe Gowda</span>
                <span className="ceo-message-meta-role">Founder &amp; CEO</span>
              </div>
              <span className="ceo-message-frame" aria-hidden />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
