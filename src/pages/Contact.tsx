import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Send,
  Linkedin,
  Twitter,
  ChevronDown,
  Check,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { useLocation, Link } from "react-router-dom";
import gsap from "gsap";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const CONTACT_SOCIAL_LINKS = [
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

const INQUIRY_OPTIONS = [
  { value: "general", label: "General Inquiry" },
  { value: "project", label: "Start a Project" },
  { value: "partnership", label: "Partnership Opportunity" },
] as const;

const WEB3FORMS_ACCESS_KEY = "b4071e2f-08a4-4391-84b2-272ea2bb3ac2";

const SHOWCASE_CARDS = [
  { label: "Our Office", city: "Bangalore", img: "/Vidhanasoudha.jpeg" },
  { label: "Our Projects", city: "Hyderabad", img: "/hyderabad.jpg" },
  {
    label: "Our Work",
    city: "USA",
    img: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&q=80&w=800",
  },
] as const;

const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.776422283723!2d77.5812136750756!3d12.92208648738876!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae159fe670b09b%3A0xc6b798d8e0cbfdcd!2sInvenTech%20Info%20Solutions%20Pvt%20Ltd.!5e0!3m2!1sen!2sin!4v1770287512471!5m2!1sen!2sin";

const HEADER_SCROLL_OFFSET = 120;

function scrollToElement(id: string) {
  const element = document.getElementById(id);
  if (!element) return;
  const pos =
    element.getBoundingClientRect().top +
    window.pageYOffset -
    HEADER_SCROLL_OFFSET;
  window.scrollTo({ top: pos, behavior: "smooth" });
}

export default function Contact() {
  const reducedMotion = usePrefersReducedMotion();
  const [heroVisible, setHeroVisible] = useState(true);
  const [formVisible, setFormVisible] = useState(false);
  const [infoVisible, setInfoVisible] = useState(false);
  const [locationsVisible, setLocationsVisible] = useState(false);
  const [mapVisible, setMapVisible] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);
  const [rotatingIcon, setRotatingIcon] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    inquiry: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showSendAnim, setShowSendAnim] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const sendBtnRef = useRef<HTMLButtonElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const blastRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const sendAnimResolveRef = useRef<(() => void) | null>(null);
  const sendStartPosRef = useRef({ x: 0, y: 0 });

  const heroRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const locationsRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const playSendAnimation = () =>
    new Promise<void>((resolve) => {
      if (reducedMotion) {
        resolve();
        return;
      }
      const btn = sendBtnRef.current;
      if (btn) {
        const r = btn.getBoundingClientRect();
        sendStartPosRef.current = {
          x: r.left + r.width * 0.72,
          y: r.top + r.height * 0.5,
        };
      }
      sendAnimResolveRef.current = resolve;
      setShowSendAnim(true);
    });

  useEffect(() => {
    if (!showSendAnim) return;

    const plane = planeRef.current;
    const blast = blastRef.current;
    const trail = trailRef.current;
    if (!plane || !blast || !trail) return;

    const { x: startX, y: startY } = sendStartPosRef.current;
    const endX = window.innerWidth * 0.5;
    const endY = window.innerHeight * 0.5;
    const sparks = blast.querySelectorAll(".contact-blast-spark");
    const dots = Array.from(
      trail.querySelectorAll<HTMLElement>(".contact-trail-dot")
    );

    gsap.set(plane, {
      left: startX,
      top: startY,
      xPercent: -50,
      yPercent: -50,
      opacity: 1,
      scale: 0.85,
      rotate: -12,
    });
    gsap.set(blast, {
      left: endX,
      top: endY,
      xPercent: -50,
      yPercent: -50,
      opacity: 0,
    });
    gsap.set(sparks, { opacity: 0, scale: 0, x: 0, y: 0 });
    gsap.set(dots, { opacity: 0, scale: 0 });

    let lastDrop = 0;
    let dropIndex = 0;

    const tl = gsap.timeline({
      onComplete: () => {
        setShowSendAnim(false);
        sendAnimResolveRef.current?.();
        sendAnimResolveRef.current = null;
      },
    });

    tl.to(plane, {
      duration: 0.22,
      scale: 1.15,
      ease: "back.out(2)",
    })
      .to(plane, {
        duration: 1.15,
        left: endX,
        top: endY,
        rotate: 18,
        scale: 1.25,
        ease: "power2.inOut",
        onUpdate: () => {
          const now = performance.now();
          if (now - lastDrop < 38 || dropIndex >= dots.length) return;
          lastDrop = now;
          const x = Number(gsap.getProperty(plane, "left"));
          const y = Number(gsap.getProperty(plane, "top"));
          const dot = dots[dropIndex++];
          gsap.set(dot, { left: x, top: y, opacity: 0.95, scale: 1 });
          gsap.to(dot, {
            duration: 0.55,
            opacity: 0.15,
            scale: 0.55,
            ease: "power1.out",
          });
        },
      })
      .to(plane, {
        duration: 0.14,
        scale: 1.55,
        ease: "power1.in",
      })
      .add(() => {
        gsap.set(blast, { left: endX, top: endY, opacity: 1 });
      })
      .set(plane, { opacity: 0 })
      .to(dots, {
        duration: 0.25,
        opacity: 0,
        scale: 0.2,
        stagger: 0.008,
        ease: "power1.in",
      })
      .to(
        sparks,
        {
          duration: 0.55,
          opacity: 1,
          scale: 1,
          x: (i) => Math.cos((i / 12) * Math.PI * 2) * (70 + (i % 3) * 28),
          y: (i) => Math.sin((i / 12) * Math.PI * 2) * (70 + (i % 3) * 28),
          ease: "power3.out",
          stagger: 0.012,
        },
        "-=0.1"
      )
      .to(
        sparks,
        {
          duration: 0.4,
          opacity: 0,
          scale: 0.15,
          ease: "power2.in",
        },
        "-=0.12"
      );

    return () => {
      tl.kill();
    };
  }, [showSendAnim]);

  const getInquiryLabel = (value: string) =>
    INQUIRY_OPTIONS.find((o) => o.value === value)?.label ??
    "Select Service";

  const validateEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const selectInquiry = (value: string) => {
    setFormData((prev) => ({ ...prev, inquiry: value }));
    setIsDropdownOpen(false);
    if (errors.inquiry) setErrors((prev) => ({ ...prev, inquiry: "" }));
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    if (name === "name") {
      const lettersOnly = value.replace(/[^a-zA-Z\s]/g, "");
      setFormData((prev) => ({ ...prev, [name]: lettersOnly }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full Name is required";
    if (!formData.email.trim() || !validateEmail(formData.email))
      newErrors.email = "Please enter a valid work email";
    if (!formData.inquiry)
      newErrors.inquiry = "Please select an inquiry type";
    if (!formData.message.trim())
      newErrors.message = "Message cannot be empty";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    const submissionData = {
      access_key: WEB3FORMS_ACCESS_KEY,
      name: formData.name,
      email: formData.email,
      company: formData.company || "N/A",
      phone: formData.phone || "N/A",
      "Inquiry Type": getInquiryLabel(formData.inquiry),
      message: formData.message,
      subject: `New Inquiry: ${getInquiryLabel(formData.inquiry)} from ${formData.name}`,
      from_name: "Inventech Portal",
      _template: "basic",
      _ip_address: "false",
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(submissionData),
      });
      const result = await response.json();

      if (result.success) {
        setFormData({
          name: "",
          company: "",
          email: "",
          phone: "",
          inquiry: "",
          message: "",
        });
        await playSendAnimation();
        setShowSuccessModal(true);
      } else {
        const errorMsg =
          result.message || "Something went wrong. Please try again later.";
        alert(`Submission Error: ${errorMsg}`);
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert(
        "Error sending message. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSocialClick = (id: string) => {
    setRotatingIcon(id);
    setTimeout(() => setRotatingIcon(null), 600);
  };

  useEffect(() => {
    setHeroVisible(true);
  }, []);

  useEffect(() => {
    if (location.hash) {
      const hashId = location.hash.slice(1);
      const timer = window.setTimeout(() => scrollToElement(hashId), 100);
      return () => window.clearTimeout(timer);
    }
  }, [location.hash]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    const watch = (
      el: HTMLElement | null,
      onIn: () => void,
      threshold = 0.2
    ) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) onIn();
        },
        { threshold, rootMargin: "0px 0px -50px 0px" }
      );
      observer.observe(el);
      observers.push(observer);
    };

    watch(formRef.current, () => setFormVisible(true));
    watch(infoRef.current, () => setInfoVisible(true));
    watch(locationsRef.current, () => setLocationsVisible(true), 0.15);
    watch(mapRef.current, () => setMapVisible(true), 0.12);
    watch(ctaRef.current, () => setCtaVisible(true), 0.2);

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const fieldErrorClass = (field: string) =>
    errors[field]
      ? "contact-field contact-field-error"
      : "contact-field";

  return (
    <div className="contact-page relative z-10 pb-8 md:pb-10">
      {/* Hero — screenshot layout + planet BG */}
      <section
        ref={heroRef}
        className="contact-hero contact-hero-photo relative overflow-hidden min-h-[62vh] md:min-h-[70vh] flex flex-col justify-center px-6 pt-28 md:pt-32 pb-16 md:pb-20"
      >
        <div className="contact-hero-bg" aria-hidden />
        <div className="contact-hero-shade" aria-hidden />

        <div className="contact-hero-copy relative z-10 w-full max-w-6xl mx-auto">
          <h1
            className={`font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white mb-5 leading-[1.15] ${
              heroVisible
                ? "contact-hero-title-visible"
                : "contact-hero-title-hidden"
            }`}
          >
            Let&apos;s Build the{" "}
            <span className="hero-heading-gold">Future</span> Together
          </h1>
          <p
            className={`text-sm md:text-lg text-stone-300/90 max-w-md mb-9 leading-relaxed ${
              heroVisible
                ? "contact-hero-desc-visible"
                : "contact-hero-desc-hidden"
            }`}
          >
            Tell us about your project and let&apos;s create something
            extraordinary.
          </p>
          <div
            className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 ${
              heroVisible
                ? "contact-hero-buttons-visible"
                : "contact-hero-buttons-hidden"
            }`}
          >
            <button
              type="button"
              onClick={() => scrollToElement("contact-form")}
              className="w-full sm:w-auto btn-luxury px-9 py-3.5 text-sm font-bold tracking-wide transition-all hover:scale-105 active:scale-95"
            >
              Start a Project
            </button>
            <button
              type="button"
              onClick={() => scrollToElement("contact-form")}
              className="w-full sm:w-auto btn-gold-border px-9 py-3.5 text-sm font-bold tracking-wide transition-all hover:scale-105 active:scale-95"
            >
              Book Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Form + info — overlapping glass cards */}
      <section className="contact-main-section relative z-20 px-4 md:px-6 py-12 md:py-16">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-5 md:gap-6 items-stretch">
            <article
              ref={formRef}
              id="contact-form"
              className={`contact-form-card contact-glass-card h-full scroll-mt-28 ${
                formVisible ? "contact-form-visible" : "contact-form-hidden"
              }`}
            >
              <span className="insight-card-sheen" aria-hidden />
              <div className="relative z-10 p-6 md:p-8 lg:p-9 h-full flex flex-col">
                <h2 className="font-display text-2xl md:text-3xl font-semibold text-white mb-2">
                  Get in Touch
                </h2>
                <p className="text-stone-400 text-sm mb-6 leading-relaxed">
                  Ready to transform your ideas into reality? Let&apos;s discuss
                  your project.
                </p>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4 flex-1 flex flex-col"
                >
                  <div className="space-y-1">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      className={fieldErrorClass("name")}
                      autoComplete="name"
                    />
                    {errors.name && (
                      <span className="text-red-400 text-sm">{errors.name}</span>
                    )}
                  </div>
                  <div className="space-y-1">
                    <input
                      type="text"
                      name="company"
                      placeholder="Company Name"
                      value={formData.company}
                      onChange={handleChange}
                      className="contact-field"
                      autoComplete="organization"
                    />
                  </div>
                  <div className="space-y-1">
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      className={fieldErrorClass("email")}
                      autoComplete="email"
                    />
                    {errors.email && (
                      <span className="text-red-400 text-sm">
                        {errors.email}
                      </span>
                    )}
                  </div>
                  <div className="space-y-1">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone (Optional)"
                      value={formData.phone}
                      onChange={handleChange}
                      className="contact-field"
                      autoComplete="tel"
                    />
                  </div>

                  <div className="space-y-1 relative" ref={dropdownRef}>
                    <button
                      type="button"
                      onClick={() => setIsDropdownOpen((open) => !open)}
                      aria-expanded={isDropdownOpen}
                      aria-haspopup="listbox"
                      className={`${fieldErrorClass("inquiry")} w-full text-left flex items-center justify-between gap-2`}
                    >
                      <span
                        className={
                          formData.inquiry ? "text-white" : "text-stone-500"
                        }
                      >
                        {getInquiryLabel(formData.inquiry)}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-champagne transition-transform ${
                          isDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isDropdownOpen && (
                      <ul
                        role="listbox"
                        className="absolute z-20 mt-1 left-0 right-0 contact-inquiry-dropdown"
                      >
                        {INQUIRY_OPTIONS.map((opt) => (
                          <li key={opt.value} role="option">
                            <button
                              type="button"
                              onClick={() => selectInquiry(opt.value)}
                              className={`contact-inquiry-option w-full ${
                                formData.inquiry === opt.value ? "is-selected" : ""
                              }`}
                            >
                              {opt.label}
                              {formData.inquiry === opt.value && (
                                <Check className="w-4 h-4 text-champagne shrink-0" />
                              )}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                    {errors.inquiry && (
                      <span className="text-red-400 text-sm">
                        {errors.inquiry}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    <textarea
                      name="message"
                      placeholder="Your Message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className={`${fieldErrorClass("message")} resize-none`}
                    />
                    {errors.message && (
                      <span className="text-red-400 text-sm">
                        {errors.message}
                      </span>
                    )}
                  </div>

                  <button
                    ref={sendBtnRef}
                    type="submit"
                    disabled={isSubmitting || showSendAnim}
                    className="contact-send-btn w-full btn-luxury disabled:opacity-60 disabled:cursor-not-allowed font-bold py-3.5 transition-all flex items-center justify-center gap-3 group active:scale-95 hover:scale-[1.02] mt-auto"
                  >
                    <span>
                      {isSubmitting || showSendAnim
                        ? "Sending..."
                        : "Send Message"}
                    </span>
                    <Send
                      className={`w-5 h-5 transition-transform ${
                        showSendAnim
                          ? "opacity-0"
                          : "group-hover:translate-x-1 group-hover:-translate-y-1"
                      }`}
                    />
                  </button>
                </form>
              </div>
            </article>

            <article
              ref={infoRef}
              className={`contact-info-card contact-glass-card h-full ${
                infoVisible ? "contact-info-visible" : "contact-info-hidden"
              }`}
            >
              <span className="insight-card-sheen" aria-hidden />
              <div
                id="contact-info"
                className="relative z-10 p-6 md:p-8 lg:p-9 h-full scroll-mt-28 flex flex-col"
              >
                <h2 className="font-display text-2xl md:text-3xl font-semibold text-white mb-8">
                  Contact Info
                </h2>

                <div className="space-y-7 flex-1">
                  <div className="flex gap-4 items-start">
                    <div className="contact-info-icon-wrap">
                      <MapPin className="w-5 h-5 text-champagne" />
                    </div>
                    <div>
                      <div className="text-white text-sm font-semibold mb-1">
                        Our Office
                      </div>
                      <a
                        href="https://maps.app.goo.gl/JETN7PRoGTP8uMU79"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-stone-400 text-sm leading-relaxed hover:text-champagne transition-colors block"
                      >
                        2nd Floor, 292/D/2/56, 9th Main Rd, 4th Block, 5th
                        Block, Jayanagar, Bengaluru, Karnataka 560041
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="contact-info-icon-wrap">
                      <Mail className="w-5 h-5 text-champagne" />
                    </div>
                    <div>
                      <div className="text-white text-sm font-semibold mb-1">
                        Email Us
                      </div>
                      <a
                        href="mailto:contactus@inventechinfo.com"
                        className="text-stone-400 text-sm hover:text-champagne transition-colors"
                      >
                        contactus@inventechinfo.com
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="contact-info-icon-wrap">
                      <Phone className="w-5 h-5 text-champagne" />
                    </div>
                    <div>
                      <div className="text-white text-sm font-semibold mb-1">
                        Call Us
                      </div>
                      <a
                        href="tel:08026535959"
                        className="text-stone-400 text-sm hover:text-champagne transition-colors"
                      >
                        080 2653 5959
                      </a>
                    </div>
                  </div>
                </div>

                <div className="contact-info-divider my-7" />

                <div className="flex gap-3">
                  {CONTACT_SOCIAL_LINKS.map(({ id, href, label, Icon }) => (
                    <a
                      key={id}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={label}
                      onClick={() => handleSocialClick(id)}
                      className={`contact-social-link ${
                        rotatingIcon === id ? "social-icon-rotate-on-click" : ""
                      }`}
                      aria-label={label}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Showcase image row — Our Office / Projects / Work */}
      <section
        ref={locationsRef}
        id="global-location"
        className="contact-locations-section relative overflow-hidden py-6 md:py-10 scroll-mt-28"
      >
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div
            className={`grid md:grid-cols-3 gap-4 md:gap-5 max-w-6xl mx-auto ${
              locationsVisible
                ? "contact-locations-visible"
                : "contact-locations-hidden"
            }`}
          >
            {SHOWCASE_CARDS.map((card) => (
              <article key={card.label} className="contact-loc-card group">
                <img
                  src={card.img}
                  alt={card.label}
                  className="contact-loc-img"
                  loading="lazy"
                />
                <div className="contact-loc-overlay">
                  <h3 className="font-display text-lg md:text-xl font-semibold text-white tracking-wide">
                    {card.label}
                  </h3>
                  <p className="text-stone-300 text-xs mt-0.5">{card.city}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Map — left copy + right embed */}
      <section
        ref={mapRef}
        className={`contact-map-section relative overflow-hidden py-12 md:py-16 ${
          mapVisible ? "contact-map-visible" : "contact-map-hidden"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-4 text-center lg:text-left">
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-3">
                Our Office{" "}
                <span className="hero-heading-gold">Location</span>
              </h2>
              <p className="text-stone-400 text-sm md:text-base leading-relaxed">
                Find us on this map — visit our Bengaluru headquarters.
              </p>
            </div>
            <div className="lg:col-span-8">
              <div className="contact-map-frame">
                <iframe
                  src={MAP_EMBED_URL}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                  title="Inventech Office Location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA banner */}
      <section
        ref={ctaRef}
        className="contact-final-cta-section relative overflow-hidden py-8 md:py-12"
      >
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-6xl">
          <div
            className={`contact-cta-banner ${
              ctaVisible ? "is-visible contact-cta-visible" : "contact-cta-hidden"
            }`}
          >
            <span className="insight-card-sheen" aria-hidden />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 px-6 py-8 md:px-10 md:py-9">
              <div className="flex items-center gap-5 text-center md:text-left">
                <div className="contact-cta-orb hidden sm:block" aria-hidden />
                <div>
                  <h2 className="font-display text-2xl md:text-3xl font-semibold text-white mb-1">
                    Innovation Starts Here
                  </h2>
                  <p className="text-stone-400 text-sm">
                    Let&apos;s create something amazing together.
                  </p>
                </div>
              </div>
              <Link
                to="/contact#contact-form"
                onClick={(e) => {
                  if (location.pathname === "/contact") {
                    e.preventDefault();
                    scrollToElement("contact-form");
                  }
                }}
                className="btn-gold-border px-8 py-3 text-sm font-bold whitespace-nowrap hover:scale-105 active:scale-95 transition-transform"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {showSendAnim &&
        createPortal(
          <div className="contact-send-stage" aria-hidden>
            <div ref={trailRef} className="contact-send-trail">
              {Array.from({ length: 28 }).map((_, i) => (
                <span
                  key={i}
                  className={`contact-trail-dot contact-trail-dot-${i % 3}`}
                />
              ))}
            </div>
            <div ref={planeRef} className="contact-send-plane">
              <Send className="w-10 h-10 md:w-12 md:h-12" strokeWidth={2.2} />
            </div>
            <div ref={blastRef} className="contact-send-blast">
              {Array.from({ length: 12 }).map((_, i) => (
                <span
                  key={i}
                  className={`contact-blast-spark contact-blast-spark-${i % 3}`}
                />
              ))}
            </div>
          </div>,
          document.body
        )}

      {showSuccessModal &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md contact-success-overlay"
            onClick={() => setShowSuccessModal(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="success-title"
          >
            <div
              className="contact-success-popup glass-strong border-champagne/30 rounded-2xl p-8 max-w-sm w-full shadow-2xl text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-5 ring-4 ring-green-500/30">
                <Check
                  className="w-10 h-10 text-green-400"
                  strokeWidth={2.5}
                />
              </div>
              <h3
                id="success-title"
                className="text-2xl font-bold text-white mb-2"
              >
                Success!
              </h3>
              <p className="text-gray-300 mb-6">
                Your enquiry has been sent successfully. We&apos;ll get back to
                you soon.
              </p>
              <button
                type="button"
                onClick={() => setShowSuccessModal(false)}
                className="w-full btn-luxury font-bold py-3.5 rounded-xl transition-all hover:shadow-lg"
              >
                OK
              </button>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}