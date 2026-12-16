import { Phone, Mail, MapPin } from "lucide-react";
import { Reveal } from "../ui/Reveal";

export function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-[#fafafc] relative overflow-hidden">
      
      {/* Background Graphic (Faint Circuit/Power lines) */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{
             backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10l20 20v20l20 20v20' fill='none' stroke='%23f97316' stroke-width='1'/%3E%3Cpath d='M90 10L70 30v20L50 70v20' fill='none' stroke='%230b1b2e' stroke-width='1'/%3E%3Ccircle cx='30' cy='30' r='2' fill='%23f97316'/%3E%3C/svg%3E")`,
             backgroundSize: '120px'
           }}>
      </div>
      
      {/* Soft gradient fade on the right */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-orange-50/50 to-transparent z-0 blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        {/* Top Title Area */}
        <Reveal>
          <div className="flex mb-20 max-w-4xl mx-auto xl:mx-0">
            {/* Custom Vertical Accent Line */}
            <div className="relative w-1 shrink-0 bg-orange-200/50 mr-6 md:mr-10 my-2 rounded-full overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-[#f97316] rounded-full"></div>
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#f97316] via-orange-400 to-transparent"></div>
            </div>
            
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-[56px] font-extrabold text-[#0b1b2e] leading-[1.1] tracking-tight mb-4">
                Ready to power your <br />
                <span className="text-[#f97316]">next project?</span>
              </h2>
              <p className="text-gray-800 font-medium text-[17px] max-w-[560px] leading-relaxed">
                Get in touch with our engineering team today to discuss how we can build, maintain, and optimize your electrical infrastructure.
              </p>
            </div>
          </div>
        </Reveal>

        {/* The Three Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          
          {/* Card 1: Call Us */}
          <Reveal delay={0.1}>
            <div className="bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-gray-100/50 p-6 sm:p-8 flex flex-col relative pt-8 group hover:-translate-y-1 transition-all duration-300">
              {/* Top Accent Line */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-[#f97316] rounded-b-md"></div>
              
              <div className="flex items-center gap-5 mb-8">
                {/* Icon Wrapper */}
                <div className="w-16 h-16 rounded-full border border-dashed border-[#f97316]/60 p-[3px] flex-shrink-0 group-hover:rotate-12 transition-transform duration-500">
                  <div className="w-full h-full bg-[#f97316] rounded-full flex items-center justify-center text-white shadow-inner">
                    <Phone size={24} fill="currentColor" strokeWidth={1.5} />
                  </div>
                </div>
                {/* Card Title */}
                <div>
                  <h4 className="text-lg font-bold text-[#0b1b2e] uppercase tracking-[0.1em] mb-1">Call Us</h4>
                  <div className="w-6 h-0.5 bg-[#f97316] rounded-full"></div>
                </div>
              </div>
              
              {/* Details Box */}
              <div className="bg-gray-50/80 w-full p-5 rounded-xl border border-gray-100 flex flex-col gap-4 mt-auto">
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-[#f97316]" strokeWidth={2} />
                  <a href="tel:+917894423488" className="text-[17px] font-bold text-[#0b1b2e] hover:text-[#f97316] transition-colors tracking-tight">+91 78944 23488</a>
                </div>
                <div className="w-full h-px border-t border-dashed border-gray-200"></div>
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-[#f97316]" strokeWidth={2} />
                  <a href="tel:+919078072700" className="text-[17px] font-bold text-[#0b1b2e] hover:text-[#f97316] transition-colors tracking-tight">+91 90780 72700</a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card 2: Email Us */}
          <Reveal delay={0.2}>
            <div className="bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-gray-100/50 p-6 sm:p-8 flex flex-col relative pt-8 group hover:-translate-y-1 transition-all duration-300">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-[#f97316] rounded-b-md"></div>
              
              <div className="flex items-center gap-5 mb-8">
                <div className="w-16 h-16 rounded-full border border-dashed border-[#f97316]/60 p-[3px] flex-shrink-0 group-hover:rotate-12 transition-transform duration-500">
                  <div className="w-full h-full bg-[#f97316] rounded-full flex items-center justify-center text-white shadow-inner">
                    <Mail size={24} strokeWidth={2} />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#0b1b2e] uppercase tracking-[0.1em] mb-1">Email Us</h4>
                  <div className="w-6 h-0.5 bg-[#f97316] rounded-full"></div>
                </div>
              </div>
              
              <div className="bg-gray-50/80 w-full p-5 rounded-xl border border-gray-100 flex flex-col justify-center min-h-[96px] mt-auto">
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-[#f97316]" strokeWidth={2} />
                  <a href="mailto:hello@pabitraworkshop.com" className="text-[15px] sm:text-[16px] font-bold text-[#0b1b2e] hover:text-[#f97316] transition-colors tracking-tight truncate">hello@pabitraworkshop.com</a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card 3: Visit Us */}
          <Reveal delay={0.3}>
            <div className="bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-gray-100/50 p-6 sm:p-8 flex flex-col relative pt-8 group hover:-translate-y-1 transition-all duration-300">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-[#f97316] rounded-b-md"></div>
              
              <div className="flex items-center gap-5 mb-8">
                <div className="w-16 h-16 rounded-full border border-dashed border-[#f97316]/60 p-[3px] flex-shrink-0 group-hover:rotate-12 transition-transform duration-500">
                  <div className="w-full h-full bg-[#f97316] rounded-full flex items-center justify-center text-white shadow-inner">
                    <MapPin size={24} strokeWidth={2} />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#0b1b2e] uppercase tracking-[0.1em] mb-1">Visit Us</h4>
                  <div className="w-6 h-0.5 bg-[#f97316] rounded-full"></div>
                </div>
              </div>
              
              <div className="bg-gray-50/80 w-full p-5 rounded-xl border border-gray-100 flex flex-col justify-center min-h-[96px] mt-auto">
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-[#f97316]" strokeWidth={2} />
                  <p className="text-[17px] font-bold text-[#0b1b2e] tracking-tight">Odisha, India</p>
                </div>
              </div>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
