import { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  Rocket,
  Eye,
  Users,
  ShieldCheck,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Quote,
  Compass,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeading from "../components/SectionHeading";
import MagneticButton from "../components/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const leadershipProfiles = [
  {
    name: "Vadiraj Karanam",
    designation: "Senior Technology Consultant",
    quote:
      "Being part of Inventech aligns strongly with my professional values and passion for building meaningful, scalable solutions. The culture of trust, innovation, and technical excellence makes this a place where I truly feel I belong. I'm proud to contribute to a team that consistently turns vision into impact.",
    image: "/Vadiraj.png",
  },
  {
    name: "Raghavendra Murthy",
    designation: "VP Infra services",
    quote:
      "Our Infrastructure Services practice is focused on delivering secure, scalable, and resilient technology foundations that enable business continuity and growth. We combine deep domain expertise, proven processes, and innovation to support our customers' evolving needs.",
    image: "/Raghavendra%20Murthy%201.png",
  },
  {
    name: "Sanjay B. Jain",
    designation: "Strategist & Implementation Consultant",
    quote:
      "Inventech demonstrates strong technical depth combined with a clear new age execution mindset. The team consistently brings practical, scalable solutions, especially in complex IT and AI environments, while maintaining a strong focus on quality, timelines, and long-term value.",
    image: "",
  },
  {
    name: "Harsha Arali",
    designation: "General Manager",
    quote:
      "\"My Journey from Sales Manager to GM within a decade at InvenTech was tenacious, I've seen the company evolve with technology and innovation while maintaining its core values.\" \"Our leaders don't just give directions — they inspire. Their support makes every challenge achievable.\"",
    image: "/harsha.png",
  },
];

const timelineMilestones = [
  {
    year: "2010",
    title: "Inception & Early Wins",
    desc: "Founded in Bangalore with a vision to deliver intelligent IT solutions.",
    highlight: false,
  },
  {
    year: "2014",
    title: "Global Expansion",
    desc: "Expanded into enterprise development and managed services.",
    highlight: false,
  },
  {
    year: "2018",
    title: "Platform Revolution",
    desc: "Opened offices in Hyderabad and the USA.",
    highlight: false,
  },
  {
    year: "2024",
    title: "AI Leadership",
    desc: "Introduced AI and automation-driven consulting solutions.",
    highlight: false,
  },
  {
    year: "Today",
    title: "Market Leader",
    desc: "Partnering with global enterprises to build the future with AI.",
    highlight: true,
  },
];

