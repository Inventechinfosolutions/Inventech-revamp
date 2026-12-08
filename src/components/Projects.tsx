import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

type Project = {
  title: string;
  shortTitle: string;
  category: string;
  image: string;
  tag: string;
  zone: string;
  caseStudyPath: string | null;
  imagePosition?: string;
};

const projects: Project[] = [
  {
    title: "KEONICS Marketplace Procurement",
    shortTitle: "KEONICS Marketplace",
    category:
      "AI-powered procurement platform boosting transparency, speed, and innovation in government operations.",
    image: "/keonics-project.png",
    tag: "GovTech",
    zone: "Platform",
    caseStudyPath: "/case-study/keonics",
    imagePosition: "center 40%",
  },
  {
    title: "KSAAD Audit & Accounts Dashboard",
    shortTitle: "KSAAD Audit Dashboard",
    category:
      "Real-time auditing, compliance tracking, and comprehensive financial reporting.",
    image: "/ksaad-project.png",
    tag: "FinTech",
    zone: "Finance",
    caseStudyPath: "/case-study/ksaad",
    imagePosition: "center 35%",
  },
  {
    title: "BDA - Grievance Management Portal",
    shortTitle: "BDA Grievance Portal",
    category:
      "SOP-based grievance handling with role workflows, SLA tracking, and audit trails.",
    image: "/bda-grievance-portal.png",
    tag: "GovTech",
    zone: "Civic",
    caseStudyPath: "/case-study/bda",
  },
  {
    title: "BDA - CA Site Allotment Portal",
    shortTitle: "CA Site Allotment",
    category:
      "Digitised tracking of Civic Amenity sites with transparent allotment workflows.",
    image: "/moments/cas-site-allotment-portal.png",
    tag: "GovTech",
    zone: "Land",
    caseStudyPath: null,
  },
  {
    title: "IEBA Workforce Management Hub",
    shortTitle: "IEBA Workforce Hub",
    category:
      "Time tracking, employee management, payroll, and intelligent reporting in one hub.",
    image: "/ieba-workforce-management-hub-card.png",
    tag: "Retail",
    zone: "People",
    caseStudyPath: null,
    imagePosition: "center center",
  },
  {
    title: "KITS Startup–Government Bridge",
    shortTitle: "KITS Gov Bridge",
    category:
      "AI platform helping governments discover solutions and collaborate with industry faster.",
    image: "/KITS Startup–Government Bridge.png",
    tag: "GovTech",
    zone: "Connect",
    caseStudyPath: null,
  },
];

function ProjectPanelContent({
  project,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  const n = String(index + 1).padStart(2, "0");
  const t = String(total).padStart(2, "0");
  const canOpen = Boolean(project.caseStudyPath);

  return (
    <>
      <img
        src={project.image}
        alt=""
        className="projects-strip__img"
        style={{
          objectPosition: project.imagePosition ?? "center 35%",
        }}
        loading="lazy"
        decoding="async"
      />
      <div className="projects-strip__veil" aria-hidden />
      <div className="projects-strip__shade" aria-hidden />
      <div className="projects-strip__frame" aria-hidden>
        <span className="projects-strip__corner projects-strip__corner--tl" />
        <span className="projects-strip__corner projects-strip__corner--br" />
      </div>

      <div className="projects-strip__hud">
        <span className="projects-strip__zone">{project.zone}</span>
        <span className="projects-strip__rule" aria-hidden />
        <h3 className="projects-strip__title font-display">
          {project.shortTitle}
        </h3>
        <p className="projects-strip__copy">{project.category}</p>
        <span className="projects-strip__cta-row">
          <span>{canOpen ? "View Case Study" : "Coming Soon"}</span>
          <ArrowRight size={16} />
        </span>
      </div>

      <span className="projects-strip__index">
        {n} <span>/ {t}</span>
      </span>
    </>
  );
}

function ProjectPanel({
  project,
  index,
  total,
  reduced,
}: {
  project: Project;
  index: number;
  total: number;
  reduced: boolean;
}) {
  const navigate = useNavigate();
  const btnRef = useRef<HTMLButtonElement>(null);
  const [flyStyle, setFlyStyle] = useState<React.CSSProperties | null>(null);
  const [launching, setLaunching] = useState(false);
  const busyRef = useRef(false);
  const canOpen = Boolean(project.caseStudyPath);

  const openCaseStudy = () => {
    if (!project.caseStudyPath || busyRef.current) return;
    busyRef.current = true;

    if (reduced) {
      navigate(project.caseStudyPath);
      return;
    }

    const el = btnRef.current;
    if (!el) {
      navigate(project.caseStudyPath);
      return;
    }

    const rect = el.getBoundingClientRect();
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const cardCx = rect.left + rect.width / 2;
    const cardCy = rect.top + rect.height / 2;

    // Portal flyer uses true viewport-fixed coords (strip has transform)
    setFlyStyle({
      position: "fixed",
      left: `${rect.left}px`,
      top: `${rect.top}px`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
      margin: 0,
      zIndex: 10000,
      ["--fly-x" as string]: `${cx - cardCx}px`,
      ["--fly-y" as string]: `${cy - cardCy}px`,
    });
    setLaunching(true);
    document.body.classList.add("project-card-fly-lock");
  };

  const onLaunchEnd = (e: React.AnimationEvent<HTMLElement>) => {
    if (e.animationName !== "project-card-fly-center") return;
    document.body.classList.remove("project-card-fly-lock");
    if (project.caseStudyPath) navigate(project.caseStudyPath);
  };

  useEffect(() => {
    return () => {
      document.body.classList.remove("project-card-fly-lock");
    };
  }, []);

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className={`projects-strip__panel home-project-card group/card ${
          canOpen ? "" : "is-muted"
        } ${launching ? "is-source-hidden" : ""}`}
        aria-label={
          canOpen
            ? `${project.title} — View Case Study`
            : `${project.title} — Case study coming soon`
        }
        disabled={launching || !canOpen}
        onClick={openCaseStudy}
      >
        <ProjectPanelContent
          project={project}
          index={index}
          total={total}
        />
      </button>

      {launching &&
        flyStyle &&
        createPortal(
          <>
            <div className="project-card-fly-backdrop" aria-hidden />
            <div
              className="projects-strip__panel home-project-card is-launching"
              style={flyStyle}
              onAnimationEnd={onLaunchEnd}
              aria-hidden
            >
              <ProjectPanelContent
                project={project}
                index={index}
                total={total}
              />
            </div>
          </>,
          document.body
        )}
    </>
  );
}

