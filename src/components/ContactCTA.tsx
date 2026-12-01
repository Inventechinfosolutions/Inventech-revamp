import { useState } from "react";
import { createPortal } from "react-dom";
import { Check } from "lucide-react";
import SectionHeading from "./SectionHeading";

const WEB3FORMS_ACCESS_KEY = "b4071e2f-08a4-4391-84b2-272ea2bb3ac2";

export default function ContactCTA() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const submissionData = {
      access_key: WEB3FORMS_ACCESS_KEY,
      name: formData.name,
      email: formData.email,
      message: formData.message,
      subject: `Home page enquiry from ${formData.name}`,
      from_name: "Inventech Portal",
      _template: "basic",
      _ip_address: "false",
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(submissionData),
      });

      const result = await response.json();
      if (result.success) {
        setShowSuccessModal(true);
        setFormData({ name: "", email: "", message: "" });
      } else {
        const errorMsg = result.message || "Something went wrong. Please try again later.";
        alert(`Submission Error: ${errorMsg}`);
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("Error sending message. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 md:py-28 relative overflow-hidden" id="contact-cta">
      {/* Background radial ambient lights */}
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-cyan-500/10 blur-[180px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/4 left-10 w-[500px] h-[500px] bg-blue-600/10 blur-[160px] rounded-full pointer-events-none -z-10" />

      <div className="container mx-auto max-w-7xl px-6 relative z-10">
        <SectionHeading
          badge="Contact Us"
          title="Let's Build the"
          titleAccent="Future Together"
          subtitle="Ready to transform your business with cutting-edge technology?"
        />

        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-white/5 border border-cyan-400/25 text-white px-5 py-4 placeholder-gray-400 focus:outline-none focus:border-cyan-400/50 focus:bg-white/10 transition-all rounded"
                required
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-white/5 border border-cyan-400/25 text-white px-5 py-4 placeholder-gray-400 focus:outline-none focus:border-cyan-400/50 focus:bg-white/10 transition-all rounded"
                required
              />
            </div>
          </div>
          <div>
            <textarea
              placeholder="Your Message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              rows={5}
              className="w-full bg-white/5 border border-cyan-400/25 text-white px-5 py-4 placeholder-gray-400 focus:outline-none focus:border-cyan-400/50 focus:bg-white/10 transition-all resize-none rounded"
              required
            />
          </div>
          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-semibold py-4 transition-all shadow-lg shadow-cyan-500/20 hover:shadow-cyan-400/30 border border-cyan-400/30 hover:border-cyan-400/60 disabled:opacity-60 disabled:cursor-not-allowed rounded"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
      </div>

      {/* Success Modal Portal */}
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
              className="bg-navy-900 border border-cyan-400/30 rounded-2xl p-8 max-w-sm w-full shadow-2xl shadow-cyan-500/10 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-5 ring-4 ring-green-500/30">
                <Check className="w-10 h-10 text-green-400" strokeWidth={2.5} />
              </div>
              <h3 id="success-title" className="text-2xl font-bold text-white mb-2">Success!</h3>
              <p className="text-gray-300 mb-6">Your enquiry has been sent successfully. We'll get back to you soon.</p>
              <button
                type="button"
                onClick={() => setShowSuccessModal(false)}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-cyan-500/20"
              >
                OK
              </button>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
