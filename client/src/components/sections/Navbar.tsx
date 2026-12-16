import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Menu, X, Facebook, Twitter, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

interface NavbarProps {
  showSplash?: boolean;
}

export function Navbar({ showSplash = false }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();

  const closeMenu = () => setMenuOpen(false);

  // Helper to handle anchor links correctly whether on home page or not
  const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    closeMenu();
    if (location !== "/") {
      setLocation("/");
      // Wait for navigation then scroll
      setTimeout(() => {
        if (hash === "#top") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      if (hash === "#top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div className="absolute top-0 left-0 w-full z-20">
      <div className="announcement-bar overflow-hidden">
        <div className="container announcement-inner flex justify-between items-center w-full">
          <span className="text-xs sm:text-sm truncate">ISO 9001:2015 certified company</span>
          <div className="hidden sm:flex items-center gap-4">
            <span className="announcement-note hidden md:inline-block">Powering the work behind the work</span>
            <div className="flex items-center gap-2 border-l border-white/20 pl-4">
              <a href="https://www.facebook.com/Pabitra-Groups-1659581577592459/" target="_blank" rel="noreferrer" className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#f97316] transition-colors duration-300">
                <Facebook size={13} className="text-white" />
              </a>
              <a href="https://twitter.com/pabitragroups" target="_blank" rel="noreferrer" className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#f97316] transition-colors duration-300">
                <Twitter size={13} className="text-white" />
              </a>
              <a href="https://www.linkedin.com/in/pabitragroups" target="_blank" rel="noreferrer" className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#f97316] transition-colors duration-300">
                <Linkedin size={13} className="text-white" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <header className={`site-header relative ${location !== "/" ? "bg-[#0b1b2e]" : ""}`}>
        <div className="container header-inner">
          <a href="/" onClick={(e) => handleNavigation(e, "#top")} className="brand" aria-label="Pabitra Groups home" style={{ minWidth: '150px' }}>
            {!showSplash && (
              <motion.img 
                layoutId="brand-logo" 
                transition={{ layout: { type: "spring", bounce: 0.05, duration: 1.1 } }}
                src="/images/brand/pabitra-groups-logo.png" 
                alt="Pabitra Groups — ISO 9001:2015 Certified Company" 
                className="h-16 w-auto object-contain rounded-sm" 
              />
            )}
          </a>
          <button className="mobile-menu-button text-white" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav className={`main-nav ${menuOpen ? "main-nav-open" : ""}`} aria-label="Primary navigation">
            <a href="/" onClick={(e) => handleNavigation(e, "#top")} style={location === "/" ? { color: "#f97316", fontWeight: 700 } : {}}>Home</a>
            <Link href="/gallery" onClick={closeMenu} style={location === "/gallery" ? { color: "#f97316", fontWeight: 700 } : {}}>Gallery</Link>
            <Link href="/careers" onClick={closeMenu} style={location === "/careers" ? { color: "#f97316", fontWeight: 700 } : {}}>Careers</Link>
            <Link href="/contact" onClick={closeMenu} style={location === "/contact" ? { color: "#f97316", fontWeight: 700 } : {}}>Contact Us</Link>
          </nav>
        </div>
      </header>
    </div>
  );
}
