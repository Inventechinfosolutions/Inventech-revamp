import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeading from "./SectionHeading";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Sanjay B. Jain",
    designation: "Strategist & Implementation Consultant",
    company: "Enterprise Advisory",
    quote:
      "InvenTech demonstrates strong technical depth combined with a clear new-age execution mindset. The team consistently brings practical, scalable solutions, especially in complex IT and AI environments, while maintaining a strong focus on quality, timelines, and long-term value.",
    image: "",
    rating: 5,
  },
  {
    name: "Vadiraj Karanam",
    designation: "Senior Technology Consultant",
    company: "GovTech & Scalable Systems",
    quote:
      "The culture of trust, innovation, and technical excellence makes InvenTech a powerhouse for building meaningful, scalable solutions. I am proud to contribute to a team that consistently turns vision into impactful public and private platforms.",
    image: "/Vadiraj.png",
    rating: 5,
  },
  {
    name: "Raghavendra Murthy",
    designation: "VP Infrastructure Services",
    company: "Cloud & Reliability Architecture",
    quote:
      "Our Infrastructure Services practice is focused on delivering secure, scalable, and resilient technology foundations that enable business continuity and growth. We combine deep domain expertise, proven processes, and zero-trust security.",
    image: "/Raghavendra%20Murthy%201.png",
    rating: 5,
  },
  {
    name: "Harsha Arali",
    designation: "General Manager",
    company: "Client Operations & Delivery",
    quote:
      "I've seen the company evolve with technology and innovation while maintaining its core enterprise values. Our leaders don't just give directions — they engineer frameworks that make every complex challenge achievable.",
    image: "/harsha.png",
    rating: 5,
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const next = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".testimonial-card-main", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        },
        scale: 0.95,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const current = testimonials[activeIndex];

  return (
    <section ref={containerRef} className="py-20 md:py-28 relative overflow-hidden" id="testimonials">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 blur-[170px] rounded-full pointer-events-none -z-10" />

      <div className="container mx-auto max-w-5xl px-6 relative z-10">
        <SectionHeading
          badge="Endorsements & Trust"
          title="What Leaders Say About"
          titleAccent="Our Delivery Excellence"
          subtitle="Real-world feedback from strategic consultants, infrastructure leaders, and key enterprise stakeholders."
        />

        {/* Main Testimonial Card */}
        <div className="testimonial-card-main rounded-3xl p-8 sm:p-12 lg:p-14 bg-navy-950/85 border border-white/10 hover:border-cyan-400/40 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative transition-all duration-500">
          <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-center">
            {/* Avatar Profile */}
            <div className="relative shrink-0">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-cyan-400/40 bg-navy-900 shadow-xl flex items-center justify-center relative">
                {current.image ? (
                  <img
                    src={current.image}
                    alt={current.name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-cyan-500/20 to-blue-600/30 flex items-center justify-center text-2xl font-bold text-cyan-300">
                    {current.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                )}
              </div>
              <div className="absolute -bottom-2 -right-2 p-1.5 rounded-lg bg-cyan-400 text-navy-950">
                <Quote className="w-4 h-4" />
              </div>
            </div>

            {/* Testimonial Content */}
            <div className="flex-1 text-center md:text-left">
              {/* Rating Stars */}
              <div className="flex items-center justify-center md:justify-start gap-1 mb-4">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-base sm:text-lg lg:text-xl text-gray-200 font-normal leading-relaxed mb-6 italic">
                “{current.quote}”
              </blockquote>

              {/* Author Meta */}
              <div>
                <h4 className="text-lg sm:text-xl font-display font-bold text-white">
                  {current.name}
                </h4>
                <div className="text-sm font-semibold text-cyan-400">
                  {current.designation}
                </div>
                <div className="text-xs text-gray-400 mt-0.5">
                  {current.company}
                </div>
              </div>
            </div>
          </div>

          {/* Slider Controls */}
          <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
            {/* Indicator Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    activeIndex === i
                      ? "w-8 bg-cyan-400 shadow-[0_0_10px_rgba(103, 61, 230,0.5)]"
                      : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            {/* Prev / Next Arrows */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prev}
                className="p-3 rounded-full bg-white/[0.04] border border-white/10 hover:border-cyan-400/40 text-white hover:text-cyan-400 transition-colors cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                className="p-3 rounded-full bg-white/[0.04] border border-white/10 hover:border-cyan-400/40 text-white hover:text-cyan-400 transition-colors cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
