import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Linkedin, Twitter, Globe } from "lucide-react";

const SOCIAL_LINKS = [
  { id: "google", href: "https://maps.app.goo.gl/JETN7PRoGTP8uMU79", label: "Google Maps", icon: Globe },
  { id: "linkedin", href: "https://www.linkedin.com/company/inventech-info-solutions/posts/?feedView=all", label: "LinkedIn", icon: Linkedin },
  { id: "twitter", href: "https://twitter.com/InvenTechInfo", label: "Twitter", icon: Twitter },
];

export default function Footer() {
  return (
    <footer className="relative bg-navy-950 border-t border-white/10 pt-20 pb-12 overflow-hidden z-20">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-cyan-500/5 blur-[160px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" className="inline-block">
              <img
                src="/inventech-logo.png"
                alt="InvenTech"
                className="h-10 w-auto object-contain brightness-125 saturate-125"
              />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Innovating the future through AI-powered digital solutions.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {SOCIAL_LINKS.map(({ id, href, label, icon: Icon }) => (
                <a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-500/10 text-gray-300 hover:text-cyan-300 flex items-center justify-center transition-all duration-300 shadow-sm"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services Col */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-display font-bold text-sm tracking-wider uppercase text-cyan-400">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/services" className="text-gray-400 hover:text-white transition-colors">
                  IT Services
                </Link>
              </li>
              <li>
                <Link to="/consulting" className="text-gray-400 hover:text-white transition-colors">
                  IT Consultancy
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-gray-400 hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Col */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-display font-bold text-sm tracking-wider uppercase text-cyan-400">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/culture" className="text-gray-400 hover:text-white transition-colors">
                  Culture & Events
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-400 hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us Col */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-display font-bold text-sm tracking-wider uppercase text-cyan-400">
              Contact Us
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-gray-400 leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>#296/D/2/56, 2nd Floor, 9th Main Road, 5th Block, Jayanagar, Bangalore. Karnataka, India - 560 011</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                <a href="tel:+918026535959" className="hover:text-cyan-300 transition-colors">
                  +91 80-26535959
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <a href="mailto:connect@inventechinfo.com" className="hover:text-cyan-300 transition-colors">
                  connect@inventechinfo.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Sub-Footer */}
        <div className="pt-8 text-center text-xs text-gray-500 font-mono">
          <div>
            © {new Date().getFullYear()} Inventech Info Solution Pvt Ltd. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
