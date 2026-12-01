import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Cpu,
  Search,
  PenTool,
  Shield,
  Cloud,
  Wrench,
  Smartphone,
  Database,
  Settings,
  Landmark,
  Factory,
  Wallet,
  ShoppingBag,
  HeartPulse,
  Building2,
  ArrowRight,
  Quote,
  Star,
  ExternalLink,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeading from "../components/SectionHeading";
import MagneticButton from "../components/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);

  const techMarquee = ["React", "Angular", "Python", "Java", "Hadoop", "Azure", "AWS", "GCP", "TensorFlow", "Kubernetes", "GraphQL", "PostgreSQL"];

  const serviceOfferings = [
    {
      icon: Cpu,
      title: "AI-Powered Product Engineering",
      desc: "Custom product, ML integration, automated workflows, and scalable architectures",
      tags: ["Custom Products", "ML Integration", "Scalable Architecture"],
    },
    {
      icon: Search,
      title: "Intelligent Testing & DevOps Automation",
      desc: "Predictive defect detection, smart pipelines, zero-downtime releases",
      tags: ["Defect Detection", "Smart Pipelines", "Zero Downtime"],
    },
    {
      icon: PenTool,
      title: "AI-Enhanced UX & Digital Experience Design",
      desc: "Adaptive UI, personalization engines, behavior analytics",
      tags: ["Adaptive UI", "Personalization", "Analytics"],
    },
    {
      icon: Shield,
      title: "Cyber Defense & Zero-Trust Security",
      desc: "Threat prediction, anomaly detection, SOC automation",
      tags: ["Threat Prediction", "Anomaly Detection", "SOC Automation"],
    },
    {
      icon: Cloud,
      title: "Enterprise Cloud + Data Intelligence",
      desc: "AI dashboards, data lakes, forecasting models, BI insights",
      tags: ["AI Dashboards", "Data Lakes", "BI Insights"],
    },
    {
      icon: Wrench,
      title: "Automation & Smart Workforce Platform",
      desc: "Self-healing systems, AI bots, process optimization",
      tags: ["Self-Healing", "AI Bots", "Process Optimization"],
    },
  ];

  const managedServices = [
    {
      icon: Database,
      title: "Predictive IT Operations (AIOps)",
      desc: "Proactive monitoring and automated healing.",
    },
    {
      icon: Smartphone,
      title: "Smart IT Support Agents (GenAI)",
      desc: "24/7 intelligent assistance and resolution.",
    },
    {
      icon: Cloud,
      title: "Cloud Cost Optimization with AI",
      desc: "Intelligent resource management and savings.",
    },
    {
      icon: Settings,
      title: "Modernization of Legacy Systems",
      desc: "Seamless transformation to modern architecture",
    },
  ];

  const industries = [
    { icon: Landmark, name: "Govt. Sector", desc: "Civic portals & public systems" },
    { icon: Factory, name: "Manufacturing", desc: "IoT & predictive maintenance" },
    { icon: Wallet, name: "FinTech", desc: "Auditing & ledger automation" },
    { icon: ShoppingBag, name: "Retail", desc: "Omnichannel workforce hubs" },
    { icon: HeartPulse, name: "Healthcare", desc: "Compliant medical telemetry" },
    { icon: Building2, name: "Smart Cities", desc: "GIS & spatial asset tracking" },
  ];

  const aiUseCases = [
    {
      image: "/KITS Startup–Government Bridge.png",
      title: "Automated Auditing System for Public Sector",
      desc: "Streamlined compliance and audit processes with AI-powered analysis",
      project: "KSAAD Project",
      caseStudyPath: "/case-study/ksaad",
    },
    {
      image: "/keonics-project.png",
      title: "AI-Driven Training Management & Exam Platform",
      desc: "Intelligent learning paths and automated assessment systems",
      project: "KEONICS Project",
      caseStudyPath: "/case-study/keonics",
    },
    {
      image: "/ksaad-project.png",
      title: "Startup Synergy: Innovation & Problem Resolution Portal",
      desc: "AI-powered startup hub enabling collaboration, innovation, and growth across Karnataka's ecosystem.",
      project: "KITS",
      caseStudyPath: null,
    },
    {
      image: "/bda-grievance-portal.png",
      title: "Big Data Analytics & Grievance Management Portal",
      desc: "Web-based portal for SOP-based grievance handling with role-based workflows, SLA tracking, and audit trails.",
      project: "BDA Project",
      caseStudyPath: "/case-study/bda",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".services-hero-anim",
        { y: 35, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power3.out" }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="pt-28 pb-20 relative z-10">
      {/* Background ambient lighting */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-gradient-to-b from-cyan-500/10 via-blue-600/5 to-transparent blur-[160px] pointer-events-none -z-10" />

      {/* Services Hero */}
      <section className="container mx-auto max-w-7xl px-6 min-h-[75vh] flex flex-col justify-center items-center text-center">
        <div className="services-hero-anim inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 backdrop-blur-xl mb-6">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs uppercase font-mono tracking-widest text-cyan-300 font-semibold">
            Build Smarter Innovate Faster
          </span>
        </div>

        <h1 className="services-hero-anim text-4xl sm:text-6xl md:text-7xl font-display font-extrabold text-white mb-6 leading-tight max-w-5xl">
          Turn Your Vision Into{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
            AI-Driven Reality
          </span>
        </h1>

        <p className="services-hero-anim text-base sm:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
          From AI automation to advanced analytics, we enable enterprises to unlock resilience, efficiency, and next-level user experiences.
        </p>

        <div className="services-hero-anim flex flex-wrap justify-center gap-5">
          <MagneticButton to="/contact" variant="primary" className="!px-8 !py-4 text-base">
            <span>Let's Build Together</span>
            <ArrowRight className="w-4 h-4 text-cyan-300" />
          </MagneticButton>
          <MagneticButton to="/portfolio" variant="secondary" className="!px-8 !py-4 text-base">
            <span>Explore Portfolio</span>
          </MagneticButton>
        </div>
      </section>

      {/* Section 1: Core Key Offerings */}
      <section className="container mx-auto max-w-7xl px-6 py-20">
        <SectionHeading
          badge="Core Capabilities"
          title="Our Key"
          titleAccent="Service Offerings"
          subtitle="Intelligent solutions that transform your business."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {serviceOfferings.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group rounded-2xl p-8 bg-navy-950/75 border border-white/10 hover:border-cyan-400/50 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_35px_rgba(103, 61, 230,0.15)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-400/30 text-cyan-400 flex items-center justify-center group-hover:bg-cyan-400 group-hover:text-navy-950 transition-colors shadow-sm">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-mono text-gray-500">0{idx + 1}</span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-gray-300 leading-relaxed font-normal mb-6">
                    {service.desc}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2.5 py-1 rounded bg-white/[0.04] border border-white/5 text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Continuous Technology Marquee Banner */}
      <section className="py-12 border-y border-white/10 bg-navy-950/60 backdrop-blur-md relative overflow-hidden my-12">
        <div className="text-center mb-6">
          <span className="text-xs uppercase font-mono tracking-widest text-cyan-400 font-semibold">
            Every solution we build learns, adapts, and evolves
          </span>
        </div>
        <div className="flex overflow-hidden select-none group">
          <div className="flex shrink-0 gap-8 md:gap-12 items-center animate-marquee group-hover:[animation-play-state:paused]">
            {[...techMarquee, ...techMarquee].map((tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className="text-sm md:text-base font-mono uppercase tracking-widest text-gray-400 hover:text-cyan-300 transition-colors whitespace-nowrap"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Managed IT & Operations */}
      <section className="container mx-auto max-w-7xl px-6 py-20" id="solutions">
        <SectionHeading
          badge="Managed Reliability"
          title="Managed IT &"
          titleAccent="AI Transformation"
          subtitle="We enable organizations to operate faster, smarter, safer — powered by automation and intelligence."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {managedServices.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl p-7 bg-navy-950/75 border border-white/10 hover:border-cyan-400/40 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-display font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-white/5 text-[11px] font-mono text-cyan-400/70">
                  Managed Tier 0{idx + 1}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 3: Industry Footprint */}
      <section className="container mx-auto max-w-7xl px-6 py-20">
        <SectionHeading
          badge="Domain Depth"
          title="Our Expertise Across"
          titleAccent="Industries"
          subtitle="Deep regulatory understanding, specialized security protocols, and sector-specific operational leadership."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
          {industries.map((ind) => {
            const Icon = ind.icon;
            return (
              <div
                key={ind.name}
                className="rounded-2xl p-6 bg-navy-950/80 border border-white/10 hover:border-cyan-400/40 backdrop-blur-xl text-center group transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-400/20 text-cyan-400 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:bg-cyan-400 group-hover:text-navy-950 transition-all shadow-md">
                  <Icon className="w-7 h-7" />
                </div>
                <h4 className="text-sm font-display font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                  {ind.name}
                </h4>
                <p className="text-[11px] text-gray-400 leading-tight">
                  {ind.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 4: Featured Transformation Stories */}
      <section className="container mx-auto max-w-7xl px-6 py-20">
        <SectionHeading
          badge="Proven Impact"
          title="Featured AI"
          titleAccent="Use Cases"
          subtitle="Real world impact we create today"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {aiUseCases.map((useCase) => (
            <div
              key={useCase.title}
              className="group rounded-2xl bg-navy-950/75 border border-white/10 hover:border-cyan-400/50 backdrop-blur-xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_10px_30px_rgba(103, 61, 230,0.15)] flex flex-col justify-between"
            >
              <div>
                <div className="h-44 w-full overflow-hidden relative">
                  <img
                    src={useCase.image}
                    alt={useCase.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 text-[10px] font-mono uppercase tracking-wider text-cyan-300 px-2.5 py-1 rounded bg-navy-950/80 backdrop-blur-md border border-cyan-400/30">
                    {useCase.project}
                  </span>
                </div>

                <div className="p-6">
                  <h4 className="text-base font-display font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors leading-snug">
                    {useCase.title}
                  </h4>
                  <p className="text-xs text-gray-300 leading-relaxed font-normal">
                    {useCase.desc}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                {useCase.caseStudyPath ? (
                  <Link
                    to={useCase.caseStudyPath}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ) : (
                  <Link
                    to="/portfolio"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <span>Explore in Portfolio</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: Client Testimonials */}
      <section className="container mx-auto max-w-5xl px-6 py-20">
        <SectionHeading
          badge="Executive Trust"
          title="What Our"
          titleAccent="Clients Say"
          subtitle="Direct perspectives from enterprise leaders who partner with InvenTech for their mission-critical systems."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              name: "Michael Waso",
              role: "CEO, Paperless Knowledge, Inc.",
              quote:
                "InvenTech has been a trusted partner delivering reliable, innovative technology solutions with strong execution and technical expertise.",
            },
            {
              name: "Robert Bieniek",
              role: "CEO, Customized Solutions Inc.",
              quote:
                "InvenTech has been a trusted partner for over a decade, delivering scalable infrastructure and application solutions with strong technical expertise and a consistent commitment to client success.",
            },
          ].map((t) => (
            <div
              key={t.name}
              className="rounded-2xl p-8 bg-navy-950/80 border border-white/10 hover:border-cyan-400/40 backdrop-blur-xl transition-all duration-300 relative group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1 text-cyan-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-cyan-400" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-gray-500" />
                </div>
                <blockquote className="text-sm text-gray-200 leading-relaxed italic mb-6">
                  “{t.quote}”
                </blockquote>
              </div>
              <div>
                <h4 className="text-base font-display font-bold text-white">{t.name}</h4>
                <p className="text-xs text-cyan-400">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="container mx-auto max-w-7xl px-6 py-12">
        <div className="rounded-3xl bg-gradient-to-r from-navy-950 via-cyan-950/30 to-navy-950 border border-cyan-500/30 p-10 sm:p-14 text-center backdrop-blur-2xl shadow-[0_0_40px_rgba(103, 61, 230,0.1)] relative overflow-hidden">
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-white mb-4">
            Let's automate your business and build intelligent products together.
          </h2>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto mb-8 font-normal">
            Schedule an architectural review with our engineering leadership to plan your digital modernization strategy.
          </p>
          <MagneticButton to="/contact" variant="primary" className="!px-8 !py-4 text-base">
            <span>Schedule Strategy Call</span>
            <ArrowRight className="w-4 h-4" />
          </MagneticButton>
        </div>
      </section>
    </div>
  );
}
