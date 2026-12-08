import {
  Users,
  Heart,
  ArrowRight,
  Rocket,
  Search,
  Globe,
  Award,
  Brain,
  Code,
  Sprout,
  Trophy,
  BookOpen,
  Handshake,
  GraduationCap,
  Coins,
  Check,
  Upload,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";

const WEB3FORMS_ACCESS_KEY = "b4071e2f-08a4-4391-84b2-272ea2bb3ac2";

const HERO_PILLS = [
  "Innovation",
  "Integrity",
  "Learning",
  "Impact",
  "Belonging",
];

const TESTIMONIALS = [
  {
    quote:
      "Inventech brings me new challenges through each project, giving me the opportunity to learn and adapt to both existing and upcoming technologies.",
    name: "Prajwal U P",
    role: "Sr. Business Analyst",
    image: "/Prajwal 2.png",
  },
  {
    quote:
      "Every project here is a learning opportunity. It is an environment that helps me become better every day.",
    name: "Bankey Bihari",
    role: "Sr. UX UI Designer",
    image: "/Bankey Profile 2.png",
  },
  {
    quote:
      "Working here has helped me grow both technically and professionally. The leadership encourages innovation, ownership, and continuous learning.",
    name: "Shiva Reddy",
    role: "Sr. Software Engineer",
    image: "/Shiva Reddy 2.png",
  },
  {
    quote:
      "The collaborative work culture and project exposure helped me improve my technical and problem-solving skills.",
    name: "Srinivas S Wasan",
    role: "Sr. Analyst Software Engineering",
    image: "/Srinivas 2.png",
  },
  {
    quote:
      "Working with Inventech Info Solutions has been positive and professional. The team is responsive, cooperative, and well-organized.",
    name: "Sheela V",
    role: "Sr. HR Generalist",
    image: "/Sheela V 2.png",
  },
  {
    quote:
      "A great place to grow, with strong learning opportunities, supportive leadership, and a trust-based culture that empowers employees to perform at their best.",
    name: "Pradyumna D S",
    role: "Lead Database Administrator",
    image: "/Pradumna 2.png",
  },
  {
    quote:
      "Working at Inventech Info Solutions has strengthened my technical and problem-solving skills through collaboration and continuous learning across diverse tech stacks.",
    name: "Anil Kishore D R",
    role: "Full Stack Developer",
    image: "/Anil Kishore.png",
  },
  {
    quote:
      "At Inventech, Opportunities are always knocking at our door. I have had the chance to work with inspiring people. The Career development and Learning opportunities here are boundless.",
    name: "Manish Kumar Singh",
    role: "Sr. Strategic Account Manager",
    image: "/Manish.png",
  },
  {
    quote:
      "Strong technical mentorship and well-structured processes make it an excellent workplace for developers to grow.",
    name: "Ashok Teja Reddy",
    role: "Sr. Software Engineer",
    image: "/Ashok Teja.png",
  },
  {
    quote:
      "A valuable and professionally enriching experience working with Inventech Info Solutions as an HR Manager, handling end-to-end HR operations and people management.",
    name: "Ananth N",
    role: "HR Manager",
    image: "/Ananth N.png",
  },
  {
    quote:
      "Working with Inventech Info Solutions as an Account Manager has been a great experience. I got the opportunity to work closely with clients, build strong relationships and connect with new people.",
    name: "Pavan Gupta S",
    role: "Strategic Account Manager",
    image: "/Pavan Gupta.png",
  },
];

const MOMENT_IMAGES = [
  "/moments/moment-1.png",
  "/moments/moment-2.png",
  "/moments/moment-3.png",
  "/moments/moment-4.png",
  "/moments/moment-5.png",
  "/moments/moment-6.png",
  "/moments/moment-7.png",
  "/moments/moment-8.png",
];

export default function Culture() {
  const [heroVisible, setHeroVisible] = useState(true);
  const [valuesVisible, setValuesVisible] = useState(true);
  const [galleryVisible, setGalleryVisible] = useState(true);
  const [benefitsVisible, setBenefitsVisible] = useState(true);
  const [testimonialsVisible, setTestimonialsVisible] = useState(true);
  const [momentsVisible, setMomentsVisible] = useState(true);
  const [ctaVisible, setCtaVisible] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [careersFormData, setCareersFormData] = useState({
    fullName: "",
    designation: "",
    resumeFileName: "",
  });
  const [careersErrors, setCareersErrors] = useState<Record<string, string>>(
    {}
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const resumeInputRef = useRef<HTMLInputElement>(null);

  const heroRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const benefitsRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const momentsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setHeroVisible(true);
    setValuesVisible(true);
    setGalleryVisible(true);
    setBenefitsVisible(true);
    setTestimonialsVisible(true);
    setMomentsVisible(true);
    setCtaVisible(true);

    const observers = [
      { ref: valuesRef, setter: setValuesVisible },
      { ref: galleryRef, setter: setGalleryVisible },
      { ref: benefitsRef, setter: setBenefitsVisible },
      { ref: testimonialsRef, setter: setTestimonialsVisible },
      { ref: momentsRef, setter: setMomentsVisible },
      { ref: ctaRef, setter: setCtaVisible },
    ];

    const observerInstances = observers.map(({ ref, setter }) => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setter(true);
            }
          });
        },
        {
          threshold: 0.2,
          rootMargin: "0px 0px -50px 0px",
        }
      );

      if (ref.current) {
        observer.observe(ref.current);
      }

      return { observer, ref };
    });

    return () => {
      observerInstances.forEach(({ observer, ref }) => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      });
    };
  }, []);

  const handleCareersChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    if (name === "resume") {
      const file = (e.target as HTMLInputElement).files?.[0];
      setCareersFormData((prev) => ({
        ...prev,
        resumeFileName: file ? file.name : "",
      }));
    } else {
      setCareersFormData((prev) => ({ ...prev, [name]: value }));
    }
    if (careersErrors[name]) {
      setCareersErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleCareersSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    if (!careersFormData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }
    if (!careersFormData.designation.trim()) {
      newErrors.designation = "Designation / Area of interest is required";
    }
    if (Object.keys(newErrors).length > 0) {
      setCareersErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    const resumeFile = resumeInputRef.current?.files?.[0];
    if (resumeFile && resumeFile.size > 5 * 1024 * 1024) {
      alert("Resume file must be 5 MB or smaller.");
      setIsSubmitting(false);
      return;
    }

    const messageText = careersFormData.resumeFileName
      ? `Resume file: ${careersFormData.resumeFileName}`
      : "No resume attached";

    const submitAsJson = async () => {
      const payload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        name: careersFormData.fullName.trim(),
        "Designation / Area of Interest": careersFormData.designation.trim(),
        message: messageText,
        subject: `Career Application from ${careersFormData.fullName}`,
        from_name: "Inventech Portal - Culture",
        _template: "basic",
        _ip_address: "false",
      };
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      return res.json();
    };

    const submitWithFile = async () => {
      const formData = new FormData();
      formData.append("access_key", WEB3FORMS_ACCESS_KEY);
      formData.append("name", careersFormData.fullName.trim());
      formData.append(
        "Designation / Area of Interest",
        careersFormData.designation.trim()
      );
      formData.append("message", messageText);
      formData.append(
        "subject",
        `Career Application from ${careersFormData.fullName}`
      );
      formData.append("from_name", "Inventech Portal - Culture");
      formData.append("_template", "basic");
      formData.append("_ip_address", "false");
      if (resumeFile) formData.append("attachment", resumeFile);

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
      return res.json();
    };

    try {
      let result = resumeFile ? await submitWithFile() : await submitAsJson();

      if (result.success) {
        setIsModalOpen(false);
        setCareersFormData({ fullName: "", designation: "", resumeFileName: "" });
        if (resumeInputRef.current) resumeInputRef.current.value = "";
        setShowSuccessModal(true);
        return;
      }

      const msg = (result.message || "").toLowerCase();
      const isProFeatureError =
        msg.includes("pro feature") || msg.includes("file upload");

      if (resumeFile && isProFeatureError) {
        result = await submitAsJson();
        if (result.success) {
          setIsModalOpen(false);
          setCareersFormData({
            fullName: "",
            designation: "",
            resumeFileName: "",
          });
          if (resumeInputRef.current) resumeInputRef.current.value = "";
          setShowSuccessModal(true);
          return;
        }
      }

      const errorMsg =
        result.message || "Something went wrong. Please try again later.";
      alert(`Submission Error: ${errorMsg}`);
    } catch (err) {
      console.error("Submission error:", err);
      alert(
        "Error sending application. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const values = [
    {
      icon: <Users className="w-5 h-5 text-champagne" />,
      title: "Collaboration",
      desc: "We win together — not alone",
    },
    {
      icon: <Rocket className="w-5 h-5 text-champagne" />,
      title: "Innovation",
      desc: "Always experimenting, always evolving",
    },
    {
      icon: <Search className="w-5 h-5 text-champagne" />,
      title: "Integrity",
      desc: "We do what's right, not what's easy",
    },
    {
      icon: <Globe className="w-5 h-5 text-champagne" />,
      title: "Impact",
      desc: "Tech that improves lives & future",
    },
    {
      icon: <Award className="w-5 h-5 text-champagne" />,
      title: "Excellence",
      desc: "High performance with zero compromise",
    },
    {
      icon: <Brain className="w-5 h-5 text-champagne" />,
      title: "Continuous Learning",
      desc: "Curiosity is part of our DNA",
    },
  ];

  const galleryImages = [
    {
      url: "/culture-card-4.png",
      title: "Celebrating Wins, Big and Small",
      icon: <Trophy className="w-5 h-5 text-champagne" />,
    },
    {
      url: "/culture-card-6.png",
      title: "Respect, Transparency, Open-Door Leadership",
      icon: <Handshake className="w-5 h-5 text-champagne" />,
    },
    {
      url: "/culture-card-1.png",
      title: "Collective Growth Through Teamwork",
      icon: <Code className="w-5 h-5 text-champagne" />,
    },
    {
      url: "/culture-card-2.png?v=2",
      title: "Well-being First — Flexible Work & Wellness",
      icon: <Sprout className="w-5 h-5 text-champagne" />,
    },
    {
      url: "/culture-card-3.png",
      title: "Diverse, Inclusive & Future-Ready Teams",
      icon: <Globe className="w-5 h-5 text-champagne" />,
    },
    {
      url: "/culture-card-5.png",
      title: "Upskilling Culture — Learning Stipend",
      icon: <BookOpen className="w-5 h-5 text-champagne" />,
    },
  ];

  const benefits = [
    {
      title: "Well-Being Benefits",
      icon: <Heart className="w-5 h-5 text-champagne" />,
      items: [
        "Medical & mental health support",
        "Work-from-anywhere flexibility",
        "Wellness allowance",
      ],
    },
    {
      title: "Career & Learning",
      icon: <GraduationCap className="w-5 h-5 text-champagne" />,
      items: [
        "Paid certifications in AI, Cloud, UX",
        "Mentorship programs & leadership tracks",
        "Sponsored conferences & global events",
      ],
    },
    {
      title: "Rewards & Financial",
      icon: <Coins className="w-5 h-5 text-champagne" />,
      items: [
        "Competitive salaries & bonus program",
        "ESOP / profit-sharing",
        "Performance recognition awards",
      ],
    },
    {
      title: "Inclusive Work Culture",
      icon: <Users className="w-5 h-5 text-champagne" />,
      items: [
        "IDE programs (Inclusion, Diversity & Equity)",
        "Women in Tech initiatives",
        "Zero-tolerance harassment policy",
      ],
    },
  ];

  return (
    <div className="culture-page relative z-10 pb-8 md:pb-10">
      {/* Hero */}
      <section
        ref={heroRef}
        className="culture-hero relative overflow-hidden min-h-[52vh] md:min-h-[64vh] flex flex-col justify-center items-center text-center px-6 pt-24 md:pt-28"
      >
        <div className="culture-hero-shade" aria-hidden />
        <div
          className="culture-hero-glow culture-hero-glow-a"
          aria-hidden
        />
        <div
          className="culture-hero-glow culture-hero-glow-b"
          aria-hidden
        />

        <div
          className={`relative z-10 max-w-5xl mx-auto ${
            heroVisible ? "culture-hero-visible" : "culture-hero-hidden"
          }`}
        >
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold text-white mb-5 leading-tight">
            Where Innovation
            <br />
            <span className="hero-heading-gold">Meets People</span>
          </h1>
          <p className="text-base md:text-xl text-stone-300 max-w-3xl mx-auto mb-8 leading-relaxed">
            We build intelligent technology — and an inspiring workplace to
            match.
          </p>
          <div className="flex justify-center mb-9">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="btn-luxury px-10 py-3.5 text-base font-bold inline-flex items-center gap-3 transition-all hover:scale-105 active:scale-95 group"
            >
              Grow With Us
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          <div className="flex flex-wrap justify-center gap-2 md:gap-2.5">
            {HERO_PILLS.map((pill) => (
              <span key={pill} className="blog-cat-chip pointer-events-none">
                {pill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* What Drives Us */}
      <section
        ref={valuesRef}
        className="culture-values-section relative overflow-hidden py-12 md:py-16"
      >
        <div className="about-section-shade" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div
            className={`text-center mb-8 md:mb-12 ${
              valuesVisible
                ? "culture-section-title-visible"
                : "culture-section-title-hidden"
            }`}
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-3">
              What <span className="hero-heading-gold">Drives Us</span>
            </h2>
            <p className="text-stone-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              We empower businesses and people through AI-driven innovation —
              built on ethics, collaboration, and purpose.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 max-w-6xl mx-auto">
            {values.map((val, idx) => (
              <article
                key={val.title}
                className={`insight-card culture-value-card text-left ${
                  valuesVisible
                    ? "culture-value-card-visible"
                    : "culture-value-card-hidden"
                }`}
                style={valuesVisible ? { animationDelay: `${idx * 0.1}s` } : {}}
              >
                <span className="insight-card-sheen" aria-hidden />
                <div className="relative z-10 p-6 md:p-7">
                  <div className="insight-icon-wrap mb-5">{val.icon}</div>
                  <h3 className="text-white font-semibold text-lg mb-2">
                    {val.title}
                  </h3>
                  <p className="text-stone-400 text-sm leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Life at Inventech */}
      <section
        ref={galleryRef}
        className="culture-gallery-section relative overflow-hidden py-12 md:py-16"
      >
        <div className="about-section-shade-alt" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div
            className={`text-center mb-8 md:mb-12 ${
              galleryVisible
                ? "culture-section-title-visible"
                : "culture-section-title-hidden"
            }`}
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-2">
              Life at{" "}
              <span className="hero-heading-gold">Inventech</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 max-w-6xl mx-auto">
            {galleryImages.map((img, idx) => (
              <article
                key={img.title}
                className={`insight-card culture-gallery-card overflow-hidden group ${
                  galleryVisible
                    ? "culture-gallery-card-visible"
                    : "culture-gallery-card-hidden"
                }`}
                style={
                  galleryVisible ? { animationDelay: `${idx * 0.15}s` } : {}
                }
              >
                <span className="insight-card-sheen" aria-hidden />
                <div className="relative z-10">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={img.url}
                      alt={img.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 flex items-start gap-3">
                    <div className="insight-icon-wrap shrink-0 !mb-0">
                      {img.icon}
                    </div>
                    <h3 className="text-white font-semibold text-sm leading-snug pt-0.5">
                      {img.title}
                    </h3>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What Our Team Says */}
      <section
        ref={testimonialsRef}
        className="culture-testimonials-section relative overflow-hidden py-12 md:py-16"
      >
        <div className="about-section-shade" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div
            className={`text-center mb-8 md:mb-12 ${
              testimonialsVisible
                ? "culture-section-title-visible"
                : "culture-section-title-hidden"
            }`}
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-2">
              What Our{" "}
              <span className="hero-heading-gold">Team Says</span>
            </h2>
          </div>
          <div
            className={`relative overflow-hidden w-full ${
              testimonialsVisible
                ? "culture-testimonials-visible"
                : "culture-testimonials-hidden"
            }`}
          >
            <div className="animate-scroll-carousel">
              {[...Array(2)].map((_, setIdx) => (
                <div key={setIdx} className="flex gap-6 shrink-0 pr-6">
                  {TESTIMONIALS.map((testimonial, idx) => (
                    <article
                      key={`${setIdx}-${idx}`}
                      className="insight-card culture-testimonial-card p-7 text-center w-[340px] md:w-[350px] shrink-0"
                    >
                      <span className="insight-card-sheen" aria-hidden />
                      <div className="relative z-10">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-24 h-24 rounded-full mx-auto mb-5 object-cover object-[center_15%] border-2 border-champagne/30"
                          loading="lazy"
                        />
                        <h3 className="text-white font-semibold text-lg mb-1">
                          {testimonial.name}
                        </h3>
                        <p className="text-champagne text-xs font-semibold tracking-wider mb-4">
                          {testimonial.role}
                        </p>
                        <p className="text-stone-300 text-sm leading-relaxed">
                          {testimonial.quote}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section
        ref={benefitsRef}
        className="culture-benefits-section relative overflow-hidden py-12 md:py-16"
      >
        <div className="about-section-shade-alt" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div
            className={`text-center mb-8 md:mb-12 ${
              benefitsVisible
                ? "culture-section-title-visible"
                : "culture-section-title-hidden"
            }`}
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-3">
              What We <span className="hero-heading-gold">Offer</span>
            </h2>
            <p className="text-stone-400 text-sm md:text-base max-w-2xl mx-auto">
              Empowering our people to do their best work — in life & at work.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-4 md:gap-5 max-w-5xl mx-auto">
            {benefits.map((benefit, idx) => (
              <article
                key={benefit.title}
                className={`insight-panel culture-benefit-card ${
                  benefitsVisible ? "is-visible" : ""
                } ${
                  benefitsVisible
                    ? "culture-benefit-card-visible"
                    : "culture-benefit-card-hidden"
                }`}
                style={
                  benefitsVisible ? { animationDelay: `${idx * 0.15}s` } : {}
                }
              >
                <span className="insight-card-sheen" aria-hidden />
                <div className="relative z-10 p-6 md:p-7">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="insight-icon-wrap !mb-0">
                      {benefit.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-white">
                      {benefit.title}
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {benefit.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-stone-400 text-sm"
                      >
                        <Check className="w-4 h-4 text-champagne shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Moments That Matter */}
      <section
        ref={momentsRef}
        className="culture-moments-section relative overflow-hidden py-12 md:py-16"
      >
        <div className="about-section-shade" aria-hidden />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div
            className={`text-center mb-8 md:mb-12 ${
              momentsVisible
                ? "culture-section-title-visible"
                : "culture-section-title-hidden"
            }`}
          >
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-white mb-2">
              Moments That{" "}
              <span className="hero-heading-gold">Matter</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-6xl mx-auto">
            {MOMENT_IMAGES.map((url, idx) => (
              <div
                key={url}
                className={`aspect-square overflow-hidden group border border-white/10 bg-[#050505] ${
                  momentsVisible
                    ? "culture-gallery-card-visible"
                    : "culture-gallery-card-hidden"
                }`}
                style={
                  momentsVisible ? { animationDelay: `${idx * 0.1}s` } : {}
                }
              >
                <img
                  src={url}
                  alt={`Moment ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        ref={ctaRef}
        className="culture-final-cta-section relative overflow-hidden py-10 md:py-14"
      >
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div
            className={`services-final-cta-card relative overflow-hidden text-center ${
              ctaVisible ? "is-visible culture-cta-visible" : "culture-cta-hidden"
            }`}
          >
            <span className="services-final-cta-sheen" aria-hidden />
            <span
              className="services-final-cta-glow services-final-cta-glow-a"
              aria-hidden
            />
            <span
              className="services-final-cta-glow services-final-cta-glow-b"
              aria-hidden
            />
            <div className="relative z-10 px-6 py-10 md:px-14 md:py-14">
              <h2 className="font-display text-3xl md:text-5xl font-semibold text-white mb-4">
                Build the Future
                <br />
                <span className="hero-heading-gold">With Us</span>
              </h2>
              <p className="text-stone-400 max-w-xl mx-auto mb-8 text-sm md:text-base leading-relaxed">
                We&apos;re hiring thinkers, builders, innovators, and dreamers.
              </p>
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 btn-luxury px-10 py-3.5 text-base font-bold transition-all hover:scale-105 active:scale-95"
              >
                Join Our Team
                <ArrowRight className="w-5 h-5 shrink-0" />
              </button>
              <p className="text-stone-500 text-sm mt-6 max-w-2xl mx-auto">
                See open roles across AI, Cloud, DevOps, Product, UX, Data.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Grow With Us Modal – rendered in document.body so it stays centered in viewport */}
      {isModalOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[9998] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="join-modal-title"
          >
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            <div
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-gradient-to-br glass-strong border border-white/10 rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-6 border-b border-white/10 sticky top-0 bg-gradient-to-br from-slate-900/95 to-slate-800/95 z-10">
                <h3
                  id="join-modal-title"
                  className="text-2xl font-bold text-white"
                >
                  Join Our Team
                </h3>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form
                onSubmit={handleCareersSubmit}
                className="p-6 space-y-5"
                noValidate
              >
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={careersFormData.fullName}
                    onChange={handleCareersChange}
                    className={`w-full px-4 py-3 bg-white/5 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-champagne/40 transition-all ${
                      careersErrors.fullName
                        ? "border-red-500 focus:border-red-500"
                        : "border-white/10 focus:border-champagne/50"
                    }`}
                  />
                  {careersErrors.fullName && (
                    <span className="text-red-400 text-sm mt-1 block">
                      {careersErrors.fullName}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Designation / Area of Interest
                  </label>
                  <input
                    type="text"
                    name="designation"
                    placeholder="e.g. Frontend Developer, UI Designer"
                    value={careersFormData.designation}
                    onChange={handleCareersChange}
                    className={`w-full px-4 py-3 bg-white/5 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-champagne/40 transition-all ${
                      careersErrors.designation
                        ? "border-red-500 focus:border-red-500"
                        : "border-white/10 focus:border-champagne/50"
                    }`}
                  />
                  {careersErrors.designation && (
                    <span className="text-red-400 text-sm mt-1 block">
                      {careersErrors.designation}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Upload Resume (optional)
                  </label>
                  <div className="relative">
                    <input
                      ref={resumeInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx"
                      name="resume"
                      className="hidden"
                      id="resume-upload"
                      onChange={handleCareersChange}
                    />
                    <label
                      htmlFor="resume-upload"
                      className="flex items-center gap-3 w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg cursor-pointer hover:bg-white/10 hover:border-champagne/35 transition-all group"
                    >
                      <Upload className="w-5 h-5 text-champagne group-hover:text-champagne-soft shrink-0" />
                      <span className="text-gray-400 group-hover:text-gray-300 truncate">
                        {careersFormData.resumeFileName ||
                          "Choose File - No file chosen"}
                      </span>
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 btn-luxury disabled:opacity-60 disabled:cursor-not-allowed font-bold transition-all active:scale-[0.98]"
                >
                  {isSubmitting ? "Submitting..." : "Submit Application"}
                </button>
              </form>
            </div>
          </div>,
          document.body
        )}

      {/* Success popup – same pattern as Contact page */}
      {showSuccessModal &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
            onClick={() => setShowSuccessModal(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="success-title"
          >
            <div
              className="glass-strong border-champagne/30 rounded-2xl p-8 max-w-sm w-full shadow-2xl text-center"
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
                Submitted successfully!
              </h3>
              <p className="text-gray-300 mb-6">
                Your application has been sent. We&apos;ll get back to you soon.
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