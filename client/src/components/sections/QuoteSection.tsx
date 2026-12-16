import { Quote } from "lucide-react";
import { Reveal } from "../ui/Reveal";

export function QuoteSection() {
  return (
    <section className="py-24 bg-[#0b1b2e] relative overflow-hidden flex items-center justify-center">
      {/* Background Decorative Elements */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[#f97316] opacity-5 select-none pointer-events-none">
        <Quote size={400} strokeWidth={1} />
      </div>
      
      <Reveal className="container relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="flex justify-center mb-8">
          <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center text-[#f97316]">
            <Quote size={20} className="fill-current" />
          </div>
        </div>
        
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] tracking-tight mb-8">
          "Engineering excellence isn't just about what we build. It's about the <span className="text-[#f97316]">trust we generate</span> and the progress we power."
        </h2>
        
        <div className="flex flex-col items-center justify-center gap-2">
          <div className="w-10 h-[2px] bg-[#f97316] mb-2 rounded-full"></div>
          <span className="font-bold text-white tracking-widest uppercase text-sm">Pabitra Group</span>
          <span className="text-gray-400 text-xs tracking-wider uppercase font-semibold">Leadership Team</span>
        </div>
      </Reveal>
    </section>
  );
}
