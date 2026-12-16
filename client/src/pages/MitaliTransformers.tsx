import { Link } from "wouter";
import { Navbar } from "../components/sections/Navbar";
import { Footer } from "../components/sections/Footer";
import { useState, useEffect, FormEvent } from "react";
import { GlobalReveal } from "../components/ui/GlobalReveal";
import {
  Building2,
  ChevronRight,
  ArrowRight,
  Package,
  Target,
  Eye,
  ShieldCheck,
  Star,
  MapPin,
  Camera,
  MessageSquare,
  X,
  Check,
  Zap,
  Settings,
} from "lucide-react";

export default function MitaliTransformers() {
  const [activeTab, setActiveTab] = useState("HOME");
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [sent, setSent] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    "/images/hero/mitali-1.png",
    "/images/hero/mitali-2.png",
    "/images/hero/mitali-3.png",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const sidebarLinks = [
    { title: "HOME", icon: Building2 },
    { title: "OUR PRODUCTS", icon: Package },
    { title: "TRANSFORMERS", icon: Zap },
    { title: "VISION", icon: Eye },
    { title: "MISSION", icon: Target },
    { title: "QUALITY POLICY", icon: ShieldCheck },
    { title: "OUR FOCUS IS ON", icon: Star },
    { title: "CONTACT US", icon: MessageSquare },
    { title: "FACTORY AT", icon: MapPin },
    { title: "GALLERY", icon: Camera },
  ];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfbf9] overflow-x-hidden">
      <Navbar />

      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-[#1a0a00] via-[#2d1810] to-[#0a1121] pt-[130px] pb-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src="/images/hero/mitali-3.png"
            alt="Mitali Transformer & Switchgear"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a0a00]/95 via-[#f97316]/20 to-[#0a1121]/90"></div>
        <div className="container mx-auto relative z-10 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-[2px] bg-[#f97316]"></div>
              <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                ELECTRICAL EQUIPMENT MANUFACTURING
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3">
              Mitali Transformer & Switchgear
            </h1>
            <div className="flex items-center text-sm font-medium text-gray-300">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span className="mx-3 text-gray-700 font-medium">/</span>
              <span className="text-[#f97316]">Mitali Transformer & Switchgear</span>
            </div>
          </div>
          <img src="/images/brand/mitali-logo.png" alt="Mitali Logo" className="hidden md:block h-16 lg:h-20 object-contain opacity-90 self-end" />
        </div>
      </div>

      {/* Main Layout */}
      <div className="flex-grow container mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col xl:flex-row gap-8">
          {/* Left Sidebar */}
          <aside className="w-full xl:w-[320px] flex-shrink-0">
            <div className="bg-[#0a1121] rounded-2xl overflow-hidden relative xl:pb-20 shadow-lg xl:sticky xl:top-24">
              <ul className="flex xl:flex-col gap-1 p-3 overflow-x-auto xl:overflow-x-visible whitespace-nowrap xl:whitespace-normal">
                {sidebarLinks.map((link, idx) => {
                  const Icon = link.icon;
                  const isActive = activeTab === link.title;
                  return (
                    <li key={idx}>
                      <button
                        onClick={() => setActiveTab(link.title)}
                        className={`w-full group flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-300 ${
                          isActive
                            ? "bg-[#d95d18] text-white shadow-md shadow-orange-900/20"
                            : "text-gray-300 hover:bg-white/5"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <Icon
                            size={18}
                            className={isActive ? "text-white" : "text-[#d95d18]"}
                          />
                          <span
                            className={`text-[13px] font-bold tracking-wide ${
                              isActive
                                ? "text-white"
                                : "text-gray-300 group-hover:text-white transition-colors"
                            }`}
                          >
                            {link.title}
                          </span>
                        </div>
                        <ChevronRight
                          size={16}
                          className={
                            isActive
                              ? "text-white"
                              : "text-gray-700 font-medium group-hover:text-white transition-colors"
                          }
                        />
                      </button>
                      {!isActive &&
                        idx !== sidebarLinks.length - 1 &&
                        activeTab !== sidebarLinks[idx + 1]?.title && (
                          <div className="hidden xl:block h-[1px] w-full bg-gradient-to-r from-transparent via-gray-800 to-transparent my-1 opacity-50"></div>
                        )}
                    </li>
                  );
                })}
              </ul>

              {/* Bottom graphic */}
              <div className="absolute bottom-0 left-0 right-0 h-24 opacity-10 pointer-events-none">
                <svg
                  viewBox="0 0 100 60"
                  className="w-full h-full"
                  preserveAspectRatio="none"
                >
                  <rect x="20" y="5" width="6" height="55" fill="white" opacity="0.5" />
                  <rect x="30" y="15" width="6" height="45" fill="white" opacity="0.3" />
                  <rect x="65" y="10" width="6" height="50" fill="white" opacity="0.4" />
                  <rect x="75" y="20" width="6" height="40" fill="white" opacity="0.3" />
                  <line x1="15" y1="30" x2="85" y2="30" stroke="white" strokeWidth="1" opacity="0.2" />
                </svg>
              </div>
            </div>
          </aside>

          {/* Right Content Area */}
          <main className="flex-grow min-w-0">
            <GlobalReveal dependencies={[activeTab]}>
            {/* ==================== HOME ==================== */}
            {activeTab === "HOME" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Massive Hero Carousel — matches Pabitra Workshop */}
                <div className="relative w-full h-[450px] lg:h-[500px] rounded-2xl overflow-hidden shadow-xl mb-12 group">
                  {heroSlides.map((img, idx) => (
                    <div 
                      key={idx}
                      className={`absolute inset-0 transition-opacity duration-1000 ${
                        idx === currentSlide ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <img 
                        src={img} 
                        alt={`Hero image ${idx + 1}`} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0a1121]/90 via-[#0a1121]/60 to-transparent"></div>
                  
                  <div className="absolute inset-0 flex flex-col justify-center px-10 lg:px-16 pointer-events-none">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-[2px] bg-[#f97316]"></div>
                      <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">POWERING PROGRESS</span>
                    </div>
                    
                    <h2 className="text-5xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6">
                      <span className="text-white block">POWERING</span>
                      <span className="text-[#f97316] block">THE NATION</span>
                    </h2>
                    
                    <p className="text-gray-200 text-lg lg:text-xl max-w-md mb-8 leading-relaxed">
                      Manufacturing premium Transformers & Switchgear for India's power infrastructure.
                    </p>
                  </div>

                  {/* Carousel Navigation */}
                  <button 
                    onClick={() => setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1))}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 border border-white/10 flex items-center justify-center text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80 z-10"
                  >
                     <ChevronRight className="rotate-180" size={20} />
                  </button>
                  <button 
                    onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#d95d18] flex items-center justify-center text-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#c25113] z-10"
                  >
                     <ChevronRight size={20} />
                  </button>

                  {/* Pagination Dots */}
                  <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-10">
                    {heroSlides.map((_, idx) => (
                      <button 
                        key={idx} 
                        onClick={() => setCurrentSlide(idx)}
                        className={`rounded-full transition-all ${idx === currentSlide ? 'w-6 h-2.5 bg-[#d95d18]' : 'w-2.5 h-2.5 bg-white/70 hover:bg-white'}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Welcome Content */}
                <div className="flex flex-col gap-12">
                  <div className="w-full">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-[2px] bg-[#f97316]"></div>
                      <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                        WELCOME TO
                      </span>
                    </div>
                    <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                      Mitali Transformer & Switchgear
                    </h3>
                    <div className="w-12 h-1 bg-[#f97316] mb-6"></div>

                    <div className="text-gray-800 font-medium text-[15px] leading-relaxed mb-8 space-y-4 max-w-4xl">
                      <p>
                        <strong className="text-[#0a1121]">Mitali Transformer & Switchgear Pvt Ltd.</strong> is an Indian based Electrical Equipment Manufacturing company. MTSGPL was established in 2010 and is now having well established state-of-art manufacturing facilities at Odisha. 
                      </p>
                      <p>
                        MTSPL's present manufacturing range extends from 10KVA, 16KVA, 25KVA, 63KVA, 100KVA, 250KVA, 500KVA 11KV class, followed by continuous in-house technical research with the use of best quality raw materials to comply with the latest standards. Thousands of transformers are working around the India, manufactured by MTSPL.
                      </p>
                      <p>
                        MTSPL is <strong className="text-[#f97316]">ISO 9001-2008 certified company</strong> which is continuously engaged in manufacturing transformers as per IS, 2026, bs-171, IEC-76 & IEC-726 with reference to bureau of energy efficiency Power Saving Guide. Mitali Transformer & Switchgear Private Limited is a part of Pabitra Group of companies with diverse interest in manufacturing Power, Distribution Transformers and etc.
                      </p>
                    </div>

                    {/* Latest Products Section */}
                    <div className="mt-12">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-[2px] bg-[#f97316]"></div>
                        <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                          OUR EXPERTISE
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-[#0a1121] mb-6">
                        Latest Products
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                          { title: "Distribution Transformer", icon: Zap },
                          { title: "Power Transformer", icon: Zap },
                          { title: "Custom Switchgear", icon: Settings },
                        ].map((product, idx) => (
                          <div
                            key={idx}
                            className="bg-[#fcfbf9] border border-gray-100 rounded-2xl p-6 text-center hover:shadow-xl hover:border-orange-100 transition-all group"
                          >
                            <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                              <product.icon size={28} className="text-[#d95d18]" />
                            </div>
                            <h4 className="font-bold text-[#0a1121]">
                              {product.title}
                            </h4>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== OUR PRODUCTS ==================== */}
            {activeTab === "OUR PRODUCTS" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                    OUR EXPERTISE
                  </span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Our Products
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-8"></div>
                <p className="text-gray-700 font-medium mb-12 max-w-3xl leading-relaxed">
                  Mitali Transformer & Switchgear offers a comprehensive range of electrical equipment manufactured with the highest quality raw materials and complying with the latest IS, IEC, and BS standards. 
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {[
                    {
                      title: "Power Transformers",
                      description: "Heavy-duty power transformers designed for high-voltage transmission networks. Engineered for maximum efficiency, minimum losses, and long operational life under extreme conditions.",
                      image: "https://placehold.co/800x600/0a1121/f97316?text=Power+Transformer",
                    },
                    {
                      title: "Distribution Transformers",
                      description: "Ranging from 10KVA to 500KVA 11KV class. These reliable distribution transformers step down voltage for industrial and residential use, conforming strictly to ISO and Bureau of Energy Efficiency guidelines.",
                      image: "https://placehold.co/800x600/0a1121/f97316?text=Distribution+Transformer",
                    },
                    {
                      title: "Compact / Package Substations",
                      description: "Fully enclosed, ready-to-install compact substations combining transformers, MV switchgear, and LV boards into a single robust enclosure for space-saving and secure power distribution.",
                      image: "https://placehold.co/800x600/0a1121/f97316?text=Compact+Substation",
                    },
                    {
                      title: "Low & Medium Voltage Switchgears",
                      description: "High-performance electrical panels, control boards, and distribution panels ensuring safe switching, protection, and control of electrical circuits.",
                      image: "https://placehold.co/800x600/0a1121/f97316?text=LV+%26+MV+Switchgear",
                    },
                    {
                      title: "Circuit Breakers & Components",
                      description: "Premium grade Molded Case Circuit Breakers (MCCB) and Air Circuit Breakers (ACB) designed to protect electrical circuits from overload and short-circuit damage.",
                      image: "https://placehold.co/800x600/0a1121/f97316?text=Circuit+Breakers",
                    },
                  ].map((product, idx) => (
                    <div key={idx} className="bg-[#fcfbf9] rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all group flex flex-col">
                      <div className="h-64 overflow-hidden relative bg-gray-100">
                        <img 
                          src={product.image} 
                          alt={product.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>
                      <div className="p-8 flex flex-col flex-grow">
                        <h4 className="text-xl font-bold text-[#0a1121] mb-3 group-hover:text-[#f97316] transition-colors">{product.title}</h4>
                        <p className="text-gray-600 text-sm leading-relaxed flex-grow">{product.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==================== TRANSFORMERS ==================== */}
            {activeTab === "TRANSFORMERS" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                    MANUFACTURING RANGE
                  </span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Transformers
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-8"></div>

                <p className="text-gray-700 font-medium mb-10 max-w-4xl leading-relaxed">
                  MTSPL's present manufacturing range covers a comprehensive portfolio of distribution and power transformers, continuously refined through in-house technical research with the use of best quality raw materials to comply with the latest standards.
                </p>

                {/* KVA Ratings Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-12">
                  {["10 KVA", "16 KVA", "25 KVA", "63 KVA", "100 KVA", "250 KVA", "500 KVA", "11KV Class", "33KV Class"].map((rating, idx) => (
                    <div key={idx} className="bg-[#fcfbf9] border border-gray-100 rounded-2xl p-6 text-center hover:border-orange-200 hover:shadow-lg transition-all group">
                      <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                        <Zap size={22} className="text-[#d95d18]" />
                      </div>
                      <span className="text-lg font-bold text-[#0a1121]">{rating}</span>
                    </div>
                  ))}
                </div>

                {/* Special Capabilities */}
                <div className="bg-gradient-to-br from-[#0a1121] to-[#162033] rounded-2xl p-8 lg:p-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-[2px] bg-[#f97316]"></div>
                    <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                      SPECIAL CAPABILITIES
                    </span>
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-4">
                    Cast Resin Dry Type Transformers
                  </h4>
                  <p className="text-gray-300 leading-relaxed mb-8">
                    In addition to the above, we have the expertise to design, manufacture, & test cast resin dry type transformers for a client's special and stringent requirements to converter, rectifier, static excitation and other special applications as well.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      "Converter Duty Transformers",
                      "Rectifier Transformers",
                      "Static Excitation Transformers",
                      "Special Application Transformers",
                      "Furnace Transformers",
                      "Auto Transformers"
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-[#f97316]/20 flex items-center justify-center flex-shrink-0">
                          <Check size={14} className="text-[#f97316]" />
                        </div>
                        <span className="text-gray-200 font-medium text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Standards Compliance */}
                <div className="mt-10 bg-[#fcfbf9] rounded-2xl border border-gray-100 p-8">
                  <h4 className="text-xl font-bold text-[#0a1121] mb-4">Standards & Compliance</h4>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    All transformers are manufactured as per the following international and national standards:
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {["IS 2026", "BS-171", "IEC-76", "IEC-726", "Bureau of Energy Efficiency"].map((std, idx) => (
                      <span key={idx} className="bg-white border border-gray-200 rounded-full px-5 py-2 text-sm font-bold text-[#0a1121] hover:border-[#f97316] hover:text-[#f97316] transition-colors">
                        {std}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ==================== VISION ==================== */}
            {activeTab === "VISION" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                    OUR VISION
                  </span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Vision
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-10"></div>

                {/* Vision Statement Card */}
                <div className="bg-gradient-to-br from-[#0a1121] to-[#162033] rounded-2xl p-10 lg:p-14 relative overflow-hidden">
                  {/* Decorative Elements */}
                  <div className="absolute top-6 right-8 opacity-10">
                    <Eye size={120} className="text-white" />
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#f97316] via-[#ea580c] to-transparent"></div>

                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-14 h-14 bg-[#f97316]/20 rounded-2xl flex items-center justify-center">
                        <Eye size={28} className="text-[#f97316]" />
                      </div>
                    </div>

                    <p className="text-gray-100 text-lg lg:text-xl leading-relaxed max-w-3xl font-medium">
                      To emerge and be recognized globally as a one stop solution provider for energy management services and power conditioning equipments, continually contributing towards energy efficiency and environmental health and adding value to our stakeholders and customers.
                    </p>
                  </div>
                </div>

                {/* Vision Pillars */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
                  {[
                    {
                      title: "Global Recognition",
                      desc: "To be recognized as a world-class provider of energy management and power conditioning solutions.",
                      icon: Star,
                    },
                    {
                      title: "Energy Efficiency",
                      desc: "Continually contributing towards energy efficiency and sustainable environmental health.",
                      icon: Zap,
                    },
                    {
                      title: "Stakeholder Value",
                      desc: "Adding meaningful value to our stakeholders, partners, and customers through excellence.",
                      icon: Target,
                    },
                  ].map((pillar, idx) => (
                    <div key={idx} className="bg-[#fcfbf9] border border-gray-100 rounded-2xl p-8 text-center hover:shadow-lg hover:border-orange-100 transition-all group">
                      <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
                        <pillar.icon size={26} className="text-[#d95d18]" />
                      </div>
                      <h4 className="font-bold text-[#0a1121] text-lg mb-2">{pillar.title}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{pillar.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==================== MISSION ==================== */}
            {activeTab === "MISSION" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                    OUR MISSION
                  </span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Mission
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-10"></div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      title: "Preferred Energy Partner",
                      desc: "Emerge as a preferred supplier of energy management services and products by technological innovation.",
                      icon: Zap,
                    },
                    {
                      title: "Eco-Friendly Products",
                      desc: "Add eco friendly products in our range to contribute towards reducing energy losses.",
                      icon: ShieldCheck,
                    },
                    {
                      title: "Global Presence",
                      desc: "Become a global player in large scale projects by having strategic tie-ups.",
                      icon: Star,
                    },
                    {
                      title: "Value Driven Organization",
                      desc: "Have a strong value driven organization and a team of motivated professionals by fostering a culture of openness and mutual concern.",
                      icon: Target,
                    },
                  ].map((mission, idx) => (
                    <div key={idx} className="bg-[#fcfbf9] border border-gray-100 rounded-2xl p-8 hover:shadow-lg hover:border-orange-100 transition-all group flex gap-5">
                      <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <mission.icon size={26} className="text-[#d95d18]" />
                      </div>
                      <div>
                        <h4 className="font-bold text-[#0a1121] text-lg mb-2">{mission.title}</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{mission.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==================== QUALITY POLICY ==================== */}
            {activeTab === "QUALITY POLICY" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                    OUR COMMITMENT
                  </span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Quality Policy
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-10"></div>

                {/* Quality Statement */}
                <div className="bg-[#fcfbf9] border border-gray-100 rounded-2xl p-8 lg:p-10 mb-10">
                  <p className="text-gray-800 font-medium text-[15px] leading-relaxed">
                    We have continued to maintain satisfactorily the quality management system within the organization. We design, manufacture, supply and repair transformers, voltage controllers, motor controllers and power factor controllers in conformity to the standard requirements of <strong className="text-[#f97316]">ISO 9001:2008</strong>. We follow quality assurance plan to ensure delivery of quality products and services.
                  </p>
                </div>

                {/* Quality Focus Areas */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { title: "Transformers", desc: "Design, manufacturing, supply and repair of distribution and power transformers.", icon: Zap },
                    { title: "Voltage Controllers", desc: "Precision voltage regulation equipment for stable power supply.", icon: Settings },
                    { title: "Motor Controllers", desc: "Advanced motor control systems for industrial applications.", icon: Settings },
                    { title: "Power Factor Controllers", desc: "Efficient power factor correction for optimized energy consumption.", icon: ShieldCheck },
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-5 items-start p-6 bg-white border border-gray-100 rounded-2xl hover:shadow-lg hover:border-orange-100 transition-all group">
                      <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <item.icon size={22} className="text-[#d95d18]" />
                      </div>
                      <div>
                        <h4 className="font-bold text-[#0a1121] mb-1">{item.title}</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* ISO Badge */}
                <div className="mt-10 bg-gradient-to-br from-[#0a1121] to-[#162033] rounded-2xl p-8 flex items-center gap-6">
                  <div className="w-16 h-16 bg-[#f97316]/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <ShieldCheck size={32} className="text-[#f97316]" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">ISO 9001:2008 Certified</h4>
                    <p className="text-gray-300 text-sm leading-relaxed">Our quality management system is certified and regularly audited to ensure continuous improvement and customer satisfaction.</p>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== OUR FOCUS IS ON ==================== */}
            {activeTab === "OUR FOCUS IS ON" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                    KEY AREAS
                  </span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Our Focus Is On
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-10"></div>

                <div className="flex flex-col gap-6">
                  {[
                    {
                      title: "Total Quality Management",
                      desc: "Implementing Quality Management Systems for Total Quality Management.",
                      icon: ShieldCheck,
                    },
                    {
                      title: "Improvement Plans",
                      desc: 'Formulating and monitoring "Improvement Plans" with focus on internal system strength and customer satisfaction.',
                      icon: Target,
                    },
                    {
                      title: "Audits & Preventive Actions",
                      desc: "Regular audits and preventive actions on Critical Quality Issues.",
                      icon: Star,
                    },
                  ].map((focus, idx) => (
                    <div key={idx} className="bg-[#fcfbf9] border border-gray-100 rounded-2xl p-8 hover:shadow-lg hover:border-orange-100 transition-all group flex gap-6 items-start">
                      <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <focus.icon size={26} className="text-[#d95d18]" />
                      </div>
                      <div>
                        <h4 className="font-bold text-[#0a1121] text-lg mb-2">{focus.title}</h4>
                        <p className="text-gray-600 text-[15px] leading-relaxed">{focus.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==================== FACTORY AT ==================== */}
            {activeTab === "FACTORY AT" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                    OUR LOCATION
                  </span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Factory At
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-10"></div>

                <div className="bg-gradient-to-br from-[#0a1121] to-[#162033] rounded-2xl p-10 lg:p-14 relative overflow-hidden">
                  <div className="absolute top-6 right-8 opacity-10">
                    <MapPin size={120} className="text-white" />
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#f97316] via-[#ea580c] to-transparent"></div>

                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-14 h-14 bg-[#f97316]/20 rounded-2xl flex items-center justify-center">
                        <MapPin size={28} className="text-[#f97316]" />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <p className="text-white text-xl font-bold">At - Dunguripadar</p>
                      <p className="text-gray-300 text-lg font-medium">NH-26, Kesinga Road</p>
                      <p className="text-gray-300 text-lg font-medium">PO - Thuapadar</p>
                      <p className="text-gray-300 text-lg font-medium">Bhawanipatna, Kalahandi</p>
                      <p className="text-[#f97316] text-xl font-bold mt-4">Odisha, India</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== GALLERY ==================== */}
            {activeTab === "GALLERY" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                    OUR FACILITY
                  </span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Gallery
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-10"></div>

                <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
                  {[
                    "mitali-industries-gallery.jpg",
                    "thumbs_DSC01042.jpg",
                    "thumbs_DSC07903.jpg",
                    "thumbs_DSC07904.jpg",
                    "thumbs_DSC07907.jpg",
                    "thumbs_DSC_0122.jpg",
                    "thumbs_DSC_0125.jpg",
                    "thumbs_DSC_0126-1.jpg",
                    "thumbs_DSC_0127.jpg",
                    "thumbs_DSC_0129.jpg",
                    "thumbs_DSC_0130.jpg",
                    "thumbs_DSC_0131.jpg",
                    "thumbs_DSC_0140.jpg",
                  ].map((img, idx) => (
                    <div
                      key={idx}
                      className="break-inside-avoid rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:border-orange-100 transition-all group"
                    >
                      <img
                        src={`/images/gallery/mitali/${img}`}
                        alt={`Mitali Industries Gallery ${idx + 1}`}
                        className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ==================== CONTACT US ==================== */}
            {activeTab === "CONTACT US" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                    GET IN TOUCH
                  </span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Contact Us
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-10"></div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Head Office */}
                  <div className="bg-[#fcfbf9] border border-gray-100 rounded-2xl p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
                        <Building2 size={22} className="text-[#d95d18]" />
                      </div>
                      <h4 className="font-bold text-[#0a1121] text-lg">Head Office</h4>
                    </div>
                    <div className="space-y-3">
                      <p className="text-[#0a1121] font-bold text-base">PABITRA GROUPS</p>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Chudiharipada, Tarini Mandir Road<br />
                        Bhawanipatna, Kalahandi,<br />
                        Odisha - 766001
                      </p>
                      <div className="pt-3 border-t border-gray-200 space-y-2">
                        <p className="text-gray-700 text-sm">
                          <span className="font-bold text-[#0a1121]">Phone:</span> 06670-233716
                        </p>
                        <p className="text-gray-700 text-sm">
                          <span className="font-bold text-[#0a1121]">Mobile:</span> +91 7894423471, +91 9078072700
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Corporate Office */}
                  <div className="bg-gradient-to-br from-[#0a1121] to-[#162033] rounded-2xl p-8 relative overflow-hidden">
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#f97316] via-[#ea580c] to-transparent"></div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 bg-[#f97316]/20 rounded-xl flex items-center justify-center">
                        <Building2 size={22} className="text-[#f97316]" />
                      </div>
                      <h4 className="font-bold text-white text-lg">Corporate Office</h4>
                    </div>
                    <div className="space-y-3">
                      <p className="text-[#f97316] font-bold text-base">Mitali Transformers & Switchgear Pvt Ltd.</p>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        Plot No: 3971/9464, Pandra,<br />
                        Rasulgarh, Bhubaneswar,<br />
                        Orissa
                      </p>
                      <div className="pt-3 border-t border-white/10 space-y-2">
                        <p className="text-gray-300 text-sm">
                          <span className="font-bold text-white">Mobile:</span> 9078072700, 7894423488
                        </p>
                        <p className="text-gray-300 text-sm">
                          <span className="font-bold text-white">Email:</span>{" "}
                          <a href="mailto:mtspl@pabitragroups.com" className="text-[#f97316] hover:underline">
                            mtspl@pabitragroups.com
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Empty States for other tabs */}
            {activeTab !== "HOME" && activeTab !== "OUR PRODUCTS" && activeTab !== "TRANSFORMERS" && activeTab !== "VISION" && activeTab !== "MISSION" && activeTab !== "QUALITY POLICY" && activeTab !== "OUR FOCUS IS ON" && activeTab !== "FACTORY AT" && activeTab !== "GALLERY" && activeTab !== "CONTACT US" && activeTab !== "ENQUIRY" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                    {activeTab}
                  </span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  {activeTab}
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-12"></div>
                
                <div className="text-center py-20 bg-[#fcfbf9] rounded-2xl border border-gray-100 border-dashed">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Package size={32} className="text-[#d95d18]" />
                  </div>
                  <h4 className="text-xl font-bold text-[#0a1121] mb-2">Content Coming Soon</h4>
                  <p className="text-gray-500 text-sm">We are actively working on putting the {activeTab} information here.</p>
                </div>
              </div>
            )}
            </GlobalReveal>
          </main>
        </div>
      </div>

      <Footer />

    </div>
  );
}