export default function Projects() {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const travelRef = useRef(0);
  const lastIdxRef = useRef(-1);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    let raf = 0;
    let measuring = false;

    const setCount = (idx: number) => {
      if (idx === lastIdxRef.current) return;
      lastIdxRef.current = idx;
      if (countRef.current) {
        countRef.current.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;
      }
    };

    const applyProgress = () => {
      if (reduced) {
        track.style.transform = "translate3d(0px,0,0)";
        if (progressRef.current) {
          progressRef.current.style.transform = "scaleX(0)";
        }
        setCount(0);
        return;
      }

      const travel = travelRef.current;
      if (travel <= 0) {
        track.style.transform = "translate3d(0px,0,0)";
        return;
      }

      const rect = section.getBoundingClientRect();
      const max = Math.max(1, section.offsetHeight - window.innerHeight);
      const scrolled = Math.min(Math.max(-rect.top, 0), max);
      const progress = scrolled / max;

      track.style.transform = `translate3d(${(-progress * travel).toFixed(1)}px,0,0)`;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      setCount(
        Math.min(
          projects.length - 1,
          Math.round(progress * (projects.length - 1))
        )
      );
    };

    const measure = () => {
      if (measuring) return;
      measuring = true;
      const prevX = track.style.transform;
      track.style.transform = "translate3d(0px,0,0)";
      const travel = Math.max(0, track.scrollWidth - viewport.clientWidth);
      travelRef.current = travel;
      if (!reduced) {
        // Write height directly — avoid React re-render jank
        section.style.height = `${window.innerHeight + travel}px`;
      } else {
        section.style.height = "";
      }
      track.style.transform = prevX || "translate3d(0px,0,0)";
      measuring = false;
      applyProgress();
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        applyProgress();
      });
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(measure, 120);
    };

    measure();
    applyProgress();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const ro = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(onResize)
      : null;
    ro?.observe(track);

    track.querySelectorAll("img").forEach((img) => {
      if (!img.complete) img.addEventListener("load", measure, { once: true });
    });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      ro?.disconnect();
    };
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className={`projects-hscroll ${reduced ? "is-reduced" : ""}`}
      aria-label="Our Impactful Projects"
    >
      <div className="projects-hscroll__stage">
        <div className="projects-hscroll__header">
          <p className="projects-hscroll__eyebrow">Selected work</p>
          <h2 className="projects-hscroll__heading font-display">
            Our Impactful{" "}
            <span className="hero-heading-gold">Projects</span>
          </h2>
        </div>

        <div
          ref={viewportRef}
          className={`projects-hscroll__viewport ${
            reduced ? "is-scroll" : ""
          }`}
        >
          <div ref={trackRef} className="projects-hscroll__track projects-strip">
            {projects.map((project, index) => (
              <ProjectPanel
                key={project.title}
                project={project}
                index={index}
                total={projects.length}
                reduced={reduced}
              />
            ))}
          </div>
        </div>

        <div className="projects-hscroll__tech">
          <div className="projects-hscroll__tech-label">
            <span>The Work</span>
            <span ref={countRef} className="projects-hscroll__tech-count">
              01 / {String(projects.length).padStart(2, "0")}
            </span>
          </div>
          <div className="projects-hscroll__bar" aria-hidden>
            <div ref={progressRef} className="projects-hscroll__bar-fill" />
          </div>
          {!reduced && (
            <p className="projects-hscroll__hint">Scroll to explore</p>
          )}
        </div>
      </div>
    </section>
  );
}
