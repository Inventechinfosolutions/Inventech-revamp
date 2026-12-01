import { useRef, useState } from "react";
import { Link } from "react-router-dom";

interface MagneticButtonProps {
  children: React.ReactNode;
  to?: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
}

export default function MagneticButton({
  children,
  to,
  href,
  onClick,
  className = "",
  variant = "primary",
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!buttonRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.35;
    const y = (clientY - (top + height / 2)) * 0.35;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const variantStyles = {
    primary:
      "relative inline-flex items-center justify-center px-8 py-3.5 text-sm md:text-base font-semibold text-white overflow-hidden rounded-full border border-cyan-400/40 bg-gradient-to-r from-cyan-500/20 via-blue-600/20 to-cyan-500/20 backdrop-blur-md shadow-[0_0_25px_rgba(103, 61, 230,0.25)] hover:shadow-[0_0_35px_rgba(103, 61, 230,0.45)] hover:border-cyan-300 transition-all duration-300 group",
    secondary:
      "relative inline-flex items-center justify-center px-8 py-3.5 text-sm md:text-base font-semibold text-gray-200 overflow-hidden rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md hover:bg-white/[0.08] hover:text-white hover:border-white/30 transition-all duration-300 group",
    ghost:
      "relative inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-gray-300 hover:text-cyan-300 transition-colors group",
  };

  const content = (
    <div
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        transition: position.x === 0 ? "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)" : "none",
      }}
      className="inline-block"
    >
      <div className={`${variantStyles[variant]} ${className}`}>
        {/* Subtle shine sweep */}
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </div>
    </div>
  );

  if (to) {
    return <Link to={to} onClick={onClick} className="inline-block">{content}</Link>;
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} className="inline-block">
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className="inline-block bg-transparent border-none p-0 cursor-pointer">
      {content}
    </button>
  );
}