export default function AboutUs() {
  const [leaderIndex, setLeaderIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#meet-our-leaders") {
      const el = document.getElementById("meet-our-leaders");
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 150);
      }
    }
  }, [location.hash]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-hero-anim",
        { y: 35, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power3.out" }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const currentLeader = leadershipProfiles[leaderIndex];

  return (
    <div ref={containerRef} className="pt-28 pb-20 relative z-10">
      {/* Ambient background blur */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[850px] h-[450px] bg-gradient-to-b from-cyan-500/10 via-blue-600/5 to-transparent blur-[160px] pointer-events-none -z-10" />

      {/* About Hero */}
      <section className="container mx-auto max-w-7xl px-6 min-h-[75vh] flex flex-col justify-center items-center text-center">
        <div className="about-hero-anim inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 backdrop-blur-xl mb-6">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs uppercase font-mono tracking-widest text-cyan-300 font-semibold">
            About InvenTech Info Solutions
          </span>
        </div>

        <h1 className="about-hero-anim text-4xl sm:text-6xl md:text-7xl font-display font-extrabold text-white mb-6 leading-tight max-w-5xl">
          15+ Years of <br />
          Innovation, & <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">Impact.</span>
        </h1>

        <p className="about-hero-anim text-base sm:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
          From IT consulting to AI-driven transformation — we empower enterprises and governments to build intelligent, scalable, and future-ready solutions.
        </p>

        <div className="about-hero-anim flex flex-wrap justify-center gap-5">
          <MagneticButton to="/contact" variant="primary" className="!px-8 !py-4 text-base">
            <span>View Our Location</span>
            <ArrowRight className="w-4 h-4 text-cyan-300" />
          </MagneticButton>
          <MagneticButton
            onClick={() => {
              const el = document.getElementById("meet-our-leaders");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            variant="secondary"
            className="!px-8 !py-4 text-base"
          >
            <span>Meet our Leaders</span>
          </MagneticButton>
        </div>
      </section>

      {/* The InvenTech Story Section */}
      <section className="container mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-3xl p-8 sm:p-12 lg:p-14 bg-navy-950/80 border border-white/10 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <SectionHeading
            badge="Origin & Ethos"
            title="The Inventech"
            titleAccent="Story"
            subtitle="Since 2010, Inventech has been at the forefront of digital transformation — from early IT infrastructure to building modern AI-powered ecosystems. Today, we help organizations reimagine workflows, decision-making, and scalability with advanced analytics, automation, and intelligent engineering."
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-white/10 text-center">
            {[
              { val: "15+", label: "Years of Excellence" },
              { val: "100+", label: "Digital Transformations" },
              { val: "25+", label: "Industry Verticals" },
              { val: "10+", label: "Government Partnerships" },
            ].map((stat) => (
              <div key={stat.label} className="p-4 rounded-xl bg-white/[0.02]">
                <div className="text-3xl sm:text-5xl font-display font-black text-cyan-400 mb-2">
                  {stat.val}
                </div>
                <div className="text-xs sm:text-sm text-gray-300 font-medium leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission Cards */}
      <section className="container mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Vision */}
          <div className="rounded-3xl p-8 sm:p-10 bg-navy-950/80 border border-white/10 hover:border-cyan-400/50 backdrop-blur-xl flex flex-col justify-between group transition-all duration-300">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-400/20">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors">
                  Our Vision
                </h3>
              </div>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal mb-6">
                To become a next-generation technology company that unifies GovTech, AI services, product IP, and talent-led delivery into one execution engine for digital modernization.
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10 max-h-56">
              <img
                src="/ourvision.png"
                alt="Vision"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>

          {/* Mission */}
          <div className="rounded-3xl p-8 sm:p-10 bg-navy-950/80 border border-white/10 hover:border-cyan-400/50 backdrop-blur-xl flex flex-col justify-between group transition-all duration-300">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-400/20">
                  <Rocket className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors">
                  Our Mission
                </h3>
              </div>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal mb-6">
                To help governments and enterprises modernize faster and smarter by delivering AI-enabled solutions, productized platforms, and deployment-ready teams—while building reusable IP that scales across sectors.
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10 max-h-56">
              <img
                src="/mission.png"
                alt="Mission"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* A Decade of Innovation & Impact Timeline */}
      <section className="container mx-auto max-w-7xl px-6 py-20">
        <SectionHeading
          badge="Historical Timeline"
          title="A Decade of Innovation"
          titleAccent="and Impact"
          subtitle="How Inventech evolved from an agile IT consultancy to a multi-domain enterprise engineering powerhouse."
        />

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {timelineMilestones.map((m, idx) => (
            <div
              key={m.year}
              className={`rounded-2xl p-6 transition-all duration-300 border flex flex-col justify-between ${
                m.highlight
                  ? "bg-navy-950 border-cyan-400 shadow-[0_0_25px_rgba(103, 61, 230,0.25)]"
                  : "bg-navy-950/70 border-white/10 hover:border-cyan-400/40"
              }`}
            >
              <div>
                <span className="text-2xl sm:text-3xl font-display font-black text-cyan-400 block mb-2">
                  {m.year}
                </span>
                <h4 className="text-base font-display font-bold text-white mb-2">{m.title}</h4>
                <p className="text-xs text-gray-300 leading-relaxed">{m.desc}</p>
              </div>
              <div className="pt-4 mt-4 border-t border-white/5 text-[10px] font-mono text-gray-500 uppercase">
                Era 0{idx + 1}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership Section */}
      <section id="meet-our-leaders" className="container mx-auto max-w-5xl px-6 py-20">
        <SectionHeading
          badge="Leadership Voices"
          title="Driven by Expertise."
          titleAccent="United by Innovation."
          subtitle="Meet the visionary leaders who drive our mission forward"
        />

        <div className="rounded-3xl p-8 sm:p-12 bg-navy-950/85 border border-white/10 hover:border-cyan-400/40 backdrop-blur-2xl shadow-2xl relative">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            {/* Avatar */}
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-cyan-400/40 bg-navy-900 shrink-0 flex items-center justify-center">
              {currentLeader.image ? (
                <img
                  src={currentLeader.image}
                  alt={currentLeader.name}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-cyan-500/20 to-blue-600/30 flex items-center justify-center text-3xl font-bold text-cyan-300">
                  {currentLeader.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
              )}
            </div>

            {/* Quote Body */}
            <div className="flex-1 text-center md:text-left">
              <Quote className="w-6 h-6 text-cyan-400 mb-3 mx-auto md:mx-0 opacity-80" />
              <blockquote className="text-sm sm:text-base text-gray-200 leading-relaxed italic mb-6">
                “{currentLeader.quote}”
              </blockquote>
              <h4 className="text-lg font-display font-bold text-white">{currentLeader.name}</h4>
              <p className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                {currentLeader.designation}
              </p>
            </div>
          </div>

          {/* Stepper Controls */}
          <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
            <div className="flex gap-2">
              {leadershipProfiles.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setLeaderIndex(i)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    leaderIndex === i ? "w-8 bg-cyan-400" : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Leader ${i + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLeaderIndex((prev) => (prev - 1 + leadershipProfiles.length) % leadershipProfiles.length)}
                className="p-2.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-cyan-400 text-white cursor-pointer"
                aria-label="Previous Leader"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setLeaderIndex((prev) => (prev + 1) % leadershipProfiles.length)}
                className="p-2.5 rounded-full bg-white/[0.04] border border-white/10 hover:border-cyan-400 text-white cursor-pointer"
                aria-label="Next Leader"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 4 Core Cultural Values */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {[
            { icon: Rocket, label: "Innovation First", desc: "Leading with cutting-edge solutions" },
            { icon: Compass, label: "Transparency", desc: "Open communication and honest practices" },
            { icon: Users, label: "Collaboration", desc: "Partnership-driven approach" },
            { icon: ShieldCheck, label: "Ethical AI", desc: "Responsible technology development" },
          ].map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.label}
                className="rounded-2xl p-5 bg-navy-950/70 border border-white/10 text-center"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <h5 className="text-sm font-bold text-white mb-1">{val.label}</h5>
                <p className="text-[11px] text-gray-400">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="container mx-auto max-w-7xl px-6 py-12">
        <div className="rounded-3xl bg-gradient-to-r from-navy-950 via-cyan-950/30 to-navy-950 border border-cyan-500/30 p-10 sm:p-14 text-center backdrop-blur-2xl shadow-[0_0_40px_rgba(103, 61, 230,0.1)] relative overflow-hidden">
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-white mb-4">
            Let's Build the Future Together.
          </h2>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto mb-8 font-normal">
            Partner with us to transform your digital vision into intelligent, scalable reality.
          </p>
          <MagneticButton to="/contact" variant="primary" className="!px-8 !py-4 text-base">
            <span>Start Your AI Journey</span>
            <ArrowRight className="w-4 h-4" />
          </MagneticButton>
        </div>
      </section>
    </div>
  );
}
