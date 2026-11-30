import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import Projects from "./components/Projects";
import ServicesWeProvide from "./components/ServicesWeProvide";
import WhyPartner from "./components/WhyPartner";
import Metrics from "./components/Metrics";
import CEOMessage from "./components/CEOMessage";
import Awards from "./components/Awards";
import ContactCTA from "./components/ContactCTA";
import Footer from "./components/Footer";
import SmoothScroll from "./components/SmoothScroll";
import "./index.css";

// Inner Pages
import ServicesPage from "./pages/Services";
import ConsultationPage from "./pages/Consultation";
import PortfolioPage from "./pages/Portfolio";
import BlogPage from "./pages/Blog";
import BlogArticlePage from "./pages/BlogArticle";
import AboutUsPage from "./pages/AboutUs";
import CEOMessagePage from "./pages/CEOMessage";
import CulturePage from "./pages/Culture";
import ContactPage from "./pages/Contact";
import CaseStudyKeonextPage from "./pages/CaseStudyKeonext";
import CaseStudyBdaPage from "./pages/CaseStudyBda";
import CaseStudyKsaadPage from "./pages/CaseStudyKsaad";

function HomePage() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Projects />
      <ServicesWeProvide />
      <WhyPartner />
      <Metrics />
      <CEOMessage />
      <Awards />
      <ContactCTA />
    </>
  );
}

function PageTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  return (
    <div key={location.pathname} className="animate-page-transition">
      {children}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <SmoothScroll>
        <div className="min-h-screen bg-navy-950 text-white selection:bg-cyan-400 selection:text-navy-950 overflow-x-hidden relative font-sans">
          {/* Subtle Cybernetic Background Noise & Glow */}
          <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#030712]">
            {/* Fine tech grid pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:32px_32px] opacity-70" />

            {/* Ambient Radial Lights */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-cyan-500/10 via-blue-600/5 to-transparent blur-[140px] opacity-80" />
            <div className="absolute bottom-0 right-0 w-[700px] h-[700px] bg-blue-600/5 blur-[160px] opacity-60" />
          </div>

          <div className="relative z-10 flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">
              <PageTransition>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/services" element={<ServicesPage />} />
                  <Route path="/consulting" element={<ConsultationPage />} />
                  <Route path="/portfolio" element={<PortfolioPage />} />
                  <Route path="/blog" element={<BlogPage />} />
                  <Route path="/blog/article/:id" element={<BlogArticlePage />} />
                  <Route path="/about" element={<AboutUsPage />} />
                  <Route path="/ceo-message" element={<CEOMessagePage />} />
                  <Route path="/culture" element={<CulturePage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/case-study/keonics" element={<CaseStudyKeonextPage />} />
                  <Route path="/case-study/bda" element={<CaseStudyBdaPage />} />
                  <Route path="/case-study/ksaad" element={<CaseStudyKsaadPage />} />
                </Routes>
              </PageTransition>
            </main>
            <Footer />
          </div>
        </div>
      </SmoothScroll>
    </Router>
  );
}
