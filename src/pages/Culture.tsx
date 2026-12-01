import { useState, useRef, type FormEvent } from "react";
import { createPortal } from "react-dom";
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
  X,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import MagneticButton from "../components/MagneticButton";

const WEB3FORMS_ACCESS_KEY = "b4071e2f-08a4-4391-84b2-272ea2bb3ac2";

export default function Culture() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [careersFormData, setCareersFormData] = useState({
    fullName: "",
    designation: "",
    resumeFileName: "",
  });
  const [careersErrors, setCareersErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const resumeInputRef = useRef<HTMLInputElement>(null);

  const values = [
    {
      icon: Users,
      title: "Collaboration",
      desc: "We win together — not alone",
    },
    {
      icon: Rocket,
      title: "Innovation",
      desc: "Always experimenting, always evolving",
    },
    {
      icon: Search,
      title: "Integrity",
      desc: "We do what's right, not what's easy",
    },
    {
      icon: Globe,
      title: "Impact",
      desc: "Tech that improves lives & future",
    },
    {
      icon: Award,
      title: "Excellence",
      desc: "High performance with zero compromise",
    },
    {
      icon: Brain,
      title: "Continuous Learning",
      desc: "Curiosity is part of our DNA",
    },
  ];

  const galleryImages = [
    {
      url: "/culture-card-4.png",
      title: "Celebrating Wins, Big and Small",
      icon: Trophy,
    },
    {
      url: "/culture-card-6.png",
      title: "Respect, Transparency, Open-Door Leadership",
      icon: Handshake,
    },
    {
      url: "/culture-card-1.png",
      title: "Collective Growth Through Teamwork",
      icon: Code,
    },
    {
      url: "/culture-card-2.png?v=2",
      title: "Well-being First — Flexible Work & Wellness",
      icon: Sprout,
    },
    {
      url: "/culture-card-3.png",
      title: "Diverse, Inclusive & Future-Ready Teams",
      icon: Globe,
    },
    {
      url: "/culture-card-5.png",
      title: "Upskilling Culture — Learning Stipend",
      icon: BookOpen,
    },
  ];

  const teamQuotes = [
    {
      quote: "Inventech brings me new challenges through each project, giving me the opportunity to learn and adapt to both existing and upcoming technologies.",
      name: "Prajwal U P",
      role: "Sr. Business Analyst",
      image: "/Prajwal 2.png",
    },
    {
      quote: "Every project here is a learning opportunity. It is an environment that helps me become better every day.",
      name: "Bankey Bihari",
      role: "Sr. UX UI Designer",
      image: "/Bankey Profile 2.png",
    },
    {
      quote: "Working here has helped me grow both technically and professionally. The leadership encourages innovation, ownership, and continuous learning.",
      name: "Shiva Reddy",
      role: "Sr. Software Engineer",
      image: "/Shiva Reddy 2.png",
    },
    {
      quote: "The collaborative work culture and project exposure helped me improve my technical and problem-solving skills.",
      name: "Srinivas S Wasan",
      role: "Sr. Analyst Software Engineering",
      image: "/Srinivas 2.png",
    },
    {
      quote: "Working with Inventech Info Solutions has been positive and professional. The team is responsive, cooperative, and well-organized.",
      name: "Sheela V",
      role: "Sr. HR Generalist",
      image: "/Sheela V 2.png",
    },
    {
      quote: "A great place to grow, with strong learning opportunities, supportive leadership, and a trust-based culture that empowers employees to perform at their best.",
      name: "Pradyumna D S",
      role: "Lead Database Administrator",
      image: "/Pradumna 2.png",
    },
    {
      quote: "Working at Inventech Info Solutions has strengthened my technical and problem-solving skills through collaboration and continuous learning across diverse tech stacks.",
      name: "Anil Kishore D R",
      role: "Full Stack Developer",
      image: "/Anil Kishore.png",
    },
    {
      quote: "At Inventech, Opportunities are always knocking at our door. I have had the chance to work with inspiring people. The Career development and Learning opportunities here are boundless.",
      name: "Manish Kumar Singh",
      role: "Sr. Strategic Account Manager",
      image: "/Manish.png",
    },
    {
      quote: "Strong technical mentorship and well-structured processes make it an excellent workplace for developers to grow.",
      name: "Ashok Teja Reddy",
      role: "Sr. Software Engineer",
      image: "/Ashok Teja.png",
    },
    {
      quote: "A valuable and professionally enriching experience working with Inventech Info Solutions as an HR Manager, handling end-to-end HR operations and people management.",
      name: "Ananth N",
      role: "HR Manager",
      image: "/Ananth N.png",
    },
    {
      quote: "Working with Inventech Info Solutions as an Account Manager has been a great experience. I got the opportunity to work closely with clients, build strong relationships and connect with new people.",
      name: "Pavan Gupta S",
      role: "Strategic Account Manager",
      image: "/Pavan Gupta.png",
    },
  ];

  const benefits = [
    {
      title: "Well-Being Benefits",
      icon: Heart,
      items: ["Medical & mental health support", "Work-from-anywhere flexibility", "Wellness allowance"],
    },
    {
      title: "Career & Learning",
      icon: GraduationCap,
      items: ["Paid certifications in AI, Cloud, UX", "Mentorship programs & leadership tracks", "Sponsored conferences & global events"],
    },
    {
      title: "Rewards & Financial",
      icon: Coins,
      items: ["Competitive salaries & bonus program", "ESOP / profit-sharing", "Performance recognition awards"],
    },
    {
      title: "Inclusive Work Culture",
      icon: Users,
      items: ["IDE programs (Inclusion, Diversity & Equity)", "Women in Tech initiatives", "Zero-tolerance harassment policy"],
    },
  ];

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
    if (!careersFormData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!careersFormData.designation.trim()) newErrors.designation = "Area of interest is required";

    if (Object.keys(newErrors).length > 0) {
      setCareersErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    const messageText = careersFormData.resumeFileName
      ? `Resume file attached: ${careersFormData.resumeFileName}`
      : "No file attached";

    try {
      const payload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        name: careersFormData.fullName.trim(),
        "Area of Interest": careersFormData.designation.trim(),
        message: messageText,
        subject: `Career Application from ${careersFormData.fullName}`,
        from_name: "InvenTech Careers Portal",
        _template: "basic",
        _ip_address: "false",
      };

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (result.success) {
        setIsModalOpen(false);
        setCareersFormData({ fullName: "", designation: "", resumeFileName: "" });
        setShowSuccessModal(true);
      } else {
        alert(result.message || "Failed to submit. Please try again.");
      }
    } catch (err) {
      console.error(err);
      alert("Submission error. Please check your internet connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-28 pb-20 relative z-10">
      {/* Background ambient lighting */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[850px] h-[450px] bg-gradient-to-b from-cyan-500/10 via-blue-600/5 to-transparent blur-[160px] pointer-events-none -z-10" />

      {/* Culture Hero */}
      <section className="container mx-auto max-w-7xl px-6 min-h-[75vh] flex flex-col justify-center items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 backdrop-blur-xl mb-6">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs uppercase font-mono tracking-widest text-cyan-300 font-semibold">
            People, Culture & Purpose
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold text-white mb-6 leading-tight max-w-5xl">
          Where Innovation <br />
          <span className="bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
            Meets People
          </span>
        </h1>

        <p className="text-base sm:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
          We build intelligent technology — and an inspiring workplace to match.
        </p>

        <div className="flex flex-wrap justify-center gap-5">
          <MagneticButton
            onClick={() => setIsModalOpen(true)}
            variant="primary"
            className="!px-8 !py-4 text-base"
          >
            <span>Grow With Us</span>
            <ArrowRight className="w-4 h-4 text-cyan-300" />
          </MagneticButton>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="container mx-auto max-w-7xl px-6 py-20">
        <SectionHeading
          badge="Guiding Principles"
          title="What Drives"
          titleAccent="Us"
          subtitle="We empower businesses and people through AI-driven innovation — built on ethics, collaboration, and purpose."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {values.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="group rounded-2xl p-8 bg-navy-950/75 border border-white/10 hover:border-cyan-400/50 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_35px_rgba(103, 61, 230,0.15)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-400/30 text-cyan-400 flex items-center justify-center group-hover:bg-cyan-400 group-hover:text-navy-950 transition-colors shadow-sm">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-mono text-gray-500">Value 0{idx + 1}</span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                    {val.title}
                  </h3>

                  <p className="text-sm text-gray-300 leading-relaxed font-normal">
                    {val.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Life at InvenTech Visual Grid */}
      <section className="container mx-auto max-w-7xl px-6 py-20">
        <SectionHeading
          badge="Moments & Milestones"
          title="Life at"
          titleAccent="Inventech"
          subtitle="A glimpse into team celebrations, collaborative problem-solving, and continuous learning."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((img) => {
            const Icon = img.icon;
            return (
              <div
                key={img.title}
                className="group rounded-2xl bg-navy-950/80 border border-white/10 hover:border-cyan-400/40 backdrop-blur-xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5"
              >
                <div className="aspect-video overflow-hidden relative">
                  <img
                    src={img.url}
                    alt={img.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                </div>
                <div className="p-6 flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-display font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {img.title}
                  </h4>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* What Our Team Says: Interactive Horizontal Marquee */}
      <section className="py-20 border-y border-white/10 bg-navy-950/60 backdrop-blur-md relative overflow-hidden">
        <div className="container mx-auto max-w-7xl px-6 mb-12">
          <SectionHeading
            badge="Team Voices"
            title="What Our Team"
            titleAccent="Says"
            subtitle="Direct perspectives from our analysts, developers, architects, and managers."
          />
        </div>

        <div className="flex overflow-hidden select-none group">
          <div className="flex shrink-0 gap-6 md:gap-8 items-stretch animate-marquee group-hover:[animation-play-state:paused]">
            {[...teamQuotes, ...teamQuotes].map((t, idx) => (
              <div
                key={`${t.name}-${idx}`}
                className="w-[320px] sm:w-[360px] rounded-2xl p-7 bg-navy-950/90 border border-white/10 hover:border-cyan-400/50 backdrop-blur-xl shrink-0 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_10px_30px_rgba(103, 61, 230,0.15)]"
              >
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-14 h-14 rounded-full object-cover object-top border-2 border-cyan-400/40"
                    />
                    <div>
                      <h5 className="text-base font-display font-bold text-white">{t.name}</h5>
                      <p className="text-xs text-cyan-400 font-mono">{t.role}</p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed italic">
                    “{t.quote}”
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Offer / Benefits */}
      <section className="container mx-auto max-w-7xl px-6 py-20">
        <SectionHeading
          badge="Growth & Wellness"
          title="What We Offer"
          titleAccent=""
          subtitle="Empowering our people to do their best work — in life & at work."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <div
                key={b.title}
                className="rounded-2xl p-7 bg-navy-950/75 border border-white/10 hover:border-cyan-400/40 backdrop-blur-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-display font-bold text-white mb-4">{b.title}</h4>
                  <ul className="space-y-2.5 text-xs text-gray-300">
                    {b.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto max-w-7xl px-6 py-12">
        <div className="rounded-3xl bg-gradient-to-r from-navy-950 via-cyan-950/30 to-navy-950 border border-cyan-500/30 p-10 sm:p-14 text-center backdrop-blur-2xl shadow-[0_0_40px_rgba(103, 61, 230,0.1)] relative overflow-hidden">
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-white mb-4">
            Build the Future With Us.
          </h2>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto mb-8 font-normal">
            We're hiring thinkers, builders, innovators, and dreamers.
          </p>
          <MagneticButton
            onClick={() => setIsModalOpen(true)}
            variant="primary"
            className="!px-8 !py-4 text-base"
          >
            <span>Join Our Team</span>
            <ArrowRight className="w-4 h-4" />
          </MagneticButton>
        </div>
      </section>

      {/* Career Application Modal */}
      {isModalOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-xl animate-fadeIn"
            onClick={() => setIsModalOpen(false)}
          >
            <div
              className="bg-navy-950 border border-cyan-400/40 rounded-3xl p-8 max-w-lg w-full shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="absolute top-5 right-5 text-gray-400 hover:text-white"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-2xl font-display font-bold text-white mb-2">
                Join Our Team
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 mb-6">
                Tell us about your background and area of expertise. Our team will review your profile.
              </p>

              <form onSubmit={handleCareersSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-gray-300 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    name="fullName"
                    value={careersFormData.fullName}
                    onChange={handleCareersChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-sm outline-none focus:border-cyan-400"
                    placeholder="Alex Morgan"
                  />
                  {careersErrors.fullName && (
                    <span className="text-xs text-rose-400">{careersErrors.fullName}</span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-gray-300 mb-1">
                    Designation / Area of Interest *
                  </label>
                  <input
                    type="text"
                    required
                    name="designation"
                    value={careersFormData.designation}
                    onChange={handleCareersChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-white text-sm outline-none focus:border-cyan-400"
                    placeholder="Full Stack Developer / AI Engineer"
                  />
                  {careersErrors.designation && (
                    <span className="text-xs text-rose-400">{careersErrors.designation}</span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-gray-300 mb-1">
                    Attach Resume (PDF / DOC, max 5MB)
                  </label>
                  <input
                    type="file"
                    name="resume"
                    ref={resumeInputRef}
                    onChange={handleCareersChange}
                    accept=".pdf,.doc,.docx"
                    className="w-full text-xs text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-cyan-500/20 file:text-cyan-300 hover:file:bg-cyan-500/30"
                  />
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-sm tracking-wide disabled:opacity-50"
                  >
                    {isSubmitting ? "Transmitting Profile..." : "Submit Application"}
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}

      {/* Success Modal */}
      {showSuccessModal &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-xl animate-fadeIn"
            onClick={() => setShowSuccessModal(false)}
          >
            <div
              className="bg-navy-950 border border-cyan-400/40 rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-16 h-16 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 flex items-center justify-center mx-auto">
                <Check className="w-8 h-8 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-display font-bold text-white">Submitted successfully!</h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Your application has been sent. We'll get back to you soon.
              </p>
              <button
                type="button"
                onClick={() => setShowSuccessModal(false)}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-sm"
              >
                Close
              </button>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
