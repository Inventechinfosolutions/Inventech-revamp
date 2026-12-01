import { useEffect, useRef, useState } from "react";
import { Cpu, Code, Palette, BarChart3, Shield, Cloud } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const services = [
  {
    icon: Cpu,
    title: "AI & Emerging Tech",
    description:
      "Machine learning, automation, and cutting-edge AI solutions for business transformation.",
    gradient: "from-cyan-500/15 via-blue-600/10 to-transparent",
    borderGlow: "hover:border-cyan-400/60 group-hover:shadow-[0_0_30px_rgba(103, 61, 230,0.25)]",
  },
  {
    icon: Code,
    title: "Software Development",
    description:
      "Custom web and mobile applications built with modern frameworks and best practices.",
    gradient: "from-blue-500/15 via-indigo-600/10 to-transparent",
    borderGlow: "hover:border-blue-400/60 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.25)]",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "User-centered design solutions that enhance engagement and drive conversions.",
    gradient: "from-violet-500/15 via-purple-600/10 to-transparent",
    borderGlow: "hover:border-violet-400/60 group-hover:shadow-[0_0_30px_rgba(139,92,246,0.25)]",
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    description:
      "Transform raw data into actionable insights with advanced analytics and visualization.",
    gradient: "from-emerald-500/15 via-teal-600/10 to-transparent",
    borderGlow: "hover:border-emerald-400/60 group-hover:shadow-[0_0_30px_rgba(16,185,129,0.25)]",
  },
  {
    icon: Shield,
    title: "Cyber Security",
    description:
      "Comprehensive security solutions to protect your digital assets and data.",
    gradient: "from-amber-500/15 via-orange-600/10 to-transparent",
    borderGlow: "hover:border-amber-400/60 group-hover:shadow-[0_0_30px_rgba(245,158,11,0.25)]",
  },
  {
    icon: Cloud,
    title: "IT Outsourcing & Cloud",
    description:
      "Scalable cloud infrastructure and managed IT services for business continuity.",
    gradient: "from-sky-500/15 via-cyan-600/10 to-transparent",
    borderGlow: "hover:border-sky-400/60 group-hover:shadow-[0_0_30px_rgba(14,165,233,0.25)]",
  },
];

function ServiceCard({
  service,
  index,
  visible,
}: {
  service: (typeof services)[number];
  index: number;
  visible: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const reduceMotion = useReducedMotion();
  const Icon = service.icon;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || reduceMotion) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setTilt({
      rotateX: ((y - centerY) / centerY) * -8,
      rotateY: ((x - centerX) / centerX) * 8,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.div
      className="h-full"
      initial={{ opacity: 0, y: reduceMotion ? 0 : 48 }}
      animate={
        visible
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: reduceMotion ? 0 : 48 }
      }
      transition={
        reduceMotion
          ? { duration: 0.2, delay: 0 }
          : {
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
              delay: index * 0.1,
              
            }
      }
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale3d(${
            isHovered && !reduceMotion ? 1.02 : 1
          }, ${isHovered && !reduceMotion ? 1.02 : 1}, 1)`,
          transition: isHovered
            ? "transform 0.1s ease-out"
            : "transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)",
        }}
        className={`relative h-full rounded-2xl p-7 md:p-8 bg-navy-950/70 border border-white/10 backdrop-blur-xl overflow-hidden flex flex-col transition-colors duration-300 group ${service.borderGlow}`}
      >
        {isHovered && !reduceMotion && (
          <div
            className="absolute pointer-events-none -inset-px rounded-2xl"
            style={{
              background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(103, 61, 230, 0.12), transparent 70%)`,
            }}
          />
        )}

        <div
          className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-50 group-hover:opacity-100 transition-opacity pointer-events-none`}
        />

        <div className="relative z-10">
          <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 group-hover:border-cyan-400/40 text-cyan-400 group-hover:text-cyan-300 group-hover:scale-110 transition-all duration-300 shadow-md w-fit mb-6">
            <Icon className="w-6 h-6" />
          </div>

          <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
            {service.title}
          </h3>

          <p className="text-sm md:text-base text-gray-300 leading-relaxed font-normal">
            {service.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function ServicesWeProvide() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -12% 0px",
      }
    );

    observer.observe(trigger);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 md:py-28 relative overflow-hidden" id="services">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-cyan-500/5 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="container mx-auto max-w-7xl px-6">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-3 md:mb-4">
            Services We Provide
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Comprehensive technology solutions for modern businesses
          </p>
        </div>

        <div ref={triggerRef} className="h-px w-full" aria-hidden="true" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              index={index}
              visible={visible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
