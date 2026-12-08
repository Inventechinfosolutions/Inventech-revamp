import {
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [insightsOpen, setInsightsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [servicesMobileOpen, setServicesMobileOpen] = useState(false);
  const [insightsMobileOpen, setInsightsMobileOpen] = useState(false);

  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setServicesOpen(false);
    setInsightsOpen(false);
    setServicesMobileOpen(false);
    setInsightsMobileOpen(false);
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isOpen) {
      setServicesMobileOpen(false);
      setInsightsMobileOpen(false);
    }
  }, [isOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <div
        className={`nav-float-wrap pointer-events-auto mx-auto ${
          scrolled ? "is-scrolled" : ""
        }`}
      >
        <nav
          className={`nav-shell relative flex items-center justify-between ${
            scrolled ? "is-scrolled" : ""
          }`}
        >
          {/* Glass plate fades only — no border width animation */}
          <div
            className={`nav-glass-plate ${scrolled ? "is-on" : ""}`}
            aria-hidden
          />

          <Link
            to="/"
            className="relative z-10 flex items-center overflow-hidden h-9 md:h-10 shrink-0"
          >
            <img
              src="/inventech-logo.png"
              alt="InvenTech"
              className={`nav-logo w-auto object-contain brightness-125 saturate-125 ${
                scrolled ? "is-scrolled" : ""
              }`}
            />
          </Link>

          {/* Desktop Menu */}
          <div
            className={`relative z-10 hidden md:flex items-center text-sm font-medium ${
              scrolled ? "gap-7 text-stone-200" : "gap-10 text-gray-300"
            }`}
          >
            <Link
              to="/"
              className={`neon-underline hover:text-white transition-all pb-1 ${
                isActive("/") ? "text-white active" : ""
              }`}
            >
              Home
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesOpen((v) => !v)}
                className={`neon-underline hover:text-white transition-all pb-1 flex items-center gap-1 bg-transparent border-none cursor-pointer text-inherit font-inherit ${
                  isActive("/services") || isActive("/consulting")
                    ? "text-white active"
                    : ""
                }`}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
              >
                Services
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {servicesOpen && (
                <div className="absolute top-full left-0 mt-0 pt-3 w-80 z-50">
                  <div className="nav-dropdown overflow-hidden py-2">
                    <Link
                      to="/services"
                      onClick={() => setServicesOpen(false)}
                      className="block px-4 py-3 hover:bg-white/10 transition-colors cursor-pointer border-none"
                    >
                      <div className="text-white font-semibold">IT Services</div>
                      <div className="text-stone-400 text-xs">
                        Consulting Services We Provide
                      </div>
                    </Link>
                    <Link
                      to="/consulting"
                      onClick={() => setServicesOpen(false)}
                      className="block px-4 py-3 hover:bg-white/10 transition-colors cursor-pointer border-none"
                    >
                      <div className="text-white font-semibold">IT Consultancy</div>
                      <div className="text-stone-400 text-xs">
                        Key Offerings & Managed IT
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/portfolio"
              className={`neon-underline hover:text-white transition-all pb-1 ${
                isActive("/portfolio") ? "text-white active" : ""
              }`}
            >
              Portfolio
            </Link>

            <Link
              to="/blog"
              className={`neon-underline hover:text-white transition-all pb-1 ${
                isActive("/blog") ? "text-white active" : ""
              }`}
            >
              Blog
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setInsightsOpen(true)}
              onMouseLeave={() => setInsightsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setInsightsOpen((v) => !v)}
                className={`neon-underline hover:text-white transition-all pb-1 flex items-center gap-1 bg-transparent border-none cursor-pointer text-inherit font-inherit ${
                  isActive("/about") ||
                  isActive("/ceo-message") ||
                  isActive("/culture")
                    ? "text-white active"
                    : ""
                }`}
                aria-expanded={insightsOpen}
                aria-haspopup="true"
              >
                Insights
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    insightsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {insightsOpen && (
                <div className="absolute top-full right-0 mt-0 pt-3 w-64 z-50">
                  <div className="nav-dropdown overflow-hidden py-2">
                    <Link
                      to="/about"
                      onClick={() => setInsightsOpen(false)}
                      className="block px-4 py-3 hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <div className="text-white font-semibold">About Us</div>
                      <div className="text-stone-400 text-xs">Our Story & Mission</div>
                    </Link>
                    <Link
                      to="/ceo-message"
                      onClick={() => setInsightsOpen(false)}
                      className="block px-4 py-3 hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <div className="text-white font-semibold">CEO Message</div>
                      <div className="text-stone-400 text-xs">Vision & Leadership</div>
                    </Link>
                    <Link
                      to="/culture"
                      onClick={() => setInsightsOpen(false)}
                      className="block px-4 py-3 hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <div className="text-white font-semibold">Culture & Events</div>
                      <div className="text-stone-400 text-xs">Life at InvenTech</div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link to="/contact" className="nav-cta-pill">
              Contact Us
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            className={`relative z-10 md:hidden text-white ${
              scrolled
                ? "h-10 w-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center"
                : ""
            }`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={22} /> : <Menu size={24} />}
          </button>

          {/* Mobile Menu */}
          {isOpen && (
            <div
              className={`absolute left-0 right-0 md:hidden z-50 ${
                scrolled ? "top-[calc(100%+0.5rem)]" : "top-full mt-2"
              }`}
            >
              <div className="nav-mobile-panel p-5 mx-0">
                <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
                  <Link
                    to="/"
                    onClick={() => setIsOpen(false)}
                    className={`block w-full text-left font-medium text-sm hover:text-white transition-all ${
                      isActive("/") ? "text-white" : "text-stone-400"
                    }`}
                  >
                    Home
                  </Link>

                  <div className="flex flex-col gap-1">
                    <button
                      type="button"
                      onClick={() => setServicesMobileOpen((v) => !v)}
                      className="flex items-center justify-between w-full text-left font-medium text-sm text-stone-400 hover:text-white transition-colors py-1"
                      aria-expanded={servicesMobileOpen}
                    >
                      <span>Services</span>
                      <ChevronDown
                        className={`w-3 h-3 transition-transform ${
                          servicesMobileOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {servicesMobileOpen && (
                      <div className="pl-3 border-l border-white/15 flex flex-col gap-3 mt-2">
                        <Link
                          to="/services"
                          onClick={() => setIsOpen(false)}
                          className="text-sm text-stone-400 hover:text-white transition-colors"
                        >
                          IT Services
                        </Link>
                        <Link
                          to="/consulting"
                          onClick={() => setIsOpen(false)}
                          className="text-sm text-stone-400 hover:text-white transition-colors"
                        >
                          IT Consultancy
                        </Link>
                      </div>
                    )}
                  </div>

                  <Link
                    to="/portfolio"
                    onClick={() => setIsOpen(false)}
                    className={`block w-full text-left font-medium text-sm hover:text-white transition-all ${
                      isActive("/portfolio") ? "text-white" : "text-stone-400"
                    }`}
                  >
                    Portfolio
                  </Link>
                  <Link
                    to="/blog"
                    onClick={() => setIsOpen(false)}
                    className={`block w-full text-left font-medium text-sm hover:text-white transition-all ${
                      isActive("/blog") ? "text-white" : "text-stone-400"
                    }`}
                  >
                    Blog
                  </Link>

                  <div className="flex flex-col gap-1">
                    <button
                      type="button"
                      onClick={() => setInsightsMobileOpen((v) => !v)}
                      className="flex items-center justify-between w-full text-left font-medium text-sm text-stone-400 hover:text-white transition-colors py-1"
                      aria-expanded={insightsMobileOpen}
                    >
                      <span>Insights</span>
                      <ChevronDown
                        className={`w-3 h-3 transition-transform ${
                          insightsMobileOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {insightsMobileOpen && (
                      <div className="pl-3 border-l border-white/15 flex flex-col gap-3 mt-2">
                        <Link
                          to="/about"
                          onClick={() => setIsOpen(false)}
                          className="text-sm text-stone-400 hover:text-white transition-colors"
                        >
                          About Us
                        </Link>
                        <Link
                          to="/ceo-message"
                          onClick={() => setIsOpen(false)}
                          className="text-sm text-stone-400 hover:text-white transition-colors"
                        >
                          CEO Message
                        </Link>
                        <Link
                          to="/culture"
                          onClick={() => setIsOpen(false)}
                          className="text-sm text-stone-400 hover:text-white transition-colors"
                        >
                          Culture & Events
                        </Link>
                      </div>
                    )}
                  </div>

                  <Link
                    to="/contact"
                    onClick={() => setIsOpen(false)}
                    className="nav-cta-pill text-center mt-1"
                  >
                    Contact Us
                  </Link>
                </nav>
              </div>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
