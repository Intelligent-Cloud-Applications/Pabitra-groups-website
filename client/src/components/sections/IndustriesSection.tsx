import { ArrowRight, ExternalLink, Users, Award, Zap, Settings, ShieldCheck, Building2 } from "lucide-react";
import { Link } from "wouter";
import { Reveal } from "../ui/Reveal";

interface IndustryLink {
  label: string;
  href: string;
}

interface IndustryItem {
  id: string;
  logo: string;
  title: string;
  desc: string;
  path?: string;
  links?: IndustryLink[];
}

export function IndustriesSection() {
  const industries: IndustryItem[] = [
    {
      id: "01",
      logo: "/images/brand/pewpl-logo.png",
      title: "PABITRA ELECTRICAL WORKSHOP",
      desc: "Pabitra Electrical Works Pvt. Ltd has its own EPC Division providing complete solution on Turn Key Basis to Power Infrastructure Projects right from conceptualizing, planning, designing to execution.",
      path: "/pabitra-electrical-workshop"
    },
    {
      id: "02",
      logo: "/images/brand/sonali-logo.png",
      title: "SONALI INDUSTRIES",
      desc: "Sonali Industries, is an ISO 9001:2015 Certified company, We are manufacturing PSC Poles. We have employed skilled and genius technical personnel to design customized Products as per client requirements.",
      path: "/sonali-industries"
    },
    {
      id: "03",
      logo: "/images/brand/mitali-logo.png",
      title: "MITALI TRANSFORMERS & SWITCHGEAR PVT. LTD.",
      desc: "Mitali Transformers & Switchgear Pvt Ltd. is an Indian based Electrical Equipment Manufacturing company. MTSGPL was established in 2010 and is now having well established state-of-art manufacturing facility.",
      path: "/mitali-transformers"
    },
    {
      id: "04",
      logo: "/images/brand/adventure-hotels-logo.png",
      title: "THE ADVENTURE HOTELS & RESORTS",
      desc: "A hospitality venture of Pabitra Groups offering premium hotel stays, convention venues, and resort experiences built around warm service and comfort.",
      links: [
        { label: "Hotel", href: "https://theadventurehotels.com/" },
        { label: "Resort", href: "https://theadventurehotels.com/adventure-convention-and-resort.html" }
      ]
    }
  ];

  return (
    <section id="industries" className="py-24 relative overflow-hidden bg-[#fcfbf9]">
      {/* Background dotted grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:32px_32px] opacity-70 z-0"></div>

      {/* Diagonal Brand Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
      >
        <img
          src="/images/brand/pabitra-groups-watermark.png"
          alt=""
          className="w-[620px] sm:w-[820px] xl:w-[1050px] max-w-none opacity-[0.065] -rotate-[22deg] object-contain"
        />
      </div>
      
      <div className="container relative z-10">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 lg:gap-10 items-stretch">
          
          {/* Left Column: Text & Stats */}
          <Reveal className="xl:col-span-5 flex flex-col justify-between h-full pt-4 xl:pt-0">
            <div>
              <div className="mb-2 flex items-center gap-4">
                <div className="w-8 h-px bg-[#f97316]"></div>
                <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">OUR GROUP</span>
              </div>
              
              <h2 className="text-[3.5rem] md:text-7xl font-extrabold text-[#f97316] leading-[1.1] mb-6 tracking-tight">
                Our<br/>Industries
              </h2>
              
              <div className="flex gap-2 mb-8">
                 <div className="w-12 h-1 bg-[#f97316] rounded-full"></div>
                 <div className="w-3 h-1 bg-[#f97316] rounded-full"></div>
              </div>
              
              <div className="space-y-4 mb-8 max-w-lg">
                <p className="text-gray-800 font-medium text-[15px] leading-relaxed">
                  Driven by expertise and powered by innovation, Pabitra Groups brings together specialized companies delivering end-to-end electrical engineering, power infrastructure, and modern hospitality across Odisha and India.
                </p>
                <p className="text-gray-700 font-medium text-[14px] leading-relaxed">
                  From turnkey 11kV/33kV substation EPC execution, ISO 9001:2015 certified PSC pole manufacturing, and precision transformers &amp; switchgear to premium hotels, conventions, and resorts—each division operates with shared accountability, strict quality standards, and a commitment to lasting performance.
                </p>
              </div>

              {/* Division Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 border-t border-gray-200/80 pt-6 mb-8 max-w-lg">
                {[
                  { label: "Power Infrastructure Projects", icon: Zap },
                  { label: "Transformers & Switchgear", icon: Settings },
                  { label: "ISO 9001:2015 PSC Poles", icon: ShieldCheck },
                  { label: "Hotels, Conventions & Resorts", icon: Building2 }
                ].map(({ label, icon: Icon }) => (
                  <div key={label} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-orange-50 text-[#f97316] flex items-center justify-center shrink-0">
                      <Icon size={15} />
                    </div>
                    <span className="text-xs font-bold text-gray-800 tracking-wide leading-snug">{label}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Floating Stats Card */}
            <div className="mt-4 bg-white rounded-2xl shadow-[0_12px_40px_rgb(0,0,0,0.06)] p-7 inline-flex flex-col sm:flex-row gap-8 max-w-max border border-gray-100 relative">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-50 text-[#f97316] rounded-full flex items-center justify-center">
                    <Users size={22} />
                  </div>
                  <div>
                    <div className="font-bold text-[22px] text-gray-900 leading-none">4+</div>
                    <div className="text-[11px] text-gray-700 font-medium mt-1 uppercase tracking-wider font-semibold">Group Companies</div>
                  </div>
               </div>
               
               <div className="hidden sm:block w-px h-12 bg-gray-100 self-center"></div>
               
               <div className="flex items-center gap-4 pr-4">
                  <div className="w-12 h-12 bg-orange-50 text-[#f97316] rounded-full flex items-center justify-center">
                    <Award size={22} />
                  </div>
                  <div>
                    <div className="font-bold text-[22px] text-gray-900 leading-none">10+</div>
                    <div className="text-[11px] text-gray-700 font-medium mt-1 uppercase tracking-wider font-semibold">Years of Excellence</div>
                  </div>
               </div>
            </div>
          </Reveal>

          {/* Right Column: Cards */}
          <div className="xl:col-span-7 flex flex-col justify-between gap-6 relative z-10 pt-8 xl:pt-0">
            {industries.map((ind, idx) => (
              <Reveal key={ind.id} delay={idx * 0.1}>
              <div className="group bg-white rounded-[24px] p-6 shadow-md border border-gray-200 flex flex-col sm:flex-row gap-6 transition-transform hover:-translate-y-1 hover:shadow-lg duration-300">
                
                {/* Logo Box */}
                <div className="flex-shrink-0 w-full sm:w-[140px] h-[140px] bg-[#fff7ed] rounded-[18px] flex items-center justify-center p-5">
                  <img src={ind.logo} alt={ind.title} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                </div>
                
                {/* Center Content */}
                <div className="flex-grow flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[#f97316] font-bold text-lg">{ind.id}</span>
                    <div className="w-6 h-[2px] bg-orange-300 rounded-full"></div>
                  </div>
                  <h3 className="font-bold text-gray-900 text-[15px] mb-2 tracking-wide uppercase">{ind.title}</h3>
                  <p className="text-gray-700 font-medium text-[13px] leading-relaxed line-clamp-3">
                    {ind.desc}
                  </p>
                  {ind.links && (
                    <div className="flex flex-wrap items-center gap-2.5 mt-3.5">
                      {ind.links.map((ext) => (
                        <a
                          key={ext.label}
                          href={ext.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#fff7ed] text-[#ea580c] border border-orange-200 hover:bg-[#f97316] hover:text-white hover:border-[#f97316] transition-colors"
                        >
                          <span>{ext.label}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Action Column */}
                <div className="flex-shrink-0 flex sm:flex-col items-center justify-between sm:justify-center gap-4 sm:w-20 sm:border-l border-gray-50 sm:pl-4 mt-4 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-t-0">
                  {ind.path ? (
                    <Link
                      href={ind.path}
                      aria-label={`Explore ${ind.title}`}
                      className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white text-[#f97316] shadow-[0_4px_15px_-3px_rgba(249,115,22,0.2)] group-hover:bg-[#f97316] group-hover:text-white transition-all duration-300"
                    >
                      <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  ) : (
                    <a
                      href={ind.links?.[0]?.href ?? "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${ind.title}`}
                      className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white text-[#f97316] shadow-[0_4px_15px_-3px_rgba(249,115,22,0.2)] group-hover:bg-[#f97316] group-hover:text-white transition-all duration-300"
                    >
                      <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                  )}
                </div>
                
              </div>
              </Reveal>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
