import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, ShieldCheck } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeading from "../components/SectionHeading";
import MagneticButton from "../components/MagneticButton";
import TrustedBy from "../components/TrustedBy";
import Awards from "../components/Awards";

gsap.registerPlugin(ScrollTrigger);

interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  client: string;
  category: "GovTech" | "FinTech" | "Enterprise";
  desc: string;
  stats: string;
  image: string;
  technologies: string[];
  caseStudyPath?: string | null;
  imagePosition?: string;
}

const portfolioProjects: ProjectItem[] = [
  {
    id: "keonics",
    title: "KEONICS Marketplace Procurement",
    subtitle: "Centralized Government Procurement Platform",
    client: "KEONICS",
    category: "GovTech",
    desc: "Built an AI-powered platform to centralize procurement, boosting transparency, speed, and innovation in government operations.",
    stats: "75% Reduction in manual processing",
    image: "/keonics-project.png",
    technologies: ["React", "Node.js", "AI Evaluation", "PostgreSQL"],
    caseStudyPath: "/case-study/keonics",
  },
  {
    id: "ieba",
    title: "Web-Based Human Resource Management System",
    subtitle: "Workforce Intelligence & Operations Hub",
    client: "IEBA",
    category: "Enterprise",
    desc: "AI-enabled HR automation boosting accuracy, efficiency, and workforce intelligence.",
    stats: "60% efficiency boost",
    image: "/ieba-workforce-management-hub-card.png",
    technologies: ["React", "Express", "Role RBAC", "Timesheet Engine"],
    caseStudyPath: null,
  },
  {
    id: "bda-grievance",
    title: "BDA - Grievance Management Portal",
    subtitle: "Public Redressal & Role-Based Workflows",
    client: "BDA",
    category: "GovTech",
    desc: "Web-based portal for SOP-based grievance handling with role-based workflows, SLA tracking, and audit trails for transparent citizen services.",
    stats: "Faster grievance resolution & full audit trail",
    image: "/bda-grievance-portal.png",
    technologies: ["Next.js Architecture", "Workflow Engine", "Secure Vault"],
    caseStudyPath: "/case-study/bda",
  },
  {
    id: "bda-ca",
    title: "BDA - CA Site Allotment Portal",
    subtitle: "Civic Amenity Asset Tracking & Allotment",
    client: "BDA",
    category: "GovTech",
    desc: "Web-based platform for digitised tracking of legacy Civic Amenity (CA) sites and automated workflows for the transparent allotment of new sites.",
    stats: "Optimised site lifecycle & transparent allotment",
    image: "/moments/cas-site-allotment-portal.png",
    technologies: ["Spatial Verification", "Automated Workflows", "Document OCR"],
    caseStudyPath: null,
  },
  {
    id: "ksaad",
    title: "KSAAD Audit & Accounts Dashboard",
    subtitle: "State-Wide Financial Reconciliation Engine",
    client: "KSAAAD",
    category: "FinTech",
    desc: "Designed a secure, AI-enabled audit system that simplifies data management and enhances accuracy.",
    stats: "80% Time reduction",
    image: "/ksaad-project.png",
    technologies: ["TypeScript", "Real-Time Telemetry", "Audit Trails", "Analytics"],
    caseStudyPath: "/case-study/ksaad",
    imagePosition: "center 35%",
  },
  {
    id: "kits",
    title: "Startup Synergy: Innovation & Problem Resolution Portal",
    subtitle: "Government–Startup Collaboration Bridge",
    client: "KITS",
    category: "GovTech",
    desc: "AI-powered startup hub enabling collaboration, innovation, and growth across Karnataka's ecosystem.",
    stats: "500+ startups active participation",
    image: "/KITS Startup–Government Bridge.png",
    technologies: ["AI Matching", "Grant Tracker", "Ecosystem Analytics"],
    caseStudyPath: null,
  },
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredProjects =
    activeFilter === "All"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === activeFilter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".portfolio-hero-anim",
        { y: 35, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power3.out" }
      );

      gsap.fromTo(
        ".portfolio-project-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#case-studies",
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [activeFilter]);

  return (
    <div ref={containerRef} className="pt-28 pb-20 relative z-10">
      {/* Background ambient lighting */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[850px] h-[450px] bg-gradient-to-b from-cyan-500/10 via-blue-600/5 to-transparent blur-[160px] pointer-events-none -z-10" />

      {/* Portfolio Hero */}
      <section className="container mx-auto max-w-7xl px-6 min-h-[70vh] flex flex-col justify-center items-center text-center">
        <div className="portfolio-hero-anim inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 backdrop-blur-xl mb-6">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs uppercase font-mono tracking-widest text-cyan-300 font-semibold">
            Intelligent Solutions Portfolio
          </span>
        </div>

        <h1 className="portfolio-hero-anim text-4xl sm:text-6xl md:text-7xl font-display font-extrabold text-white mb-6 leading-tight max-w-5xl">
          Where Innovation Becomes{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
            Intelligent Reality
          </span>
        </h1>

        <p className="portfolio-hero-anim text-base sm:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
          Explore how we build smarter digital ecosystems using AI, automation, and engineering excellence that drive measurable business outcomes.
        </p>

        <div className="portfolio-hero-anim flex flex-wrap justify-center gap-5">
          <MagneticButton to="/contact" variant="secondary" className="!px-8 !py-4 text-base">
            <span>Work With Us</span>
            <ArrowRight className="w-4 h-4 text-cyan-300" />
          </MagneticButton>
        </div>
      </section>

      {/* Portfolio Projects Section with Interactive Filtering */}
      <section id="case-studies" className="container mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeading
            align="left"
            className="!mb-0"
            badge="Case Studies"
            title="Smart"
            titleAccent="Case Studies"
            subtitle="AI-powered solutions delivering measurable results."
          />

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-navy-950/80 border border-white/10 backdrop-blur-xl w-fit">
            {["All", "GovTech", "FinTech", "Enterprise"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all cursor-pointer ${
                  activeFilter === cat
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_15px_rgba(103, 61, 230,0.3)] font-semibold"
                    : "text-gray-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {filteredProjects.map((study) => (
            <div
              key={study.id}
              className="portfolio-project-card group rounded-2xl bg-navy-950/75 border border-white/10 hover:border-cyan-400/50 backdrop-blur-xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(103, 61, 230,0.15)] flex flex-col justify-between"
            >
              <div>
                <div className="h-64 sm:h-72 w-full overflow-hidden relative bg-black/40">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{ objectPosition: study.imagePosition || "center center" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent opacity-80" />

                  {/* Client Tag */}
                  <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-navy-950/80 border border-cyan-400/30 text-xs font-mono uppercase text-cyan-300 backdrop-blur-md">
                    {study.client}
                  </div>

                  {/* Impact Metric Pill */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 p-3 rounded-xl bg-navy-950/85 backdrop-blur-md border border-cyan-500/25 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span className="text-xs font-semibold text-white tracking-wide truncate">
                        {study.stats}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider shrink-0 ml-2">
                      Verified
                    </span>
                  </div>
                </div>

                <div className="p-7 sm:p-8">
                  <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2">
                    {study.subtitle}
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                    {study.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-300 font-normal leading-relaxed mb-6">
                    {study.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {study.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-gray-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-7 sm:p-8 pt-0 border-t border-white/10 flex items-center justify-between mt-auto">
                {study.caseStudyPath ? (
                  <Link
                    to={study.caseStudyPath}
                    className="inline-flex items-center gap-2 text-sm font-bold text-cyan-400 hover:text-cyan-300 transition-colors group/cta"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                  </Link>
                ) : (
                  <span className="text-xs text-gray-500 font-mono">
                    Enterprise Case Study Reference
                  </span>
                )}
                <span className="text-xs font-mono text-gray-500 uppercase">
                  {study.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Global Clients Marquee */}
      <TrustedBy />

      {/* Verified Accreditations */}
      <Awards />

      {/* Bottom CTA */}
      <section className="container mx-auto max-w-7xl px-6 py-12">
        <div className="rounded-3xl bg-gradient-to-r from-navy-950 via-cyan-950/30 to-navy-950 border border-cyan-500/30 p-10 sm:p-14 text-center backdrop-blur-2xl shadow-[0_0_40px_rgba(103, 61, 230,0.1)] relative overflow-hidden">
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-white mb-4">
            Let's Build the Next <br /> Case Study Together
          </h2>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto mb-8 font-normal">
            Ready to transform your business with intelligent solutions? Let's create something extraordinary.
          </p>
          <MagneticButton to="/contact" variant="primary" className="!px-8 !py-4 text-base">
            <span>Start Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </MagneticButton>
        </div>
      </section>
    </div>
  );
}
