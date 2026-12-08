import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Linkedin, Twitter, Globe } from "lucide-react";

const SOCIAL_LINKS = [
  {
    id: "google",
    href: "https://maps.app.goo.gl/JETN7PRoGTP8uMU79",
    label: "Google Maps",
    Icon: Globe,
  },
  {
    id: "linkedin",
    href: "https://www.linkedin.com/company/inventech-info-solutions/posts/?feedView=all",
    label: "LinkedIn",
    Icon: Linkedin,
  },
  {
    id: "twitter",
    href: "https://twitter.com/InvenTechInfo",
    label: "Twitter",
    Icon: Twitter,
  },
] as const;

const SERVICE_LINKS = [
  { to: "/services", label: "IT Services" },
  { to: "/consulting", label: "IT Consultancy" },
  { to: "/portfolio", label: "Portfolio" },
] as const;

const COMPANY_LINKS = [
  { to: "/about", label: "About Us" },
  { to: "/culture", label: "Culture & Events" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export default function Footer() {
  const [rotatingIcon, setRotatingIcon] = useState<string | null>(null);

  const handleSocialClick = (id: string) => {
    setRotatingIcon(id);
    setTimeout(() => setRotatingIcon(null), 600);
  };

  return (
    <footer className="site-footer">
      <div className="site-footer-glow" aria-hidden />

      <div className="site-footer-inner">
        <div className="site-footer-cta">
          <div>
            <p className="site-footer-eyebrow">Ready when you are</p>
            <h2 className="site-footer-headline">
              Let&apos;s build what&apos;s next.
            </h2>
          </div>
          <div className="site-footer-cta-actions">
            <Link to="/contact" className="site-footer-btn site-footer-btn-primary">
              Get in Touch
            </Link>
            <Link to="/consulting" className="site-footer-btn site-footer-btn-ghost">
              Book a Consultation
            </Link>
          </div>
        </div>

        <div className="site-footer-grid">
          <div className="site-footer-brand">
            <Link to="/" className="site-footer-logo">
              <img
                src="/inventech-logo.png"
                alt="InvenTech"
              />
            </Link>
            <p className="site-footer-tagline">
              Innovating the future through AI-powered digital solutions.
            </p>
          </div>

          <div>
            <h4 className="site-footer-col-title">Services</h4>
            <ul className="site-footer-links">
              {SERVICE_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="site-footer-col-title">Company</h4>
            <ul className="site-footer-links">
              {COMPANY_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="site-footer-col-title">Contact</h4>
            <ul className="site-footer-contact-list">
              <li>
                <MapPin className="w-3.5 h-3.5" aria-hidden />
                <span>
                  #296/D/2/56, 2nd Floor, 9th Main Road, 5th Block, Jayanagar,
                  Bangalore. Karnataka, India - 560 011
                </span>
              </li>
              <li>
                <Phone className="w-3.5 h-3.5" aria-hidden />
                <a href="tel:+918026535959">+91 80-26535959</a>
              </li>
              <li>
                <Mail className="w-3.5 h-3.5" aria-hidden />
                <a href="mailto:connect@inventechinfo.com">
                  connect@inventechinfo.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer-bottom">
          <p className="site-footer-copy">
            © 2026 Inventech Info Solution Pvt Ltd. All rights reserved.
          </p>
          <div className="site-footer-social">
            {SOCIAL_LINKS.map(({ id, href, label, Icon }) => (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                title={label}
                onClick={() => handleSocialClick(id)}
                className={rotatingIcon === id ? "social-icon-rotate-on-click" : undefined}
                aria-label={label}
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
