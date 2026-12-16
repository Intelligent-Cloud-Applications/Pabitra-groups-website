import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Check,
  ChevronDown,
  Clock3,
  Factory,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Menu,
  Phone,
  Plus,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { useState, useEffect, FormEvent } from "react";
import { Navbar } from "../components/sections/Navbar";
import { IndustriesSection } from "../components/sections/IndustriesSection";
import { FeatureSection } from "../components/sections/FeatureSection";
import { QuoteSection } from "../components/sections/QuoteSection";
import { TrustStrip } from "../components/sections/TrustStrip";
import { Reveal } from "../components/ui/Reveal";
import { ClientSection } from "../components/sections/ClientSection";
import { ContactSection } from "../components/sections/ContactSection";
import { Footer } from "../components/sections/Footer";


const services = [
  {
    number: "01",
    icon: Factory,
    title: "Substation installation",
    copy: "Test, commission, operate and maintain the systems that keep your site live.",
    tags: ["11kV / 33kV", "Commissioning", "Maintenance"],
  },
  {
    number: "02",
    icon: Zap,
    title: "Switchgear & protection",
    copy: "Precision design, fault finding and protection coordination for critical assets.",
    tags: ["LV / MV", "Protection", "Testing"],
  },
  {
    number: "03",
    icon: Clock3,
    title: "24/7 rapid response",
    copy: "A practical, accountable response when an outage is not an option.",
    tags: ["365 days", "On-call teams", "SAP duties"],
  },
];

const process = [
  ["01", "Understand", "We listen first, then map the risks, constraints and priorities behind the brief."],
  ["02", "Engineer", "Our team brings a field-tested plan to life with careful coordination and clear documentation."],
  ["03", "Assure", "Every handover is built around safety, traceability and confidence for the people who run it."],
];

function SectionLabel({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <div className={`section-label ${dark ? "section-label-dark" : ""}`}>
      <span className="section-label-line" />
      <span>{children}</span>
    </div>
  );
}

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [sent, setSent] = useState(false);
  const [currentHero, setCurrentHero] = useState(0);
  const heroImages = [
    "/images/hero/home-1.png",
    "/images/hero/home-2.png",
    "/images/hero/home-3.png",
    "/images/hero/home-4.png",
  ];

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = showEnquiry || showSplash ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showEnquiry, showSplash]);

  const closeMenu = () => setMenuOpen(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <>
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[9999] bg-[#1a2332] flex items-center justify-center"
          >
            <motion.img 
              layoutId="brand-logo" 
              initial={{ clipPath: "inset(0 100% 0 0)", filter: "blur(4px)" }}
              animate={{ clipPath: "inset(0 0% 0 0)", filter: "blur(0px)" }}
              transition={{ 
                duration: 1.2, 
                ease: [0.22, 1, 0.36, 1],
                layout: { type: "spring", bounce: 0.05, duration: 1.1 }
              }}
              src="/images/brand/pabitra-groups-logo.png" 
              alt="Pabitra Groups — ISO 9001:2015 Certified Company" 
              className="h-32 sm:h-48 w-auto object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: showSplash ? 0 : 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="site-shell"
      >
        <Navbar showSplash={showSplash} />

      <main id="top">
        <section className="hero-section">
          {heroImages.map((img, idx) => (
            <div 
              key={img} 
              className="hero-image" 
              style={{ 
                background: `url("${img}") center / cover no-repeat`,
                opacity: idx === currentHero ? 1 : 0, 
                transition: "opacity 1.5s ease-in-out" 
              }} 
            />
          ))}
          <div className="hero-scrim" />
          <div className="hero-grid" />
          <div className="container hero-content">
            <Reveal className="hero-copy">

              <h1>Power systems.<br /><em>Built for uptime.</em></h1>
              <p className="hero-description">From first fault finding to final handover, we keep the critical infrastructure behind your operation safe, tested and ready.</p>
              <div className="hero-actions">
                <a href="#services" className="button button-orange">Explore services <ArrowDownRight size={17} /></a>
              </div>
            </Reveal>
            <Reveal delay={0.16} className="hero-aside">
              <div className="hero-aside-top">Field note <span>01 / 04</span></div>
              <p>Good engineering is quiet. You notice it when everything keeps working.</p>
              <div className="hero-aside-rule" />
              <div className="hero-aside-meta"><span>Based in India</span><span>Working worldwide</span></div>
            </Reveal>
          </div>
          <div className="container hero-footer">
            <span className="scroll-cue"><span className="scroll-line" /> Scroll to explore</span>
            <span className="hero-coordinates">22° 34′ 11″ N &nbsp; / &nbsp; 88° 21′ 42″ E</span>
          </div>
        </section>

        <QuoteSection />
        <IndustriesSection />
        <TrustStrip />

        <FeatureSection />
        

        
        <ClientSection />



        <section id="approach" className="approach-section section-pad">
          <div className="container">
            <Reveal><SectionLabel>Our approach</SectionLabel><h2>Make the complex<br /><em>feel considered.</em></h2></Reveal>
            <div className="process-grid">
              {process.map(([number, title, copy], index) => (
                <Reveal key={number} delay={index * 0.1} className="process-item">
                  <div className="process-number">{number}</div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  {index < process.length - 1 && <div className="process-line" />}
                </Reveal>
              ))}
            </div>
          </div>
        </section>




        <ContactSection />
      </main>

      <Footer />

      <AnimatePresence>
        {showEnquiry && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowEnquiry(false)}>
            <motion.div className="enquiry-modal" initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }} onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="enquiry-title">
              <button className="modal-close" type="button" onClick={() => setShowEnquiry(false)} aria-label="Close enquiry form"><X size={20} /></button>
              {!sent ? <><SectionLabel>Start a conversation</SectionLabel><h2 id="enquiry-title">Tell us what<br /><em>needs powering.</em></h2><form onSubmit={handleSubmit}><label>Name<input required name="name" placeholder="Your name" /></label><label>Work email<input required type="email" name="email" placeholder="you@company.com" /></label><label>How can we help?<textarea required name="message" placeholder="A few words about your site or project" rows={3} /></label><button type="submit" className="button button-orange modal-submit">Send enquiry <ArrowRight size={16} /></button></form></> : <div className="success-state"><div className="success-icon"><Check /></div><SectionLabel>Message received</SectionLabel><h2>We’ll be in<br /><em>touch shortly.</em></h2><p>Thanks for reaching out. A member of our team will review your note and get back to you.</p><button type="button" className="button button-dark" onClick={() => { setShowEnquiry(false); setSent(false); }}>Close</button></div>}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </motion.div>
    </>
  );
}

function ArrowUpRightIcon() {
  return <ArrowUpRight size={16} />;
}
