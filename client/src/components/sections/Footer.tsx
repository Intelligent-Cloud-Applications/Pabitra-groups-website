import { 
  Link, 
  Users, 
  Linkedin, 
  Instagram, 
  Facebook,
  Twitter,
  Quote, 
  ShieldCheck, 
  HardHat, 
  Settings, 
  Headset, 
  ChevronRight, 
  Phone, 
  Mail, 
  MapPin,
  ExternalLink 
} from "lucide-react";
import { Reveal } from "../ui/Reveal";

export function Footer() {
  return (
    <footer className="w-full bg-[#0a1121] text-gray-300 relative overflow-hidden mt-12 md:mt-20 border-t border-gray-800">
      
      {/* Transmission Tower Background SVG (Subtle) */}
      <div className="absolute right-2 md:right-auto md:left-1/3 bottom-24 opacity-[0.04] pointer-events-none md:-translate-x-1/2">
        <svg width="300" height="400" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M48 0 l4 0 l10 100 l-24 0 Z" fill="none" stroke="white" strokeWidth="0.5"/>
          <path d="M40 20 l20 0 M35 40 l30 0 M30 60 l40 0 M25 80 l50 0" fill="none" stroke="white" strokeWidth="0.5"/>
          <path d="M48 0 l22 20 M52 0 l-22 20 M45 20 l25 20 M55 20 l-25 20 M42 40 l28 20 M58 40 l-28 20 M38 60 l32 20 M62 60 l-32 20" fill="none" stroke="white" strokeWidth="0.2"/>
        </svg>
      </div>

      <div className="container mx-auto px-5 sm:px-6 max-w-7xl relative z-10 pt-12 pb-10 md:pt-16 md:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 md:gap-y-12">
          
          {/* Column 1: Brand & Features */}
          <div className="border-b border-gray-800/80 pb-8 md:border-b-0 md:pb-0 lg:border-r lg:border-gray-800 lg:pr-8 flex flex-col">
            <Reveal>
              {/* Logo Placeholder */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 shrink-0 bg-[#f97316] rounded flex items-center justify-center font-bold text-white text-xl">
                  P
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white tracking-widest leading-none">PABITRA</h2>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 mt-1">Group</p>
                </div>
              </div>
              
              <p className="text-sm text-gray-400 mb-5 leading-relaxed">
                Delivering reliable electrical solutions that power progress across India.
              </p>
              
              <div className="w-12 h-0.5 bg-[#f97316] mb-6 md:mb-8"></div>

              <div className="space-y-4 sm:space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 shrink-0 rounded-full border border-gray-700 flex items-center justify-center text-[#f97316]">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h5 className="text-sm font-semibold text-white">Trusted Expertise</h5>
                    <p className="text-xs text-gray-400 font-medium mt-0.5">10+ Years of Excellence</p>
                  </div>
                </div>
                <div className="w-full h-px bg-gray-800/50"></div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 shrink-0 rounded-full border border-gray-700 flex items-center justify-center text-[#f97316]">
                    <HardHat size={20} />
                  </div>
                  <div>
                    <h5 className="text-sm font-semibold text-white">Quality Assurance</h5>
                    <p className="text-xs text-gray-400 font-medium mt-0.5">Safe. Reliable. Compliant.</p>
                  </div>
                </div>
                <div className="w-full h-px bg-gray-800/50"></div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 shrink-0 rounded-full border border-gray-700 flex items-center justify-center text-[#f97316]">
                    <Settings size={20} />
                  </div>
                  <div>
                    <h5 className="text-sm font-semibold text-white">End to End Solutions</h5>
                    <p className="text-xs text-gray-400 font-medium mt-0.5">From Concept to Completion</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Column 2: Services */}
          <div className="border-b border-gray-800/80 pb-8 md:border-b-0 md:pb-0 lg:border-r lg:border-gray-800 lg:px-8">
            <Reveal delay={0.1}>
              <h3 className="font-bold text-sm tracking-widest text-white mb-5 md:mb-8 flex items-center gap-3">
                <Link size={16} className="text-[#f97316] shrink-0" />
                SERVICES
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-3.5 md:grid-cols-1 md:gap-y-5">
                {['FREE', '24x7 / 365', 'Installation', 'Testing', 'Maintain'].map((item, idx) => (
                  <li key={idx}>
                    <a href="#" className="group flex items-center text-sm text-gray-400 hover:text-white transition-colors py-0.5">
                      <ChevronRight size={14} className="text-[#f97316] mr-2.5 sm:mr-3 shrink-0 group-hover:translate-x-1 transition-transform" />
                      <span>{item}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Column 3: Quick Links */}
          <div className="border-b border-gray-800/80 pb-8 md:border-b-0 md:pb-0 lg:border-r lg:border-gray-800 lg:px-8 flex flex-col">
            <Reveal delay={0.2} className="flex-grow flex flex-col">
              <h3 className="font-bold text-sm tracking-widest text-white mb-5 md:mb-8 flex items-center gap-3">
                <Link size={16} className="text-[#f97316] shrink-0" />
                QUICK LINKS
              </h3>
              <ul className="space-y-3.5 md:space-y-5 mb-0 lg:mb-10">
                {[
                  { name: 'About Us', href: '#about' },
                  { name: 'Career', href: '/careers' },
                  { name: 'Contact Us', href: '/contact' },
                  { name: 'Enquiry Mitali', href: '/mitali-transformers' },
                  { name: 'Mitali Transformer & Switchgear', href: '/mitali-transformers' },
                  { name: 'Pabitra Electrical Workshop', href: '/pabitra-electrical-workshop' },
                  { name: 'Sonali Industries', href: '/sonali-industries' },
                  { name: 'Management Software Portal', href: 'https://pabitraelectricals.tekkzy.com/', external: true }
                ].map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.href}
                      {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center text-sm text-gray-400 hover:text-white transition-colors py-0.5"
                    >
                      <ChevronRight size={14} className="text-[#f97316] mr-2.5 sm:mr-3 shrink-0 group-hover:translate-x-1 transition-transform" />
                      <span className="leading-snug">{link.name}</span>
                      {link.external && <ExternalLink size={12} className="ml-1.5 shrink-0 opacity-60 group-hover:opacity-100 text-[#f97316]" />}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Column 4: Follow Us & External Links */}
          <div className="lg:pl-8">
            <Reveal delay={0.3}>
              <h3 className="font-bold text-sm tracking-widest text-white mb-5 md:mb-6 flex items-center gap-3">
                <Users size={16} className="text-[#f97316] shrink-0" />
                FOLLOW US
              </h3>
              <div className="flex gap-3.5 sm:gap-4 mb-6 md:mb-8">
                <a href="https://www.facebook.com/Pabitra-Groups-1659581577592459/" target="_blank" rel="noreferrer" aria-label="Pabitra Groups on Facebook" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-[#f97316] transition-all">
                  <Facebook size={16} />
                </a>
                <a href="https://twitter.com/pabitragroups" target="_blank" rel="noreferrer" aria-label="Pabitra Groups on Twitter" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-[#f97316] transition-all">
                  <Twitter size={16} />
                </a>
                <a href="https://www.linkedin.com/in/pabitragroups" target="_blank" rel="noreferrer" aria-label="Pabitra Groups on LinkedIn" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-[#f97316] transition-all">
                  <Linkedin size={16} />
                </a>
              </div>
              
              <div className="mb-7 md:mb-10 flex gap-3.5 items-start">
                <Quote size={22} className="text-[#f97316] flex-shrink-0 rotate-180 mt-0.5 sm:w-6 sm:h-6" />
                <div className="border-l-2 border-[#f97316] pl-4 py-0.5">
                  <p className="text-sm italic text-gray-400 leading-relaxed">
                    Engineering for uptime. <br />
                    <span className="text-white font-medium">The people behind the switch.</span>
                  </p>
                </div>
              </div>

              <h3 className="font-bold text-sm tracking-widest text-white mb-4 uppercase">
                External Link
              </h3>
              
              <div className="flex items-center gap-4 pb-4 md:pb-6">
                <div className="bg-white p-1.5 rounded-lg w-max shrink-0">
                  <img 
                    src="https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=PabitraGroups" 
                    alt="QR Code" 
                    className="w-16 h-16" 
                  />
                </div>
                <div className="relative">
                  <p className="text-xs text-gray-400 leading-relaxed">Scan to visit<br/>our resources</p>
                  {/* Custom SVG arrow */}
                  <svg className="hidden sm:block absolute -bottom-6 left-0 text-[#f97316] w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" transform="scale(-1, 1) translate(-24, 0)" />
                  </svg>
                </div>
              </div>
              
            </Reveal>
          </div>

        </div>
      </div>

      {/* Bottom Contact Bar */}
      <div className="bg-[#0f172a] py-5 md:py-6 relative z-10 border-t border-gray-800">
        <div className="container mx-auto max-w-7xl px-5 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center divide-y divide-gray-800/80 md:divide-y-0 md:gap-6 text-sm text-gray-300">
            
            <div className="flex items-center gap-4 py-3.5 first:pt-0 md:py-0">
              <div className="w-10 h-10 shrink-0 rounded-lg border border-gray-700 bg-[#0a1121]/60 flex items-center justify-center text-[#f97316]">
                <Phone size={18} />
              </div>
              <div className="flex flex-col min-w-0">
                <a href="tel:+917894423488" className="font-semibold text-white hover:text-[#f97316] transition-colors">+91 78944 23488</a>
                <a href="tel:+919078072700" className="font-semibold text-white hover:text-[#f97316] transition-colors">+91 90780 72700</a>
              </div>
            </div>

            <div className="hidden md:block w-px h-12 bg-gray-800"></div>

            <div className="flex items-center gap-4 py-3.5 md:py-0">
              <div className="w-10 h-10 shrink-0 rounded-lg border border-gray-700 bg-[#0a1121]/60 flex items-center justify-center text-[#f97316]">
                <Mail size={18} />
              </div>
              <a href="mailto:hello@pabitraworkshop.com" className="font-semibold text-white hover:text-[#f97316] transition-colors break-all min-w-0">hello@pabitraworkshop.com</a>
            </div>

            <div className="hidden md:block w-px h-12 bg-gray-800"></div>

            <div className="flex items-center gap-4 py-3.5 last:pb-0 md:py-0">
              <div className="w-10 h-10 shrink-0 rounded-lg border border-gray-700 bg-[#0a1121]/60 flex items-center justify-center text-[#f97316]">
                <MapPin size={18} />
              </div>
              <p className="font-semibold text-white">Odisha, India</p>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Credit / Watermark Bar */}
      <div className="bg-[#070c18] py-4 relative z-10 border-t border-gray-800/80">
        <div className="container mx-auto max-w-7xl px-5 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center text-xs text-gray-400 leading-relaxed">
            <p>&copy; {new Date().getFullYear()} Pabitra Groups. All rights reserved.</p>
            <p>
              Crafted by{" "}
              <a
                href="https://tekkzy.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f97316] hover:text-orange-400 font-semibold underline-offset-4 hover:underline transition-colors"
              >
                Tekkzy
              </a>{" "}
              — AI-Powered Intelligent Cloud Solutions
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
