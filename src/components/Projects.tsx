import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: string;
  title: string;
  tag: string;
  image: string;
  caseStudyPath?: string;
  description: string;
}

const projects: Project[] = [
  {
    id: "keonics",
    title: "KEONICS Marketplace Procurement",
    tag: "GovTech",
    image: "/keonics-project.png",
    caseStudyPath: "/case-study/keonics",
    description:
      "Built an AI-powered platform to centralize procurement, boosting transparency, speed, and innovation in government operations.",
  },
  {
    id: "ksaad",
    title: "KSAAD Audit & Accounts Dashboard",
    tag: "FinTech",
    image: "/ksaad-project.png",
    caseStudyPath: "/case-study/ksaad",
    description:
      "Advanced financial management system with real-time auditing, compliance tracking, and comprehensive reporting.",
  },
  {
    id: "bda-grievance",
    title: "BDA - Grievance Management Portal",
    tag: "GovTech",
    image: "/bda-grievance-portal.png",
    caseStudyPath: "/case-study/bda",
    description:
      "Web-based portal for SOP-based grievance handling with role-based workflows, SLA tracking, and audit trails.",
  },
  {
    id: "bda-ca-site",
    title: "BDA - CA Site Allotment Portal",
    tag: "GovTech",
    image: "/moments/cas-site-allotment-portal.png",
    description:
      "Web-based platform for digitised tracking of legacy Civic Amenity (CA) sites and automated workflows for the transparent allotment of new sites.",
  },
  {
    id: "ieba-workforce",
    title: "IEBA Workforce Management Hub",
    tag: "Retail",
    image: "/ieba-workforce-management-hub-card.png",
    description:
      "An all-in-one workforce management platform for time tracking, employee management, payroll, and intelligent reporting.",
  },
  {
    id: "kits-startup",
    title: "KITS Startup–Government Bridge",
    tag: "GovTech",
    image: "/KITS Startup–Government Bridge.png",
    description:
      "An AI-powered platform enabling governments to discover solutions, collaborate with industry, and address sector-specific challenges faster and more effectively.",
  },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.tag === activeFilter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".featured-project-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [activeFilter]);

  return (
    <section ref={containerRef} className="py-20 md:py-28 relative overflow-hidden" id="projects">
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="container mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
          <div className="text-center md:text-left mb-0">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Our Impactful Projects
            </h2>
            <p className="text-gray-400 text-lg">
              Transforming businesses through innovative digital solutions
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-navy-950/80 border border-white/10 backdrop-blur-xl w-fit">
            {["All", "GovTech", "FinTech", "Retail"].map((cat) => (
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="featured-project-card group rounded-2xl bg-navy-950/70 border border-white/10 hover:border-cyan-400/50 backdrop-blur-xl overflow-hidden transition-all duration-500 hover:shadow-[0_10px_40px_rgba(103, 61, 230,0.15)] flex flex-col"
            >
              <div className="relative h-64 sm:h-72 lg:h-80 w-full overflow-hidden bg-black/40">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-300" />

                <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-950/80 border border-white/15 backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="text-xs font-mono uppercase tracking-wider text-white">
                    {project.tag}
                  </span>
                </div>
              </div>

              <div className="p-7 sm:p-8 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="text-2xl font-display font-bold text-white mb-4 group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-300 font-normal leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-white/10">
                  {project.caseStudyPath ? (
                    <Link
                      to={project.caseStudyPath}
                      className="inline-flex items-center gap-2 text-sm font-bold text-cyan-400 hover:text-cyan-300 transition-colors group/cta"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                    </Link>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 cursor-default">
                      <span>View Case Study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
