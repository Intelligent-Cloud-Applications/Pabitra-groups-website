import { Link } from "wouter";
import { Navbar } from "../components/sections/Navbar";
import { Footer } from "../components/sections/Footer";
import { useState, useEffect } from "react";
import { GlobalReveal } from "../components/ui/GlobalReveal";
import { 
  Building2, 
  ClipboardList, 
  Wrench, 
  Layers, 
  Map, 
  ShieldCheck, 
  Award, 
  FileText, 
  ClipboardCheck, 
  Search, 
  ListOrdered,
  ChevronRight,
  ArrowRight,
  CheckCircle,
  Briefcase,
  Zap,
  Settings,
  Lightbulb,
  PenTool,
  Recycle,
  Activity,
  HardHat,
  Clock,
  Calendar,
  MessageSquare,
  UserCheck,
  Droplet,
  Quote,
  MapPin,
  Users,
  Camera,
  Factory,
  Clock3
} from "lucide-react";

export default function PabitraElectricalWorkshop() {
  const [activeTab, setActiveTab] = useState("ABOUT US");
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroImages = [
    "/images/hero/home-1.png",
    "/images/hero/home-2.png",
    "/images/hero/home-3.png",
    "/images/hero/home-4.png"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  const sidebarLinks = [
    { title: "ABOUT US", icon: Building2, active: true },
    { title: "OUR ACTIVITIES", icon: ClipboardList, active: false },
    { title: "OUR SERVICES", icon: Wrench, active: false },
    { title: "OTHER SERVICES INCLUDE", icon: Layers, active: false },
    { title: "TYPE OF PROJECTS", icon: Map, active: false },
    { title: "OUR CORPORATE QUALITY PHILOSOPHY", icon: ShieldCheck, active: false },
    { title: "QUALITY", icon: Award, active: false },
    { title: "QUALITY POLICY", icon: FileText, active: false },
    { title: "QUALITY CONTROL", icon: ClipboardCheck, active: false },
    { title: "QUALITY ASSURANCE", icon: Search, active: false },
    { title: "PARTIAL LIST OF ONGOING PROJECTS", icon: ListOrdered, active: false },
    { title: "PARTIAL LIST OF COMPLETED PROJECTS", icon: CheckCircle, active: false },
    { title: "CLIENTS", icon: Users, active: false },
    { title: "GALLERY", icon: Camera, active: false },
    { title: "OUR WORK", icon: HardHat, active: false },
    { title: "CONTACT US", icon: MessageSquare, active: false },
  ];

  const cards = [
    {
      icon: ShieldCheck,
      title: "Reliable Solutions",
      desc: "Engineered for safety, quality and performance across every project.",
    },
    {
      icon: Briefcase,
      title: "Experienced Team",
      desc: "Skilled professionals bringing expertise and innovation to deliver excellence.",
    },
    {
      icon: CheckCircle,
      title: "Customer Focused",
      desc: "Committed to delivering value and building long-term relationships.",
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfbf9] overflow-x-hidden">
      <Navbar />

      {/* Small Hero Section (kept per request) */}
      <div className="bg-gradient-to-r from-[#1a0a00] via-[#2d1810] to-[#0a1121] pt-[130px] pb-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img src="/images/hero/home-1.png" alt="Hero background" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a0a00]/95 via-[#f97316]/20 to-[#0a1121]/90"></div>
        <div className="container mx-auto relative z-10 flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3">Pabitra Electrical Workshop</h1>
            <div className="flex items-center text-sm font-medium text-gray-300">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span className="mx-3 text-gray-700 font-medium">/</span>
              <span className="text-[#f97316]">Pabitra Electrical Workshop</span>
            </div>
          </div>
          <img src="/images/brand/pewpl-logo.png" alt="Pabitra Logo" className="hidden md:block h-16 lg:h-20 object-contain opacity-90 self-end" />
        </div>
      </div>
      
      {/* Main Layout Area */}
      <div className="flex-grow container mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col xl:flex-row gap-8">
          
          {/* Left Sidebar Menu */}
          <aside className="w-full xl:w-[320px] flex-shrink-0">
            <div className="bg-[#0a1121] rounded-2xl overflow-hidden relative xl:pb-20 shadow-lg">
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
                          <Icon size={18} className={isActive ? "text-white" : "text-[#d95d18]"} />
                          <span className={`text-[13px] font-bold tracking-wide ${isActive ? "text-white" : "text-gray-300 group-hover:text-white transition-colors"}`}>{link.title}</span>
                        </div>
                        <ChevronRight size={16} className={isActive ? "text-white" : "text-gray-700 font-medium group-hover:text-white transition-colors"} />
                      </button>
                      {/* Divider for inactive items */}
                      {!isActive && idx !== sidebarLinks.length - 1 && activeTab !== sidebarLinks[idx + 1]?.title && (
                        <div className="hidden xl:block h-[1px] w-full bg-gradient-to-r from-transparent via-gray-800 to-transparent my-1 opacity-50"></div>
                      )}
                    </li>
                  );
                })}
              </ul>
              
              {/* Subtle Tower Graphic at Bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-32 opacity-10 pointer-events-none hidden xl:block">
                <svg viewBox="0 0 100 100" className="w-full h-full preserve-3d" preserveAspectRatio="none">
                  <path d="M50 10 L40 100 M50 10 L60 100 M35 40 L65 40 M30 70 L70 70 M50 10 L35 40 M50 10 L65 40" stroke="white" strokeWidth="1.5" fill="none" />
                </svg>
              </div>
            </div>
          </aside>

          {/* Right Content Area */}
          <main className="flex-grow min-w-0">
            <GlobalReveal dependencies={[activeTab]}>
            {activeTab === "ABOUT US" && (
              <>
                {/* Massive Hero Carousel */}
                <div className="relative w-full h-[450px] lg:h-[500px] rounded-2xl overflow-hidden shadow-xl mb-12 group">
                  {heroImages.map((img, idx) => (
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
                      <span className="text-white block">ENERGIZING</span>
                      <span className="text-[#f97316] block">TOMORROW</span>
                    </h2>
                    
                    <p className="text-gray-200 text-lg lg:text-xl max-w-md mb-8 leading-relaxed">
                      Delivering reliable electrical solutions for a stronger India.
                    </p>
                  </div>

                  {/* Carousel Navigation */}
                  <button 
                    onClick={() => setCurrentSlide((prev) => (prev === 0 ? heroImages.length - 1 : prev - 1))}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 border border-white/10 flex items-center justify-center text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80 z-10"
                  >
                     <ChevronRight className="rotate-180" size={20} />
                  </button>
                  <button 
                    onClick={() => setCurrentSlide((prev) => (prev + 1) % heroImages.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#d95d18] flex items-center justify-center text-white shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#c25113] z-10"
                  >
                     <ChevronRight size={20} />
                  </button>

                  {/* Pagination Dots */}
                  <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-10">
                    {heroImages.map((_, idx) => (
                      <button 
                        key={idx} 
                        onClick={() => setCurrentSlide(idx)}
                        className={`rounded-full transition-all ${idx === currentSlide ? 'w-6 h-2.5 bg-[#d95d18]' : 'w-2.5 h-2.5 bg-white/70 hover:bg-white'}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Content & Cards Grid */}
                <div className="flex flex-col gap-12">
                  
                  {/* Text Section */}
                  <div className="w-full">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-[2px] bg-[#f97316]"></div>
                      <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">WELCOME TO</span>
                    </div>
                    
                    <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                      Pabitra Electrical
                    </h3>
                    
                    <div className="w-12 h-1 bg-[#f97316] mb-6"></div>
                    
                    <div className="text-gray-800 font-medium text-[15px] leading-relaxed mb-8 space-y-4 max-w-4xl">
                      <p>
                        Pabitra Electrical Workshop has its own EPC Division providing complete solution on Turn Key Basis to Power Infrastructure Projects right from conceptualizing, planning, designing, engineering, procurement, erection finishing with a high level of satisfaction handing over.
                      </p>
                      <p>
                        At present we are actively engaged in Turnkey projects under CAPEX and massive rural electrification works under RGGVY, DPMU & BGJY schemes of the State Governments completing electrification of 1000 villages and targeting completion of another 2000 villages within this financial year.
                      </p>
                      <p>
                        We are now aggressively into OLIC Projects & EHV line construction as well as Sub-station projects for various power utilities which are now our area of focus. Our EPC Division is a huge success and gradually adding value & recognition to the company.
                      </p>
                      <p>
                        Pabita Electrical Workshop has extensive experience working within many different working environments from operations and maintenance to Site, installation of new Distribution Networks. PEW has secured and retained maintenance and operation contracts for many years, with a vast ranging number of organizations.
                      </p>
                      <p>
                        PEW also carry out all type of installation works from control cabling and relay works through the provision of high voltage ring-main systems and private networks, including the supply and installation of all switchgear, transformers, cabling and earthing.
                      </p>
                      <p>
                        Upon completion of all the installation works, we also undertake all necessary commissioning testing prior to energisation.
                      </p>
                      <p>
                        We also have experience providing these services all over in Odisha. PEW provides a full turnkey project management, installation and commissioning service including wiring, testing arrangements. It's experience and continued level of high standards within the industry has given us the ability to secure repeat business within our chosen industry.
                      </p>
                      <p>
                        We are engaged in the business of details engineering and installation, testing and commissioning of electrical projects. We as a professionally managed organization (PABITRA ELECTRICAL WORKSHOP) undertake the following activities:
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-8 border-t border-gray-200 pt-6">
                      <div className="flex items-center gap-2">
                        <Award className="text-[#f97316]" size={24} />
                        <span className="font-bold text-[#0a1121] text-lg">10+</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Building2 className="text-[#f97316]" size={24} />
                        <span className="font-bold text-[#0a1121] text-lg">500+</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle className="text-[#f97316]" size={24} />
                        <span className="font-bold text-[#0a1121] text-lg">100%</span>
                      </div>
                    </div>
                  </div>

                  {/* 3 Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {cards.map((card, idx) => {
                      const Icon = card.icon;
                      return (
                        <div key={idx} className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-8 flex flex-col items-center text-center transition-transform hover:-translate-y-1">
                          <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center mb-6">
                            <Icon size={28} className="text-[#d95d18]" strokeWidth={1.5} />
                          </div>
                          <h4 className="font-bold text-[#0a1121] text-[17px] mb-3">{card.title}</h4>
                          <div className="w-8 h-0.5 bg-[#f97316] mb-4 opacity-50"></div>
                          <p className="text-gray-700 font-medium text-[14px] leading-relaxed">
                            {card.desc}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {activeTab === "OUR ACTIVITIES" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">CORE EXPERTISE</span>
                </div>
                
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Our Activities
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-12"></div>
                
                {/* 3 Pillar Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                  {/* Card 1 */}
                  <div className="bg-[#fcfbf9] rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:border-orange-100 transition-all group">
                    <div className="w-14 h-14 rounded-full bg-orange-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Zap size={24} className="text-[#d95d18]" />
                    </div>
                    <h4 className="text-xl font-bold text-[#0a1121] mb-6">Power & Transmission</h4>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#f97316] flex-shrink-0"></div>
                        <span className="text-gray-800 font-medium text-sm leading-relaxed">GIS based Substation</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#f97316] flex-shrink-0"></div>
                        <span className="text-gray-800 font-medium text-sm leading-relaxed">Turnkey execution of the Switchyard/Substation for 33/11 KV</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#f97316] flex-shrink-0"></div>
                        <span className="text-gray-800 font-medium text-sm leading-relaxed">Overhead transmission lines up to 33KV</span>
                      </li>
                    </ul>
                  </div>
                  
                  {/* Card 2 */}
                  <div className="bg-[#fcfbf9] rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:border-orange-100 transition-all group">
                    <div className="w-14 h-14 rounded-full bg-orange-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Settings size={24} className="text-[#d95d18]" />
                    </div>
                    <h4 className="text-xl font-bold text-[#0a1121] mb-6">Equipment Installation</h4>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#f97316] flex-shrink-0"></div>
                        <span className="text-gray-800 font-medium text-sm leading-relaxed">Supply, Installation, Testing & Commissioning of Transformers, VCB, HT panels and D.G. Sets</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#f97316] flex-shrink-0"></div>
                        <span className="text-gray-800 font-medium text-sm leading-relaxed">Supply, Installation, Testing & Commissioning of LT panels, Bus ducts</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#f97316] flex-shrink-0"></div>
                        <span className="text-gray-800 font-medium text-sm leading-relaxed">Supply, Erection of Cable trays, Supports and Raceways Internal/External electrification</span>
                      </li>
                    </ul>
                  </div>

                  {/* Card 3 */}
                  <div className="bg-[#fcfbf9] rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:border-orange-100 transition-all group">
                    <div className="w-14 h-14 rounded-full bg-orange-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Lightbulb size={24} className="text-[#d95d18]" />
                    </div>
                    <h4 className="text-xl font-bold text-[#0a1121] mb-6">Systems & Automation</h4>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#f97316] flex-shrink-0"></div>
                        <span className="text-gray-800 font-medium text-sm leading-relaxed">Complete building automation system</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#f97316] flex-shrink-0"></div>
                        <span className="text-gray-800 font-medium text-sm leading-relaxed">Public Address System</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#f97316] flex-shrink-0"></div>
                        <span className="text-gray-800 font-medium text-sm leading-relaxed">Industrial / Street / Path way / Clean room Lighting & High mast</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Light Fixtures Block */}
                <div className="bg-[#0a1121] rounded-3xl p-10 lg:p-12 mb-16 text-white relative overflow-hidden flex flex-col lg:flex-row gap-12 items-center shadow-xl">
                  <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none translate-x-1/4 translate-y-1/4">
                    <Lightbulb size={400} />
                  </div>
                  
                  <div className="lg:w-1/3 relative z-10">
                    <div className="w-12 h-1 bg-[#f97316] mb-6"></div>
                    <h4 className="text-3xl font-black mb-4 leading-tight">
                      Light Fixtures <br/><span className="text-gray-400 font-light">& Deployments</span>
                    </h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      We specialize in the design, supply, and erection of high-quality light fixtures across a diverse range of critical facilities.
                    </p>
                  </div>
                  
                  <div className="lg:w-2/3 relative z-10 w-full">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {[
                        "Office Area", "Laboratories", "Malls", "Schools",
                        "Production Buildings", "Gram Panchayat", "R & D Centers",
                        "Colleges", "Hospitals"
                      ].map((place, i) => (
                        <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-center text-center hover:bg-white/10 hover:border-white/20 transition-all cursor-default group">
                          <span className="text-sm font-medium text-gray-200 group-hover:text-white transition-colors">{place}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Official ELBO Badge */}
                <div className="bg-orange-50 border border-orange-100 rounded-2xl p-8 flex flex-col md:flex-row gap-8 items-center hover:shadow-lg transition-shadow">
                  <div className="w-20 h-20 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                    <Award size={36} className="text-[#d95d18]" />
                  </div>
                  <div>
                    <h4 className="text-[#0a1121] font-extrabold text-xl mb-2">Govt. Approved (ELBO) Contractor</h4>
                    <p className="text-gray-800 font-medium text-sm leading-relaxed">
                      With <strong>17 years of experience</strong>, we execute activities across Village & Urban Electrification, river lifting & bore wells for Irrigation, Rice Mills, Multistory Complexes, Automobile & Chemical Industries, Petrol pumps, Educational Institutions, Hospitals, Hotels, Shopping Malls, Mining, Medical & Engineering colleges, and street lights.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "OUR SERVICES" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">WHAT WE DO</span>
                </div>
                
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Our Services
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-8"></div>
                <p className="text-gray-800 font-medium text-lg leading-relaxed max-w-3xl mb-12">
                  We offer a range of services through the complete electrical asset lifecycle including:
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Service 1 */}
                  <div className="bg-[#fcfbf9] rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:border-orange-100 transition-all group">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center mb-6 group-hover:-translate-y-1 transition-transform">
                      <PenTool size={22} className="text-[#d95d18]" />
                    </div>
                    <h4 className="text-lg font-bold text-[#0a1121] mb-3">Consulting & Design</h4>
                    <p className="text-gray-800 font-medium text-sm leading-relaxed">
                      Consultants for all electrical projects with an in-house solution for design, plan & estimate.
                    </p>
                  </div>

                  {/* Service 2 */}
                  <div className="bg-[#fcfbf9] rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:border-orange-100 transition-all group">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center mb-6 group-hover:-translate-y-1 transition-transform">
                      <Wrench size={22} className="text-[#d95d18]" />
                    </div>
                    <h4 className="text-lg font-bold text-[#0a1121] mb-3">Maintenance</h4>
                    <p className="text-gray-800 font-medium text-sm leading-relaxed">
                      Preventive Maintenance and Annual maintenance of Lines/Sub-stations to ensure continuous reliability.
                    </p>
                  </div>

                  {/* Service 3 */}
                  <div className="bg-[#fcfbf9] rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:border-orange-100 transition-all group">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center mb-6 group-hover:-translate-y-1 transition-transform">
                      <Recycle size={22} className="text-[#d95d18]" />
                    </div>
                    <h4 className="text-lg font-bold text-[#0a1121] mb-3">Asset Disposal</h4>
                    <p className="text-gray-800 font-medium text-sm leading-relaxed">
                      Replacement and responsible disposal of existing electrical assets. We hold a carriers license to dispose of waste in accordance with environmental legislation.
                    </p>
                  </div>

                  {/* Service 4 */}
                  <div className="bg-[#fcfbf9] rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:border-orange-100 transition-all group">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center mb-6 group-hover:-translate-y-1 transition-transform">
                      <Activity size={22} className="text-[#d95d18]" />
                    </div>
                    <h4 className="text-lg font-bold text-[#0a1121] mb-3">Operations & Commissioning</h4>
                    <p className="text-gray-800 font-medium text-sm leading-relaxed">
                      We install, test, commission, operate, and maintain substations, switchyards, associated switchgear, and auxiliary systems including all cabling and jointing.
                    </p>
                  </div>

                  {/* Service 5 */}
                  <div className="bg-[#fcfbf9] rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:border-orange-100 transition-all group">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center mb-6 group-hover:-translate-y-1 transition-transform">
                      <HardHat size={22} className="text-[#d95d18]" />
                    </div>
                    <h4 className="text-lg font-bold text-[#0a1121] mb-3">Construction Works</h4>
                    <ul className="text-gray-800 font-medium text-sm leading-relaxed space-y-2">
                      <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 bg-[#f97316] rounded-full mt-1.5 flex-shrink-0"></div>HT lines up to 33KV</li>
                      <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 bg-[#f97316] rounded-full mt-1.5 flex-shrink-0"></div>DTR S/S of all capacity</li>
                      <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 bg-[#f97316] rounded-full mt-1.5 flex-shrink-0"></div>33/11KV Primary S/S</li>
                      <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 bg-[#f97316] rounded-full mt-1.5 flex-shrink-0"></div>LT lines with PSC/Joist pole & AB cables</li>
                    </ul>
                  </div>

                  {/* Service 6 */}
                  <div className="bg-[#fcfbf9] rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:border-orange-100 transition-all group">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center mb-6 group-hover:-translate-y-1 transition-transform">
                      <Lightbulb size={22} className="text-[#d95d18]" />
                    </div>
                    <h4 className="text-lg font-bold text-[#0a1121] mb-3">Urban Infrastructure</h4>
                    <p className="text-gray-800 font-medium text-sm leading-relaxed">
                      Installation of High mast lights & street lights in Urban and local bodies.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "OTHER SERVICES INCLUDE" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">BEYOND THE BASICS</span>
                </div>
                
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Other Services Include
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-12"></div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                  {/* Item 1 */}
                  <div className="flex items-start gap-5 p-6 rounded-2xl bg-[#fcfbf9] border border-gray-100 hover:border-orange-100 transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Clock size={22} className="text-[#d95d18]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0a1121] text-lg mb-2">Rapid Response</h4>
                      <p className="text-gray-800 font-medium text-sm leading-relaxed">
                        24X7 – Energy Fault Rapid Response – Call Out Service.
                      </p>
                    </div>
                  </div>

                  {/* Item 2 */}
                  <div className="flex items-start gap-5 p-6 rounded-2xl bg-[#fcfbf9] border border-gray-100 hover:border-orange-100 transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Calendar size={22} className="text-[#d95d18]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0a1121] text-lg mb-2">Flexible Scheduling</h4>
                      <p className="text-gray-800 font-medium text-sm leading-relaxed">
                        Weekend working & unsocial hours (shift work to meet our clients' outage constraints).
                      </p>
                    </div>
                  </div>

                  {/* Item 3 */}
                  <div className="flex items-start gap-5 p-6 rounded-2xl bg-[#fcfbf9] border border-gray-100 hover:border-orange-100 transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <MessageSquare size={22} className="text-[#d95d18]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0a1121] text-lg mb-2">Free Consultancy</h4>
                      <p className="text-gray-800 font-medium text-sm leading-relaxed">
                        Free initial consultancy for your electrical projects and challenges.
                      </p>
                    </div>
                  </div>

                  {/* Item 4 */}
                  <div className="flex items-start gap-5 p-6 rounded-2xl bg-[#fcfbf9] border border-gray-100 hover:border-orange-100 transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Search size={22} className="text-[#d95d18]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0a1121] text-lg mb-2">Inspection & Repair</h4>
                      <p className="text-gray-800 font-medium text-sm leading-relaxed">
                        Fault finding inspection and testing + Defect repair.
                      </p>
                    </div>
                  </div>

                  {/* Item 5 */}
                  <div className="flex items-start gap-5 p-6 rounded-2xl bg-[#fcfbf9] border border-gray-100 hover:border-orange-100 transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <ShieldCheck size={22} className="text-[#d95d18]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0a1121] text-lg mb-2">Electrical Testing</h4>
                      <p className="text-gray-800 font-medium text-sm leading-relaxed">
                        Fixed electrical testing (17th Edition IEE Regulations).
                      </p>
                    </div>
                  </div>

                  {/* Item 6 */}
                  <div className="flex items-start gap-5 p-6 rounded-2xl bg-[#fcfbf9] border border-gray-100 hover:border-orange-100 transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <UserCheck size={22} className="text-[#d95d18]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#0a1121] text-lg mb-2">Authorizing Engineer Duties</h4>
                      <p className="text-gray-800 font-medium text-sm leading-relaxed">
                        Assessments and devising safety rules & systems.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "TYPE OF PROJECTS" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">OUR EXPERTISE</span>
                </div>
                
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Type of Projects
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-12"></div>
                
                <div className="space-y-12">
                  {/* Project Type 1 */}
                  <div className="flex flex-col md:flex-row gap-6 md:gap-10">
                    <div className="md:w-16 flex-shrink-0">
                      <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center text-[#d95d18] border border-orange-100 shadow-sm">
                        <Zap size={28} />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-[#0a1121] mb-4">Constructions of Lines and Sub Stations</h4>
                      <div className="text-gray-800 font-medium leading-relaxed space-y-4">
                        <p>
                          Whether new or upgraded, substations with Electrical HT and LT Lines are being designed to provide a greater level of communication and automation than ever before. Internally, devices communicate with one another and central devices for alarming, automatic troubleshooting and scheduled events. Externally, the substation communicates with a central headquarters or operations center, providing remote monitoring and control of all activity. With substation automation solutions from PEW, this information is reported back to corporate office with the regularity and reliability you demand.
                        </p>
                        <p>
                          Our Team of Experts assists from Planning /Design to Execution of Sub Stations as per Local Statutory requirements including Demand sanction and Securing of Safety certificate. We are fully capable to implement Substations from 10KVA to 5000 KVA. We have implemented successfully Various Substations of different Capacities for our Clients. We are one of the very few turnkey Contractors who have with us a separate facility only to manufacture and supply Sub-Station Structure for various projects undertaken by us.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="w-full h-px bg-gray-100"></div>

                  {/* Project Type 2 */}
                  <div className="flex flex-col md:flex-row gap-6 md:gap-10">
                    <div className="md:w-16 flex-shrink-0">
                      <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center text-[#d95d18] border border-orange-100 shadow-sm">
                        <Lightbulb size={28} />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-[#0a1121] mb-4">Installation of Street Light</h4>
                      <div className="text-gray-800 font-medium leading-relaxed space-y-4">
                        <p>
                          Industrial Lighting is a specialized job and requires a great degree of experience. We at PEW understand the requirements of today's modern industries and are fully equipped to fulfill their requirements. Lighting is very important at the work place and output of any industry depends on the correct lighting positioning of lamps etc. we have carried out all types of lighting jobs for premier institutions and clients. Internal electrification work comprises of the light fittings are fitted on the wall /truss depending on the application. The fittings are selected upon the lux levels. To have the good aesthetic looks the internal electrification work is carried out in conjunction with the race ways. Our main sources of work tend to be complete electrification of high rise buildings, industrial houses, hotels, multiplexes and commercial complexes. These have taken our qualified electricians all around the country. We undertake electrification works of all kinds, from complete installation to new additions to circuits, from mains distribution (33 KV) to lighting installations.
                        </p>
                        <p>
                          All works carried out by PEW will be provided with the necessary paperwork such as Risk Assessments and Method Statements which brings us in line with Health and Safety at work. All estimates carried out are completely free of charge; any costs involved are for the actual installations carried out.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="w-full h-px bg-gray-100"></div>

                  {/* Project Type 3 */}
                  <div className="flex flex-col md:flex-row gap-6 md:gap-10">
                    <div className="md:w-16 flex-shrink-0">
                      <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center text-[#d95d18] border border-orange-100 shadow-sm">
                        <Droplet size={28} />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-[#0a1121] mb-4">Installation and Energization of L.I, B.W & T.W Projects</h4>
                      <div className="text-gray-800 font-medium leading-relaxed space-y-4">
                        <p>
                          We also execute the work of Installation and Energization of Lift Irrigation, Tube well and Bore well Projects under OLIC. All the Electricals works carried out as per REC standard with High quality materials. PVC pipes required for the work are CIPET Tested with reference to the description as per Relevant BIS code and all other materials are ISI marked as per specification. We use more and more manpower and Instruments to complete the project.
                        </p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {activeTab === "OUR CORPORATE QUALITY PHILOSOPHY" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col justify-center items-center text-center min-h-[400px]">
                <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mb-8">
                  <Quote size={40} className="text-[#d95d18] opacity-80" />
                </div>
                
                <h3 className="text-3xl lg:text-4xl leading-tight font-extrabold text-[#0a1121] mb-6">
                  Our Corporate Quality Philosophy
                </h3>
                
                <div className="w-16 h-1 bg-[#f97316] mb-10 mx-auto"></div>
                
                <blockquote className="text-xl lg:text-2xl text-gray-800 font-medium leading-relaxed max-w-4xl italic">
                  "Our aim is to continuously endeavor to understand Customer's Requirements clearly & to produce and supply products and services as per customer's specification and satisfy them by timely delivery. To improve upon our own workmanship standard and qualitative performance to provide effective after sales service."
                </blockquote>
              </div>
            )}

            {activeTab === "QUALITY" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">OUR COMMITMENT</span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Quality
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-8"></div>
                <div className="text-gray-800 font-medium text-lg leading-relaxed max-w-4xl space-y-4">
                  <p>It's the defining characteristic of a product or a service that bears on its capability to satisfy the stated and implied needs.</p>
                  <p>At PEW, quality is not just a metric to be achieved, but a continuous journey of excellence. We ensure that every project we undertake is executed with precision, durability, and strict adherence to the highest industry standards, guaranteeing that our solutions stand the test of time.</p>
                </div>
              </div>
            )}

            {activeTab === "QUALITY POLICY" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">OUR GUIDELINES</span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Quality Policy
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-8"></div>
                <div className="text-gray-800 font-medium text-lg leading-relaxed max-w-4xl space-y-4">
                  <p>PEW strongly believes in Quality and the concepts of Quality Assurance & Quality Control are well documented. The importance of Quality is a paramount factor in our service.</p>
                  <p>Our policy mandates continuous improvement, ongoing training for our personnel, and the adoption of modern technologies and methodologies. We are committed to exceeding statutory and regulatory requirements, fostering a culture where every team member takes personal responsibility for the quality of their work.</p>
                </div>
              </div>
            )}

            {activeTab === "QUALITY CONTROL" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">DAILY OPERATIONS</span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Quality Control
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-8"></div>
                <div className="text-gray-800 font-medium text-lg leading-relaxed max-w-4xl space-y-6">
                  <p>The Day to Day activity and operational procedures that are used to achieve the desired quality each and every time and at all times.</p>
                  <p>As a matter of Pride our Quality assurance starts from pre-ordering stage including preparation of Drawing with govt. approved by Customer by ensuring that only Quality materials are included in the same. As a matter of practice all our suppliers are evaluated prior for long term relationship for ensuring that only Quality materials are procured. We have a well developed Vendor evaluation team with all necessary infrastructures to identify and list good suppliers of Materials like Cables, Switch Gear, Light fittings etc…. All received materials are accepted only with relevant Test certificates and which strictly complies with relevant International/National standard. No part of the Fabrication shall be acceptable unless they are as per our controlled copies with Stage wise inspection clearances by Our Internal QA team.</p>
                  <p>Any Inward material to site is registered, Inspected for Physical worthiness and Quantity as per the order/ invoice raised and any discrepancy is immediately brought to the notice of the supplier and QA team ensures that the same is documented to prevent recurrence again. All Material Test Certificates and Manuals received are kept separately for verification by Customer/ Third Party Inspection agencies and are finally submitted to customer Maintenance team along with necessary and relevant Drawings and Site marking Plans for future reference.</p>
                </div>
              </div>
            )}

            {activeTab === "QUALITY ASSURANCE" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">SYSTEMATIC APPROACH</span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Quality Assurance
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-8"></div>
                <div className="text-gray-800 font-medium text-lg leading-relaxed max-w-4xl space-y-4">
                  <p>It is systematic Documentation with necessary planning that ensures that the product or service will satisfy the given Quality requirement.</p>
                  <p>Our quality assurance framework guarantees that every operational step is thoroughly reviewed and verified against stringent international benchmarks. By adopting a proactive stance, we prevent defects before they happen, continuously updating our procedures to stay ahead of the curve and consistently deliver unparalleled value to our clients.</p>
                </div>
              </div>
            )}

            {activeTab === "PARTIAL LIST OF ONGOING PROJECTS" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">CURRENT WORK</span>
                </div>
                
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Partial List of Ongoing Projects
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-12"></div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                  {/* Project 1 */}
                  <div className="flex items-center gap-5 p-6 rounded-2xl bg-[#fcfbf9] border border-gray-100 hover:border-orange-100 transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <MapPin size={22} className="text-[#d95d18]" />
                    </div>
                    <p className="font-bold text-[#0a1121] text-lg leading-snug">
                      DESI Projects at Puri, Odisha
                    </p>
                  </div>

                  {/* Project 2 */}
                  <div className="flex items-center gap-5 p-6 rounded-2xl bg-[#fcfbf9] border border-gray-100 hover:border-orange-100 transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <MapPin size={22} className="text-[#d95d18]" />
                    </div>
                    <p className="font-bold text-[#0a1121] text-lg leading-snug">
                      OLIC Project at Different districts of Odisha
                    </p>
                  </div>

                  {/* Project 3 */}
                  <div className="flex items-center gap-5 p-6 rounded-2xl bg-[#fcfbf9] border border-gray-100 hover:border-orange-100 transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <MapPin size={22} className="text-[#d95d18]" />
                    </div>
                    <p className="font-bold text-[#0a1121] text-lg leading-snug">
                      BGJY Projects at several districts of Odisha
                    </p>
                  </div>

                  {/* Project 4 */}
                  <div className="flex items-center gap-5 p-6 rounded-2xl bg-[#fcfbf9] border border-gray-100 hover:border-orange-100 transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <MapPin size={22} className="text-[#d95d18]" />
                    </div>
                    <p className="font-bold text-[#0a1121] text-lg leading-snug">
                      Installation of High mast Street Light at Various areas
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "PARTIAL LIST OF COMPLETED PROJECTS" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">COMPLETED WORK</span>
                </div>
                
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Partial List of Implemented Projects
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-12"></div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                  {/* Project 1 */}
                  <div className="flex items-center gap-5 p-6 rounded-2xl bg-[#fcfbf9] border border-gray-100 hover:border-orange-100 transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <CheckCircle size={22} className="text-[#d95d18]" />
                    </div>
                    <p className="font-bold text-[#0a1121] text-lg leading-snug">
                      CAPEX Project under CESU at Nimapada, Puri, Nayagarh and Angul District
                    </p>
                  </div>

                  {/* Project 2 */}
                  <div className="flex items-center gap-5 p-6 rounded-2xl bg-[#fcfbf9] border border-gray-100 hover:border-orange-100 transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <CheckCircle size={22} className="text-[#d95d18]" />
                    </div>
                    <p className="font-bold text-[#0a1121] text-lg leading-snug">
                      BGJY Project at Puri, Kalahandi
                    </p>
                  </div>

                  {/* Project 3 */}
                  <div className="flex items-center gap-5 p-6 rounded-2xl bg-[#fcfbf9] border border-gray-100 hover:border-orange-100 transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <CheckCircle size={22} className="text-[#d95d18]" />
                    </div>
                    <p className="font-bold text-[#0a1121] text-lg leading-snug">
                      OLIC Project at Puri, Baripada, Angul, Rourkela, Nayagarh, Kalahandi & more.
                    </p>
                  </div>

                  {/* Project 4 */}
                  <div className="flex items-center gap-5 p-6 rounded-2xl bg-[#fcfbf9] border border-gray-100 hover:border-orange-100 transition-colors group">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <CheckCircle size={22} className="text-[#d95d18]" />
                    </div>
                    <p className="font-bold text-[#0a1121] text-lg leading-snug">
                      Installation of High mast light at Kalahandi, Sambalpur, etc.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "CLIENTS" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">OUR NETWORK</span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">Clients</h3>
                <div className="w-12 h-1 bg-[#f97316] mb-12"></div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Central Electricity Supply utility (CESU)",
                    "WESCO UTILITY",
                    "NESCO UTILITY",
                    "SOUTHCO UTILITY",
                    "DRDA",
                    "DPMU",
                    "Odisha Lift Irrigation Corporation (OLIC)",
                    "Odisha Agro Industries Ltd. (OAIL)",
                    "Odisha State Ware House Corporation (OSWHC)",
                    "OSIC Ltd / NSIC Ltd",
                    "NGSL",
                  ].map((name, idx) => (
                    <div key={idx} className="flex items-center justify-center p-4 bg-[#fcfbf9] border border-gray-100 rounded-xl text-center">
                      <span className="font-bold text-[#0a1121] text-sm">{name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "GALLERY" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">PROJECT GALLERY</span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">Gallery</h3>
                <div className="w-12 h-1 bg-[#f97316] mb-12"></div>
                <div className="columns-1 md:columns-2 gap-4 space-y-4">
                  {[
                    "/images/gallery/pabitra/thumbs_IMAG0435.jpg",
                    "/images/gallery/pabitra/thumbs_IMAG0437.jpg",
                    "/images/gallery/pabitra/thumbs_IMAG0702.jpg",
                    "/images/gallery/pabitra/thumbs_IMAG0705.jpg",
                    "/images/gallery/pabitra/thumbs_IMAG0706-2.jpg",
                    "/images/gallery/pabitra/thumbs_IMAG0706.jpg",
                    "/images/gallery/pabitra/thumbs_IMG-20180109-WA0000.jpg",
                    "/images/gallery/pabitra/thumbs_Picture-365.jpg",
                    "/images/gallery/pabitra/thumbs_WhatsApp-Image-2019-11-11-at-1.07.57-PM.jpg",
                    "/images/gallery/pabitra/thumbs_WhatsApp-Image-2019-11-11-at-1.08.31-PM-1.jpg",
                    "/images/gallery/pabitra/thumbs_gallery1.jpg",
                    "/images/gallery/pabitra/thumbs_gallery2.jpg",
                    "/images/gallery/pabitra/thumbs_gallery3.jpg",
                    "/images/gallery/pabitra/thumbs_gallery4.jpg",
                    "/images/gallery/pabitra/thumbs_gallery5.jpg",
                    "/images/gallery/pabitra/thumbs_gallery6.jpg",
                    "/images/gallery/pabitra/thumbs_work-pabitra7.jpg",
                    "/images/gallery/pabitra/thumbs_work-pabitra9.jpg",
                  ].map((src, idx) => (
                    <div key={idx} className="break-inside-avoid relative rounded-xl overflow-hidden bg-gray-100 border border-gray-100">
                      <img src={src} alt={`Project Gallery ${idx + 1}`} className="w-full h-auto object-cover" loading="lazy" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "OUR WORK" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">EVERYTHING BEHIND THE SWITCH</span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">Our Work</h3>
                <div className="w-12 h-1 bg-[#f97316] mb-12"></div>
                
                <div className="grid grid-cols-1 gap-10">
                    <div className="bg-[#fcfbf9] rounded-2xl p-8 border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                                <Factory className="text-[#d95d18]" size={24} />
                            </div>
                            <h4 className="text-xl font-bold text-[#0a1121]">Lifecycle Services</h4>
                        </div>
                        <ul className="space-y-4 mb-8">
                            {[
                              "Build and Install",
                              "Test & Commission",
                              "Maintain (including remedial repairs)",
                              "Replace and responsibly dispose of existing electrical asset"
                            ].map((service, idx) => (
                                <li key={idx} className="flex gap-3 items-start">
                                    <CheckCircle className="text-[#f97316] mt-0.5 shrink-0" size={18} />
                                    <span className="text-gray-800 font-medium">{service}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="pt-6 border-t border-gray-200">
                            <h5 className="font-bold text-[#0a1121] mb-4 flex items-center gap-2">
                               <Zap size={18} className="text-[#f97316]" /> Voltage Capabilities
                            </h5>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-3 py-1.5 bg-white rounded-lg text-xs font-bold text-gray-700 border border-gray-200">Low Voltage 11kV</span>
                                <span className="px-3 py-1.5 bg-white rounded-lg text-xs font-bold text-gray-700 border border-gray-200">High Voltage 33kV</span>
                                <span className="px-3 py-1.5 bg-white rounded-lg text-xs font-bold text-gray-700 border border-gray-200">Extra High Voltage up to 400kV</span>
                                <span className="px-3 py-1.5 bg-white rounded-lg text-xs font-bold text-gray-700 border border-gray-200">Protection Testing</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-[#0a1121] rounded-2xl p-8 border border-gray-800 shadow-sm">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center">
                                <Clock3 className="text-[#f97316]" size={24} />
                            </div>
                            <h4 className="text-xl font-bold text-white">Other Services & Rapid Response</h4>
                        </div>
                        <ul className="space-y-4">
                            {[
                              "24-7 / 365 – Energy Fault Rapid Response – Call Out Service",
                              "Weekend working & unsocial hours",
                              "Free initial consultancy",
                              "Fault finding inspection and testing + Defect repair",
                              "Operational Switching Duties (SAP)",
                              "Fixed electrical testing (17th Edition IEE Regulations)",
                              "Authorising Engineer Duties"
                            ].map((service, idx) => (
                                <li key={idx} className="flex gap-3 items-start">
                                    <ShieldCheck className="text-gray-400 mt-0.5 shrink-0" size={18} />
                                    <span className="text-gray-300 font-medium">{service}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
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
                        <p className="text-gray-700 text-sm"><span className="font-bold text-[#0a1121]">Phone:</span> 06670-233716</p>
                        <p className="text-gray-700 text-sm"><span className="font-bold text-[#0a1121]">Mobile:</span> +91 7894423471, +91 9078072700</p>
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
                      <p className="text-[#f97316] font-bold text-base">Pabitra Electrical Works Pvt Ltd</p>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        Plot No: 3971/9464, Pandra,<br />
                        Rasulgarh, Bhubaneswar, Orissa
                      </p>
                      <div className="pt-3 border-t border-white/10 space-y-2">
                        <p className="text-gray-300 text-sm"><span className="font-bold text-white">Mobile:</span> 9078072700, 7894423488</p>
                        <p className="text-gray-300 text-sm">
                          <span className="font-bold text-white">Email:</span>{" "}
                          <a href="mailto:marketing@pabitragroups.com" className="text-[#f97316] hover:underline">marketing@pabitragroups.com</a>
                        </p>
                      </div>
                      <div className="pt-3 border-t border-white/10 space-y-1">
                        <p className="text-gray-400 text-xs font-medium">Other Emails:</p>
                        <p className="text-gray-300 text-sm">
                          <a href="mailto:hr.sheikh@pabitragroups.com" className="text-[#f97316] hover:underline">hr.sheikh@pabitragroups.com</a>
                        </p>
                        <p className="text-gray-300 text-sm">
                          <a href="mailto:pewpl@pabitragroups.com" className="text-[#f97316] hover:underline">pewpl@pabitragroups.com</a>
                        </p>
                        <p className="text-gray-300 text-sm">
                          <a href="mailto:mtspl@pabitragroups.com" className="text-[#f97316] hover:underline">mtspl@pabitragroups.com</a>
                        </p>
                        <p className="text-gray-300 text-sm">
                          <a href="mailto:si@pabitragroups.com" className="text-[#f97316] hover:underline">si@pabitragroups.com</a>
                        </p>
                      </div>
                    </div>
                  </div>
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
