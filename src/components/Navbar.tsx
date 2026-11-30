import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  Layers,
  Cpu,
  Users,
  Compass,
  HeartHandshake,
} from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [insightsOpen, setInsightsOpen] = useState(false);
  const [servicesMobileOpen, setServicesMobileOpen] = useState(false);
  const [insightsMobileOpen, setInsightsMobileOpen] = useState(false);

  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
    setInsightsOpen(false);
    setServicesMobileOpen(false);
    setInsightsMobileOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const serviceCategories = [
    {
      title: "IT Services",
      desc: "Consulting Services We Provide",
      path: "/services",
      icon: Cpu,
    },
    {
      title: "IT Consultancy",
      desc: "Key Offerings & Managed IT",
      path: "/consulting",
      icon: Layers,
    },
  ];

  const insightLinks = [
    {
      title: "About Us",
      desc: "Our Story & Mission",
      path: "/about",
      icon: Compass,
    },
    {
      title: "CEO Message",
      desc: "Vision & Leadership",
      path: "/ceo-message",
      icon: Users,
    },
    {
      title: "Culture & Events",
      desc: "Life at InvenTech",
      path: "/culture",
      icon: HeartHandshake,
    },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-navy-950/80 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)] py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto max-w-7xl px-6 flex items-center justify-between">
          {/* Logo with futuristic glow */}
          <Link to="/" className="group flex items-center gap-3 relative z-50">
            <div className="relative">
              <img
                src="/inventech-logo.png"
                alt="InvenTech Info Solutions"
                className="h-9 sm:h-10 w-auto object-contain brightness-125 saturate-125 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-cyan-400/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-wide">
            <Link
              to="/"
              className={`relative py-1 transition-colors duration-200 ${
                isActive("/") ? "text-cyan-400 font-semibold" : "text-gray-300 hover:text-white"
              }`}
            >
              Home
              {isActive("/") && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
              )}
            </Link>

            {/* Services Mega Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                className={`flex items-center gap-1.5 py-1 transition-colors duration-200 cursor-pointer ${
                  isActive("/services") || isActive("/consulting")
                    ? "text-cyan-400 font-semibold"
                    : "text-gray-300 hover:text-white"
                }`}
                aria-expanded={servicesOpen}
              >
                Services
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180 text-cyan-400" : ""
                  }`}
                />
              </button>

              {/* Services Mega Menu Dropdown */}
              {servicesOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-80 animate-fadeIn">
                  <div className="p-3 rounded-2xl bg-navy-950/95 backdrop-blur-2xl border border-cyan-500/20 shadow-2xl shadow-cyan-500/10 space-y-1">
                      {serviceCategories.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.title}
                          to={item.path}
                          className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.06] transition-colors group/sub"
                        >
                          <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover/sub:bg-cyan-400 group-hover/sub:text-navy-950 transition-colors">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-white group-hover/sub:text-cyan-300 transition-colors">
                              {item.title}
                            </div>
                            <div className="text-[11px] text-gray-400 leading-tight">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/portfolio"
              className={`relative py-1 transition-colors duration-200 ${
                isActive("/portfolio") ? "text-cyan-400 font-semibold" : "text-gray-300 hover:text-white"
              }`}
            >
              Portfolio
              {isActive("/portfolio") && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
              )}
            </Link>

            <Link
              to="/blog"
              className={`relative py-1 transition-colors duration-200 ${
                isActive("/blog") ? "text-cyan-400 font-semibold" : "text-gray-300 hover:text-white"
              }`}
            >
              Blog
              {isActive("/blog") && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
              )}
            </Link>

            {/* Insights Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setInsightsOpen(true)}
              onMouseLeave={() => setInsightsOpen(false)}
            >
              <button
                type="button"
                className={`flex items-center gap-1.5 py-1 transition-colors duration-200 cursor-pointer ${
                  isActive("/about") || isActive("/ceo-message") || isActive("/culture")
                    ? "text-cyan-400 font-semibold"
                    : "text-gray-300 hover:text-white"
                }`}
                aria-expanded={insightsOpen}
              >
                Insights
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    insightsOpen ? "rotate-180 text-cyan-400" : ""
                  }`}
                />
              </button>

              {insightsOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-72 animate-fadeIn">
                  <div className="p-3 rounded-2xl bg-navy-950/95 backdrop-blur-2xl border border-cyan-500/20 shadow-2xl shadow-cyan-500/10 space-y-1">
                    {insightLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.title}
                          to={item.path}
                          className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.06] transition-colors group/sub"
                        >
                          <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover/sub:bg-cyan-400 group-hover/sub:text-navy-950 transition-colors">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-white group-hover/sub:text-cyan-300 transition-colors">
                              {item.title}
                            </div>
                            <div className="text-[11px] text-gray-400 leading-tight">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/contact"
              className={`relative py-1 transition-colors duration-200 ${
                isActive("/contact") ? "text-cyan-400 font-semibold" : "text-gray-300 hover:text-white"
              }`}
            >
              Contact Us
              {isActive("/contact") && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
              )}
            </Link>
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden relative z-50 p-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white hover:text-cyan-400 hover:border-cyan-400/40 transition-colors"
            aria-label="Toggle navigation"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-navy-950/98 backdrop-blur-2xl flex flex-col justify-between pt-28 pb-10 px-8 lg:hidden overflow-y-auto animate-fadeIn">
          <div className="space-y-6 max-w-md mx-auto w-full">
            <Link
              to="/"
              className={`block text-2xl font-display font-bold ${
                isActive("/") ? "text-cyan-400" : "text-white"
              }`}
            >
              Home
            </Link>

            {/* Services Mobile Accordion */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setServicesMobileOpen(!servicesMobileOpen)}
                className="flex items-center justify-between w-full text-2xl font-display font-bold text-white text-left"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    servicesMobileOpen ? "rotate-180 text-cyan-400" : ""
                  }`}
                />
              </button>
              {servicesMobileOpen && (
                <div className="pl-4 space-y-3 border-l-2 border-cyan-500/30 animate-fadeIn">
                  <Link
                    to="/services"
                    className="block text-base text-gray-300 hover:text-cyan-400"
                  >
                    IT Services
                  </Link>
                  <Link
                    to="/consulting"
                    className="block text-base text-gray-300 hover:text-cyan-400"
                  >
                    IT Consultancy
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/portfolio"
              className={`block text-2xl font-display font-bold ${
                isActive("/portfolio") ? "text-cyan-400" : "text-white"
              }`}
            >
              Portfolio
            </Link>

            <Link
              to="/blog"
              className={`block text-2xl font-display font-bold ${
                isActive("/blog") ? "text-cyan-400" : "text-white"
              }`}
            >
              Blog
            </Link>

            {/* Insights Mobile Accordion */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setInsightsMobileOpen(!insightsMobileOpen)}
                className="flex items-center justify-between w-full text-2xl font-display font-bold text-white text-left"
              >
                <span>Insights</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    insightsMobileOpen ? "rotate-180 text-cyan-400" : ""
                  }`}
                />
              </button>
              {insightsMobileOpen && (
                <div className="pl-4 space-y-3 border-l-2 border-cyan-500/30 animate-fadeIn">
                  <Link
                    to="/about"
                    className="block text-base text-gray-300 hover:text-cyan-400"
                  >
                    About Us
                  </Link>
                  <Link
                    to="/ceo-message"
                    className="block text-base text-gray-300 hover:text-cyan-400"
                  >
                    CEO Message
                  </Link>
                  <Link
                    to="/culture"
                    className="block text-base text-gray-300 hover:text-cyan-400"
                  >
                    Culture & Events
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/contact"
              className={`block text-2xl font-display font-bold ${
                isActive("/contact") ? "text-cyan-400" : "text-white"
              }`}
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Footer Info */}
          <div className="max-w-md mx-auto w-full pt-8 border-t border-white/10 text-xs text-gray-400 flex items-center justify-between">
            <span>InvenTech Info Solutions</span>
            <span>connect@inventechinfo.com</span>
          </div>
        </div>
      )}
    </>
  );
}
