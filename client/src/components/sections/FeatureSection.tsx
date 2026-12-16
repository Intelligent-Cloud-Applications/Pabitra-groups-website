import { ArrowRight, Award, Users, Handshake, Factory, Target, Shield, TrendingUp, Leaf, CheckCircle, Building } from "lucide-react";
import { Reveal } from "../ui/Reveal";

export function FeatureSection() {
  return (
    <section id="about" className="py-24 bg-[#fcfbf9] relative overflow-hidden">
      <div className="container relative z-10">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 xl:gap-12 items-center">
          
          {/* Left Column: Image & Floating Cards */}
          <Reveal className="relative pt-8 pl-8 lg:pr-8 mx-auto w-full max-w-[600px] xl:max-w-none">
            {/* The offset orange border block */}
            <div className="absolute top-0 right-0 lg:right-8 w-4/5 h-[80%] bg-[#ca8a04]/20 rounded-tr-3xl -z-10"></div>
            <div className="absolute top-2 right-2 lg:right-10 w-12 h-12 bg-[#c2410c] rounded-md shadow-lg -z-10"></div>
            
            {/* Main Image Container */}
            <div className="relative z-0 rounded-tl-[80px] rounded-br-md rounded-bl-md rounded-tr-md overflow-hidden border-[3px] border-white shadow-xl">
              <img 
                src="/images/sections/transformers.png" 
                alt="Transformers at a power station" 
                className="w-full h-auto object-cover aspect-[4/5] sm:aspect-[4/3] xl:aspect-[4/5]"
              />
            </div>
            
            {/* Thin decorative lines (behind image, left & top) */}
            <div className="absolute top-4 left-4 w-16 h-16 border-t border-l border-orange-200 rounded-tl-[90px] -z-10"></div>

            {/* Floating White Stats Card */}
            <div className="absolute top-auto bottom-20 sm:bottom-24 -left-4 sm:-left-8 right-4 sm:right-auto bg-white rounded-xl shadow-[0_12px_40px_rgba(0,0,0,0.08)] p-4 sm:p-5 z-20 flex flex-col sm:flex-row gap-4 sm:gap-8 border border-gray-100">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="text-[#c2410c]"><Award size={28} strokeWidth={1.5} /></div>
                <div>
                  <div className="font-bold text-gray-900 leading-tight">ISO 9001:2015</div>
                  <div className="text-[10px] font-bold text-gray-700 font-medium uppercase tracking-wide">Certified</div>
                </div>
              </div>
              <div className="hidden sm:block w-px h-10 bg-gray-200 self-center"></div>
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="text-[#c2410c]"><Users size={28} strokeWidth={1.5} /></div>
                <div>
                  <div className="font-bold text-gray-900 leading-tight">10+</div>
                  <div className="text-[10px] font-bold text-gray-700 font-medium uppercase tracking-wide">Years of Experience</div>
                </div>
              </div>
              <div className="hidden sm:block w-px h-10 bg-gray-200 self-center"></div>
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="text-[#c2410c]"><Handshake size={28} strokeWidth={1.5} /></div>
                <div>
                  <div className="font-bold text-gray-900 leading-tight">100+</div>
                  <div className="text-[10px] font-bold text-gray-700 font-medium uppercase tracking-wide">Projects Delivered</div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Content */}
          <Reveal delay={0.2} className="flex flex-col justify-center pt-8 xl:pt-0">
            
            {/* Eyebrow */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-[#c2410c]"></div>
              <span className="text-[#c2410c] font-bold text-[11px] tracking-[0.2em] uppercase">Built in the field</span>
            </div>
            
            {/* Headings */}
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#111827] leading-[1.1] mb-6 tracking-tight">
              Calm teams.<br/>
              <span className="text-[#c2410c]">Clear outcomes.</span>
            </h2>
            
            <p className="text-[#374151] font-medium text-[17px] mb-4">
              The work is technical. The experience should feel simple.
            </p>
            
            <p className="text-[#6b7280] text-[14px] leading-relaxed mb-10 max-w-lg">
              Pabitra Groups is an ISO 9001:2015 Certified company, which is considered as one of the upcoming names in the field of Electrical & Power Distribution System for more than a decade. We are mainly engaged in Construction, Manufacturing and Trading. We handle various electrical Construction works and also turnkey projects in India.
            </p>
            
            {/* Two Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
              <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-[#c2410c]"><Target size={24} strokeWidth={1.5} /></div>
                  <h3 className="font-bold text-sm tracking-wide text-gray-900">OUR AMBITION</h3>
                </div>
                <p className="text-gray-800 font-medium text-sm leading-relaxed">
                  "Supporting the India with Electrical Solutions and Resources."
                </p>
              </div>
              <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-[#c2410c]"><Shield size={24} strokeWidth={1.5} /></div>
                  <h3 className="font-bold text-sm tracking-wide text-gray-900">OUR VALUES</h3>
                </div>
                <p className="text-gray-800 font-medium text-sm leading-relaxed">
                  Our company values are also known as 'The Power Testing Way'.
                </p>
              </div>
            </div>
            
            {/* 2x2 Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6 sm:gap-y-8 mb-10">
              <div className="flex gap-4 items-start">
                <div className="text-gray-400 mt-0.5 shrink-0"><Users size={22} strokeWidth={1.5} /></div>
                <p className="text-sm text-gray-800 font-medium leading-snug">Keeping our people and customers safe and satisfied</p>
              </div>
              <div className="flex gap-4 items-start">
                <div className="text-gray-400 mt-0.5 shrink-0"><TrendingUp size={22} strokeWidth={1.5} /></div>
                <p className="text-sm text-gray-800 font-medium leading-snug">Financial stability and sustained growth over the long term</p>
              </div>
              <div className="flex gap-4 items-start">
                <div className="text-gray-400 mt-0.5 shrink-0"><Leaf size={22} strokeWidth={1.5} /></div>
                <p className="text-sm text-gray-800 font-medium leading-snug">Being responsible to the environment and local community</p>
              </div>
              <div className="flex gap-4 items-start">
                <div className="text-gray-400 mt-0.5 shrink-0"><CheckCircle size={22} strokeWidth={1.5} /></div>
                <p className="text-sm text-gray-800 font-medium leading-snug">Delivering our promises and value for money</p>
              </div>
            </div>
            


          </Reveal>
        </div>
      </div>
    </section>
  );
}
