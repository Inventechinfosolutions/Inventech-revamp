import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Quote, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CEOMessage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(quoteRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
        x: -40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
      });

      gsap.from(imageRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
        x: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-20 md:py-28 relative overflow-hidden" id="ceo-message">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="container mx-auto max-w-7xl px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            A Message from Our CEO
          </h2>
        </div>

        <div className="rounded-3xl bg-navy-950/80 border border-white/10 hover:border-cyan-500/30 backdrop-blur-2xl p-8 sm:p-12 lg:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.6)] relative overflow-hidden">
          {/* Subtle Ambient Glow Inside Card */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left: Leadership Perspective & Quote */}
            <div ref={quoteRef} className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 flex items-center justify-center mb-6 shadow-sm">
                  <Quote className="w-6 h-6" />
                </div>

                <blockquote className="text-xl sm:text-2xl lg:text-3xl font-display font-bold text-white leading-snug tracking-tight mb-8">
                  “InvenTech is entering a defining chapter—one that will set the tone for our next decade of growth, relevance, and global impact.”
                </blockquote>

                <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed mb-8">
                  <p>
                    Our aspiration is bold: to build toward a 100X growth trajectory over the next five years by scaling four strategic business units as one integrated execution engine—GovTech, AI IT Services & Solutions, Products (Scalable IP & Platforms), and IT Consulting & Talent Deployment.
                  </p>
                  <p>
                    Our mission has always been clear: to deliver intelligent, scalable, and ethical solutions that empower organizations to thrive in an increasingly complex digital landscape.
                  </p>
                </div>
              </div>

              {/* Read Full Message CTA */}
              <div>
                <Link
                  to="/ceo-message"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-600/20 hover:from-cyan-500/30 hover:to-blue-600/30 border border-cyan-400/40 hover:border-cyan-400 text-cyan-300 font-semibold text-sm transition-all shadow-[0_0_20px_rgba(103, 61, 230,0.2)]"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right: Large Editorial Leadership Portrait */}
            <div ref={imageRef} className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm sm:max-w-md aspect-[3/4] rounded-2xl overflow-hidden border border-cyan-400/30 shadow-2xl group">
                <img
                  src="/ceo-new.png"
                  alt="Kempe Gowda, Founder and CEO"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ filter: "brightness(1.08) contrast(1.05)" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/20 to-transparent opacity-85" />

                {/* Nameplate Overlay */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-navy-950/80 backdrop-blur-md border border-cyan-400/20">
                  <h4 className="text-lg font-display font-bold text-white group-hover:text-cyan-300 transition-colors">
                    Kempe Gowda
                  </h4>
                  <div className="text-xs font-mono uppercase tracking-wider text-cyan-400 mt-0.5">
                    Founder & CEO
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
