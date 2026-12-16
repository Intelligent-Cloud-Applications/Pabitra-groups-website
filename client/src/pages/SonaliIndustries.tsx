import { Link } from "wouter";
import { Navbar } from "../components/sections/Navbar";
import { Footer } from "../components/sections/Footer";
import { useState, useEffect, FormEvent } from "react";
import { GlobalReveal } from "../components/ui/GlobalReveal";
import {
  Building2,
  ChevronRight,
  ArrowRight,
  CheckCircle,
  ShieldCheck,
  Award,
  Factory,
  Zap,
  Target,
  Eye,
  Heart,
  FileCheck,
  Users,
  Camera,
  MessageSquare,
  Package,
  Layers,
  Settings,
  Hammer,
  Gem,
  Ruler,
  FlaskConical,
  Truck,
  X,
  Check,
  Phone,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  Star,
  BadgeCheck,
  Gauge,
  CircleDot,
} from "lucide-react";

export default function SonaliIndustries() {
  const [activeTab, setActiveTab] = useState("ABOUT US");
  const [sent, setSent] = useState(false);

  const sidebarLinks = [
    { title: "ABOUT US", icon: Building2 },
    { title: "OUR PRODUCTS", icon: Package },
    { title: "KEY RAW MATERIALS", icon: Layers },
    { title: "MANUFACTURING PROCESS", icon: Settings },
    { title: "MISSION AND VISION", icon: Target },
    { title: "OUR VALUES", icon: Heart },
    { title: "REGISTRATIONS & CERTIFICATES", icon: FileCheck },
    { title: "LIST OF CUSTOMERS", icon: Users },
    { title: "CONTACT US", icon: MessageSquare },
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
            src="/images/hero/sonali-1.png"
            alt="Sonali Industries"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a0a00]/95 via-[#f97316]/20 to-[#0a1121]/90"></div>
        <div className="container mx-auto relative z-10 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-[2px] bg-[#f97316]"></div>
              <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                PSC POLE MANUFACTURERS
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3">
              Sonali Industries
            </h1>
            <div className="flex items-center text-sm font-medium text-gray-300">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span className="mx-3 text-gray-700 font-medium">/</span>
              <span className="text-[#f97316]">Sonali Industries</span>
            </div>
          </div>
          <img src="/images/brand/sonali-logo.png" alt="Sonali Industries" className="hidden md:block h-16 lg:h-20 object-contain opacity-90 self-end" />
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
                            className={
                              isActive ? "text-white" : "text-[#d95d18]"
                            }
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
                  <rect
                    x="20"
                    y="5"
                    width="6"
                    height="55"
                    fill="white"
                    opacity="0.5"
                  />
                  <rect
                    x="30"
                    y="15"
                    width="6"
                    height="45"
                    fill="white"
                    opacity="0.3"
                  />
                  <rect
                    x="65"
                    y="10"
                    width="6"
                    height="50"
                    fill="white"
                    opacity="0.4"
                  />
                  <rect
                    x="75"
                    y="20"
                    width="6"
                    height="40"
                    fill="white"
                    opacity="0.3"
                  />
                  <line
                    x1="15"
                    y1="30"
                    x2="85"
                    y2="30"
                    stroke="white"
                    strokeWidth="1"
                    opacity="0.2"
                  />
                </svg>
              </div>
            </div>
          </aside>

          {/* Right Content Area */}
          <main className="flex-grow min-w-0">
            <GlobalReveal dependencies={[activeTab]}>
            {/* ==================== ABOUT US ==================== */}
            {activeTab === "ABOUT US" && (
              <>
                {/* Hero Image */}
                <div className="relative w-full h-[450px] lg:h-[500px] rounded-2xl overflow-hidden shadow-xl mb-12">
                  <img
                    src="/images/hero/sonali-1.png"
                    alt="Sonali Industries"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0a1121]/90 via-[#0a1121]/60 to-transparent"></div>

                  <div className="absolute inset-0 flex flex-col justify-center px-10 lg:px-16 pointer-events-none">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-[2px] bg-[#f97316]"></div>
                      <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                        ISO 9001:2015 CERTIFIED
                      </span>
                    </div>
                    <h2 className="text-5xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6">
                      <span className="text-white block">BUILDING</span>
                      <span className="text-[#f97316] block">STRONGER</span>
                      <span className="text-white block text-4xl lg:text-5xl font-bold mt-1">
                        INFRASTRUCTURE
                      </span>
                    </h2>
                    <p className="text-gray-200 text-lg lg:text-xl max-w-md mb-8 leading-relaxed">
                      Manufacturing premium PSC Poles for India's power
                      infrastructure.
                    </p>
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
                      Sonali Industries
                    </h3>
                    <div className="w-12 h-1 bg-[#f97316] mb-6"></div>

                    <div className="text-gray-800 font-medium text-[15px] leading-relaxed mb-8 space-y-4 max-w-4xl">
                      <p>
                        Sonali Industries, is an{" "}
                        <strong>ISO 9001:2015 Certified company</strong>,
                        manufacturing PSC Poles. We have employed skilled and
                        genius technical personnel to design customized Products
                        as per the client's requirements. All our products are
                        passed through various stages of quality tests using the
                        state-of-the-art technology. Our equipments are designed
                        to work at higher efficiency at lower costs and lesser
                        payback period.
                      </p>
                      <p>
                        We believe in giving our customer the trust on us for our
                        product &amp; life time support.
                      </p>
                    </div>

                    {/* PSC Poles Section */}
                    <div className="bg-[#0a1121] rounded-2xl p-8 lg:p-10 text-white mb-8 relative overflow-hidden">
                      <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none translate-x-1/4 translate-y-1/4">
                        <Factory size={250} />
                      </div>
                      <div className="relative z-10">
                        <div className="w-12 h-1 bg-[#f97316] mb-6"></div>
                        <h4 className="text-2xl font-black mb-4">
                          Pre-Stressed Cement Concrete{" "}
                          <span className="text-[#f97316]">Poles</span>
                        </h4>
                        <p className="text-gray-300 font-medium text-[15px] leading-relaxed mb-6">
                          PSC poles are cement concrete poles which are
                          pre-stressed using steel wires to provide more
                          structural strength. They are usually manufactured as
                          per standard specifications of various customer
                          organizations implementing Rural Electrification
                          programs launched by various state government
                          controlled electricity boards.
                        </p>

                        <div className="pt-6 border-t border-white/10">
                          <h5 className="font-bold text-white mb-4 flex items-center gap-2">
                            <Settings size={18} className="text-[#f97316]" />
                            Manufacturing Process
                          </h5>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {[
                              "Check Casting Moulds for Dimensions, soundness, supports, alignment and Cleanliness",
                              "Pre-stressing of HT wires",
                              "Concrete Mix as per approved drawing",
                              "Casting",
                              "Position, Nos. and Dimensions of Lifting Hooks",
                              "De-Moulding and De-tensioning",
                              "Curing",
                              "Stacking and Testing",
                            ].map((step, idx) => (
                              <div
                                key={idx}
                                className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-xl p-3"
                              >
                                <span className="text-[#f97316] font-black text-xs mt-0.5 flex-shrink-0">
                                  {String.fromCharCode(97 + idx)})
                                </span>
                                <span className="text-gray-300 font-medium text-sm">
                                  {step}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="flex flex-wrap gap-8 border-t border-gray-200 pt-6">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center">
                          <Award className="text-[#f97316]" size={22} />
                        </div>
                        <div>
                          <span className="font-extrabold text-[#0a1121] text-xl block leading-tight">
                            ISO 9001
                          </span>
                          <span className="text-gray-500 text-xs font-medium">
                            Certified
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center">
                          <Factory className="text-[#f97316]" size={22} />
                        </div>
                        <div>
                          <span className="font-extrabold text-[#0a1121] text-xl block leading-tight">
                            1000+
                          </span>
                          <span className="text-gray-500 text-xs font-medium">
                            Poles/Month
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center">
                          <CheckCircle className="text-[#f97316]" size={22} />
                        </div>
                        <div>
                          <span className="font-extrabold text-[#0a1121] text-xl block leading-tight">
                            100%
                          </span>
                          <span className="text-gray-500 text-xs font-medium">
                            Quality Tested
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Feature Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      {
                        icon: ShieldCheck,
                        title: "Quality Assured",
                        desc: "Every pole undergoes rigorous quality tests using state-of-the-art technology before dispatch.",
                      },
                      {
                        icon: Gem,
                        title: "Custom Solutions",
                        desc: "Skilled technical personnel design customized products as per client specifications.",
                      },
                      {
                        icon: Gauge,
                        title: "High Efficiency",
                        desc: "Designed to work at higher efficiency with lower costs and lesser payback period.",
                      },
                    ].map((card, idx) => {
                      const Icon = card.icon;
                      return (
                        <div
                          key={idx}
                          className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-8 flex flex-col items-center text-center transition-transform hover:-translate-y-1"
                        >
                          <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center mb-6">
                            <Icon
                              size={28}
                              className="text-[#d95d18]"
                              strokeWidth={1.5}
                            />
                          </div>
                          <h4 className="font-bold text-[#0a1121] text-[17px] mb-3">
                            {card.title}
                          </h4>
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

            {/* ==================== OUR PRODUCTS ==================== */}
            {activeTab === "OUR PRODUCTS" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                    WHAT WE MANUFACTURE
                  </span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Our Products
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-8"></div>

                {/* PSC Poles Intro */}
                <div className="bg-[#0a1121] rounded-2xl p-8 lg:p-10 text-white mb-10 relative overflow-hidden">
                  <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none translate-x-1/4 translate-y-1/4">
                    <CircleDot size={300} />
                  </div>
                  <div className="relative z-10">
                    <div className="w-12 h-1 bg-[#f97316] mb-6"></div>
                    <h4 className="text-2xl font-black mb-4">
                      Pre-Stressed Cement Concrete{" "}
                      <span className="text-[#f97316]">Poles</span>
                    </h4>
                    <p className="text-gray-300 font-medium text-[15px] leading-relaxed">
                      PSC poles are cement concrete poles which are pre-stressed
                      using steel wires to provide more structural strength.
                      They are usually manufactured as per standard
                      specifications of various customer organizations
                      implementing Rural Electrification programs launched by
                      various state government controlled electricity boards.
                    </p>
                  </div>
                </div>

                {/* Product Cards */}
                <h4 className="text-xl font-bold text-[#0a1121] mb-6">
                  We manufacture following types of Poles
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {[
                    {
                      name: "8M – 200KG PSC Pole",
                      length: "8 Metre",
                      load: "200 KG Working Load",
                    },
                    {
                      name: "9M – 300KG PSC Pole",
                      length: "9 Metre",
                      load: "300 KG Working Load",
                    },
                  ].map((product, idx) => (
                    <div
                      key={idx}
                      className="bg-[#fcfbf9] rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:border-orange-100 transition-all group relative overflow-hidden"
                    >
                      <div className="absolute top-4 right-4 w-12 h-12 rounded-xl bg-[#0a1121] flex items-center justify-center">
                        <span className="text-[#f97316] font-black text-sm">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                        <CircleDot size={26} className="text-[#d95d18]" />
                      </div>
                      <h4 className="text-2xl font-extrabold text-[#0a1121] mb-2">
                        {product.name}
                      </h4>
                      <div className="flex flex-wrap gap-3 mt-4">
                        <span className="px-4 py-2 bg-white rounded-xl text-sm font-bold text-[#0a1121] border border-gray-200">
                          {product.length}
                        </span>
                        <span className="px-4 py-2 bg-[#f97316] rounded-xl text-sm font-bold text-white">
                          {product.load}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Custom Manufacturing Note */}
                <div className="bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-100 rounded-2xl p-7 mb-10 flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Settings size={22} className="text-[#d95d18]" />
                  </div>
                  <div>
                    <h4 className="text-[#0a1121] font-bold text-lg mb-1">
                      Custom Manufacturing
                    </h4>
                    <p className="text-gray-800 font-medium text-sm leading-relaxed">
                      In addition to the above, we can manufacture poles as per
                      customer requirements.
                    </p>
                  </div>
                </div>

                {/* Key Features */}
                <h4 className="text-xl font-bold text-[#0a1121] mb-6">
                  Main Features of Our Products
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {[
                    {
                      icon: Gauge,
                      title: "Optimum Performance",
                      desc: "Engineered for maximum load-bearing capacity and structural integrity.",
                    },
                    {
                      icon: ShieldCheck,
                      title: "Durability",
                      desc: "Built to withstand extreme weather conditions and last for decades.",
                    },
                    {
                      icon: Zap,
                      title: "Excellent Mechanical Properties",
                      desc: "Superior tensile and compressive strength through pre-stressing technology.",
                    },
                    {
                      icon: Target,
                      title: "Purpose Specific Design",
                      desc: "Each pole is designed to meet the specific requirements of the application.",
                    },
                  ].map((feature, idx) => {
                    const Icon = feature.icon;
                    return (
                      <div
                        key={idx}
                        className="flex gap-4 items-start bg-[#fcfbf9] rounded-2xl p-6 border border-gray-100 hover:shadow-md hover:border-orange-100 transition-all group"
                      >
                        <div className="w-11 h-11 rounded-xl bg-orange-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                          <Icon size={20} className="text-[#d95d18]" />
                        </div>
                        <div>
                          <h5 className="font-bold text-[#0a1121] mb-1">
                            {feature.title}
                          </h5>
                          <p className="text-gray-700 font-medium text-sm leading-relaxed">
                            {feature.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Key Raw Materials Quick List */}
                <div className="bg-[#0a1121] rounded-2xl p-8 lg:p-10 text-white">
                  <div className="w-12 h-1 bg-[#f97316] mb-6"></div>
                  <h4 className="text-xl font-black mb-6">Key Raw Materials</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      "Cement",
                      "High Tensile Wire",
                      "Galvanised Iron Wire",
                      "Stone Aggregate",
                    ].map((mat, idx) => (
                      <div
                        key={idx}
                        className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-center text-center hover:bg-white/10 transition-colors"
                      >
                        <span className="text-sm font-bold text-gray-200">
                          {mat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ==================== KEY RAW MATERIALS ==================== */}
            {activeTab === "KEY RAW MATERIALS" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                    SOURCED FOR STRENGTH
                  </span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Key Raw Materials
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-8"></div>

                <p className="text-gray-800 font-medium text-lg leading-relaxed max-w-3xl mb-12">
                  We source only the highest quality raw materials to ensure our
                  PSC Poles deliver exceptional strength, durability, and
                  longevity.
                </p>

                {/* Primary Raw Materials */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {[
                    {
                      icon: FlaskConical,
                      name: "Cement",
                      grade: "OPC 53 Grade",
                      detail:
                        "High-strength Ordinary Portland Cement conforming to IS:12269, providing superior compressive strength and binding properties for durable concrete.",
                    },
                    {
                      icon: Ruler,
                      name: "High Tensile Wire",
                      grade: "4mm / 5mm Dia HTS",
                      detail:
                        "High Tensile Steel wire conforming to IS:1785, used for pre-stressing to provide the pole with exceptional structural strength and load-bearing capacity.",
                    },
                    {
                      icon: Hammer,
                      name: "Galvanised Iron Wire",
                      grade: "GI Binding Wire",
                      detail:
                        "Galvanised iron wire used for spiral reinforcement and binding, providing corrosion resistance and added structural integrity to the concrete poles.",
                    },
                    {
                      icon: Gem,
                      name: "Stone Aggregate",
                      grade: "12mm Down Crushed",
                      detail:
                        "Crushed stone aggregates conforming to IS:383, carefully graded and washed to ensure optimal concrete mix strength and workability.",
                    },
                  ].map((material, idx) => {
                    const Icon = material.icon;
                    return (
                      <div
                        key={idx}
                        className="bg-[#fcfbf9] rounded-2xl p-7 border border-gray-100 hover:shadow-xl hover:border-orange-100 transition-all group"
                      >
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                            <Icon size={24} className="text-[#d95d18]" />
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-[#0a1121]">
                              {material.name}
                            </h4>
                            <p className="text-[#f97316] font-bold text-xs tracking-wide">
                              {material.grade}
                            </p>
                          </div>
                        </div>
                        <p className="text-gray-700 font-medium text-sm leading-relaxed">
                          {material.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Additional Materials */}
                <h4 className="text-lg font-bold text-[#0a1121] mb-4">
                  Additional Materials
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                  {[
                    {
                      icon: Layers,
                      name: "Fine Sand",
                      detail: "River sand conforming to IS:383 for workability.",
                    },
                    {
                      icon: Truck,
                      name: "Admixtures",
                      detail: "Water-reducing plasticizers for enhanced strength.",
                    },
                    {
                      icon: FlaskConical,
                      name: "Curing Compounds",
                      detail: "Ensures proper hydration during curing process.",
                    },
                  ].map((mat, idx) => {
                    const Icon = mat.icon;
                    return (
                      <div
                        key={idx}
                        className="bg-[#fcfbf9] rounded-xl p-5 border border-gray-100 hover:border-orange-100 transition-all text-center group"
                      >
                        <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                          <Icon size={18} className="text-[#d95d18]" />
                        </div>
                        <h5 className="font-bold text-[#0a1121] text-sm mb-1">
                          {mat.name}
                        </h5>
                        <p className="text-gray-600 font-medium text-xs leading-relaxed">
                          {mat.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Quality Note */}
                <div className="bg-orange-50 border border-orange-100 rounded-2xl p-8 flex gap-4 items-start">
                  <ShieldCheck
                    size={28}
                    className="text-[#d95d18] mt-1 flex-shrink-0"
                  />
                  <div>
                    <h4 className="text-[#0a1121] font-bold text-lg mb-2">
                      Material Testing & Quality Control
                    </h4>
                    <p className="text-gray-800 font-medium text-sm leading-relaxed">
                      Every batch of raw material undergoes rigorous testing at
                      our in-house laboratory before being used in production.
                      We maintain detailed test records and ensure full
                      traceability of all materials.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== MANUFACTURING PROCESS ==================== */}
            {activeTab === "MANUFACTURING PROCESS" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                    PRECISION ENGINEERING
                  </span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Manufacturing Process
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-8"></div>

                <p className="text-gray-800 font-medium text-lg leading-relaxed max-w-3xl mb-12">
                  Our manufacturing process follows a systematic approach to
                  ensure every PSC Pole meets the highest standards of quality
                  and structural integrity.
                </p>

                {/* Process Steps */}
                <div className="space-y-6 mb-12">
                  {[
                    {
                      step: "a",
                      title: "Check Casting Moulds",
                      desc: "Thorough inspection of casting moulds for dimensions, soundness, supports, alignment and cleanliness. Each mould is verified against approved drawings to ensure dimensional accuracy before casting begins.",
                    },
                    {
                      step: "b",
                      title: "Pre-stressing of HT Wires",
                      desc: "High Tensile Steel wires are carefully positioned and tensioned to the specified pre-stress level using calibrated hydraulic jacks. Wire alignment and tension values are recorded for quality traceability.",
                    },
                    {
                      step: "c",
                      title: "Concrete Mix as per Approved Drawing",
                      desc: "Cement, stone aggregates, sand and water are precisely batched and mixed as per the approved design mix. Admixtures are added for workability. Slump tests are conducted to verify consistency.",
                    },
                    {
                      step: "d",
                      title: "Casting",
                      desc: "The prepared concrete mix is poured into the pre-stressed moulds in layers and compacted using high-frequency vibrators to eliminate air voids, ensuring dense and homogeneous concrete throughout the pole.",
                    },
                    {
                      step: "e",
                      title: "Lifting Hooks – Position, Nos. & Dimensions",
                      desc: "Lifting hooks are accurately positioned as per approved drawings during casting. The number, position, and dimensions of hooks are verified to ensure safe handling and transportation of finished poles.",
                    },
                    {
                      step: "f",
                      title: "De-Moulding and De-tensioning",
                      desc: "After the concrete achieves the required initial strength, the pre-stress is transferred to the concrete by gradually releasing the tensioned wires. The poles are then carefully de-moulded without damage.",
                    },
                    {
                      step: "g",
                      title: "Curing",
                      desc: "De-moulded poles are subjected to water curing for 14–28 days in curing tanks or through continuous water spraying. This ensures proper hydration of cement and development of full design strength.",
                    },
                    {
                      step: "h",
                      title: "Stacking and Testing",
                      desc: "Cured poles are stacked in the yard for final inspection. Each pole undergoes dimensional checks, visual inspection, and load testing as per IS:1678 standards before being cleared for dispatch.",
                    },
                  ].map((process, idx) => (
                    <div key={idx} className="flex gap-6 items-start group">
                      <div className="flex flex-col items-center flex-shrink-0">
                        <div
                          className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-lg transition-all ${
                            idx % 2 === 0
                              ? "bg-[#0a1121] text-white"
                              : "bg-orange-100 text-[#d95d18]"
                          }`}
                        >
                          {process.step}
                        </div>
                        {idx < 7 && (
                          <div className="w-[2px] h-6 bg-gray-200 mt-2"></div>
                        )}
                      </div>
                      <div className="bg-[#fcfbf9] rounded-2xl p-6 border border-gray-100 flex-grow group-hover:shadow-md group-hover:border-orange-100 transition-all">
                        <h4 className="text-lg font-bold text-[#0a1121] mb-2">
                          {process.title}
                        </h4>
                        <p className="text-gray-700 font-medium text-sm leading-relaxed">
                          {process.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quality Checks Banner */}
                <div className="bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-100 rounded-2xl p-8 mb-10">
                  <h4 className="text-[#0a1121] font-bold text-lg mb-4 flex items-center gap-2">
                    <CheckCircle size={20} className="text-[#d95d18]" />
                    Quality Checks at Every Stage
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      "Raw material testing before production",
                      "Mould dimension verification",
                      "Wire tension calibration & recording",
                      "Concrete slump & cube tests",
                      "Visual inspection after de-moulding",
                      "Load testing as per IS:1678",
                    ].map((check, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <CheckCircle size={16} className="text-[#d95d18] flex-shrink-0" />
                        <span className="text-gray-800 font-medium text-sm">{check}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Capacity Banner */}
                <div className="bg-[#0a1121] rounded-2xl p-8 lg:p-10 text-white relative overflow-hidden">
                  <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none translate-x-1/4 translate-y-1/4">
                    <Factory size={300} />
                  </div>
                  <div className="relative z-10">
                    <div className="w-12 h-1 bg-[#f97316] mb-6"></div>
                    <h4 className="text-2xl font-black mb-4">
                      Production Capacity
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { value: "1000+", label: "Poles/Month" },
                        { value: "8", label: "Process Steps" },
                        { value: "28", label: "Days Curing" },
                        { value: "100%", label: "Load Tested" },
                      ].map((stat, idx) => (
                        <div
                          key={idx}
                          className="bg-white/5 border border-white/10 rounded-xl p-4 text-center"
                        >
                          <div className="text-[#f97316] font-black text-2xl mb-1">
                            {stat.value}
                          </div>
                          <div className="text-gray-400 font-medium text-xs">
                            {stat.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== MISSION AND VISION ==================== */}
            {activeTab === "MISSION AND VISION" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                    OUR PURPOSE
                  </span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Mission & Vision
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-8"></div>

                {/* Intro */}
                <p className="text-gray-800 font-medium text-lg leading-relaxed max-w-3xl mb-12">
                  Our mission & vision statements are testimonial to our pursuit
                  of delivering the best ensuring quality.
                </p>

                {/* Mission */}
                <div className="bg-[#0a1121] rounded-3xl p-10 lg:p-12 mb-8 text-white relative overflow-hidden">
                  <div className="absolute right-8 top-8 opacity-10 pointer-events-none">
                    <Target size={200} />
                  </div>
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mb-6">
                      <Target size={28} className="text-[#f97316]" />
                    </div>
                    <h4 className="text-3xl font-black mb-4">
                      Our{" "}
                      <span className="text-[#f97316]">Mission</span>
                    </h4>
                    <p className="text-gray-300 font-medium text-base leading-relaxed max-w-2xl">
                      We are dedicated to creating an enduring global leading
                      enterprise built on a unique business culture that achieves
                      success for our customers. This involves doing all things
                      with integrity, respect, and candor, along with a deep
                      commitment to excellence.
                    </p>
                  </div>
                </div>

                {/* Vision */}
                <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl p-10 lg:p-12 mb-8 relative overflow-hidden border border-orange-100">
                  <div className="absolute right-8 top-8 opacity-10 pointer-events-none">
                    <Eye size={200} />
                  </div>
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center mb-6 shadow-sm">
                      <Eye size={28} className="text-[#d95d18]" />
                    </div>
                    <h4 className="text-3xl font-black text-[#0a1121] mb-4">
                      Our{" "}
                      <span className="text-[#f97316]">Vision</span>
                    </h4>
                    <p className="text-gray-800 font-medium text-base leading-relaxed max-w-2xl">
                      To our customers as our foundation and to provide
                      consistent delivery of quality products. We envision
                      becoming a nationally recognized leader in PSC Pole
                      manufacturing, contributing to India's power infrastructure
                      through sustainable practices and advanced technology.
                    </p>
                  </div>
                </div>

                {/* Core Pillars */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    {
                      icon: ShieldCheck,
                      title: "Integrity",
                      text: "Doing all things with honesty, ethical conduct, and transparent business practices.",
                    },
                    {
                      icon: Heart,
                      title: "Respect & Candor",
                      text: "Open and honest communication with all stakeholders while valuing every relationship.",
                    },
                    {
                      icon: Star,
                      title: "Excellence",
                      text: "Deep commitment to excellence in every product we manufacture and deliver.",
                    },
                  ].map((goal, idx) => {
                    const Icon = goal.icon;
                    return (
                      <div
                        key={idx}
                        className="bg-[#fcfbf9] rounded-2xl p-7 border border-gray-100 text-center hover:shadow-md transition-shadow"
                      >
                        <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center mx-auto mb-4">
                          <Icon size={22} className="text-[#d95d18]" />
                        </div>
                        <h4 className="font-bold text-[#0a1121] mb-2">
                          {goal.title}
                        </h4>
                        <p className="text-gray-700 font-medium text-sm leading-relaxed">
                          {goal.text}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ==================== OUR VALUES ==================== */}
            {activeTab === "OUR VALUES" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                    WHAT WE STAND FOR
                  </span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Our Values
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-8"></div>

                {/* Hero Value */}
                <div className="bg-[#0a1121] rounded-2xl p-8 lg:p-10 text-white mb-10 relative overflow-hidden">
                  <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none translate-x-1/4 translate-y-1/4">
                    <Users size={300} />
                  </div>
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mb-6">
                      <Users size={28} className="text-[#f97316]" />
                    </div>
                    <h4 className="text-2xl font-black mb-4">
                      Customers Talk,{" "}
                      <span className="text-[#f97316]">We Listen</span>
                    </h4>
                    <p className="text-gray-300 font-medium text-[15px] leading-relaxed max-w-2xl">
                      The voice of the customer will always drive the development
                      of our strategic plans and actions. Living this Value is
                      done by getting customer input and expectations at every
                      opportunity and by differentiating ourselves in how we
                      deliver to our customer.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      icon: ShieldCheck,
                      title: "Quality Without Compromise",
                      desc: "Every product meets or exceeds BIS standards. We never cut corners on materials, processes, or testing. Quality is the foundation of everything we do.",
                    },
                    {
                      icon: Heart,
                      title: "Customer Satisfaction",
                      desc: "We listen to our customers, understand their needs, and deliver solutions that build long-term trust and lasting partnerships.",
                    },
                    {
                      icon: Award,
                      title: "Integrity & Transparency",
                      desc: "Honest business practices, clear communication, and ethical conduct in every interaction. We do all things with integrity, respect, and candor.",
                    },
                    {
                      icon: Zap,
                      title: "Innovation & Improvement",
                      desc: "We continuously invest in new technology, training, and process improvements to stay ahead and deliver better products.",
                    },
                    {
                      icon: Users,
                      title: "Teamwork & Respect",
                      desc: "We value every team member's contribution and foster a collaborative, respectful work environment that drives excellence.",
                    },
                    {
                      icon: Target,
                      title: "Safety & Responsibility",
                      desc: "Workplace safety and environmental responsibility are embedded in every aspect of our operations and manufacturing process.",
                    },
                    {
                      icon: Sparkles,
                      title: "Commitment to Excellence",
                      desc: "A deep commitment to excellence drives us to achieve success for our customers through consistent delivery of quality products.",
                    },
                    {
                      icon: BadgeCheck,
                      title: "Reliability & Trust",
                      desc: "We believe in giving our customer the trust on us for our product and life time support. Reliability is our promise.",
                    },
                  ].map((value, idx) => {
                    const Icon = value.icon;
                    return (
                      <div
                        key={idx}
                        className="flex gap-5 items-start bg-[#fcfbf9] rounded-2xl p-7 border border-gray-100 hover:shadow-md hover:border-orange-100 transition-all group"
                      >
                        <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                          <Icon size={24} className="text-[#d95d18]" />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-[#0a1121] mb-2">
                            {value.title}
                          </h4>
                          <p className="text-gray-700 font-medium text-sm leading-relaxed">
                            {value.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ==================== REGISTRATIONS & CERTIFICATES ==================== */}
            {activeTab === "REGISTRATIONS & CERTIFICATES" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                    COMPLIANCE & CREDENTIALS
                  </span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Registrations & Certificates
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-12"></div>

                {/* Primary Certifications */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                  {[
                    {
                      title: "DIC",
                      full: "District Industries Centre",
                      body: "Registered with the District Industries Centre for recognition as an established industrial unit. DIC registration enables access to government incentives, subsidies, and support schemes for manufacturing enterprises.",
                      badge: "DIC",
                    },
                    {
                      title: "NSIC",
                      full: "National Small Industries Corporation",
                      body: "Registered with NSIC under the Government of India's Ministry of MSME. NSIC registration provides access to government tenders, raw material assistance, and marketing support for small-scale industries.",
                      badge: "NSIC",
                    },
                    {
                      title: "ISO 9001:2015",
                      full: "Quality Management System",
                      body: "Certified under the International Organization for Standardization's Quality Management System standard. This ensures consistent quality processes, customer satisfaction, and continuous improvement across all operations.",
                      badge: "ISO",
                    },
                  ].map((cert, idx) => (
                    <div
                      key={idx}
                      className="bg-[#0a1121] rounded-2xl p-8 text-white relative overflow-hidden group hover:shadow-xl transition-all"
                    >
                      <div className="absolute top-4 right-4">
                        <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center">
                          <span className="text-[#f97316] font-black text-sm">
                            {cert.badge}
                          </span>
                        </div>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-5">
                        <Award size={24} className="text-[#f97316]" />
                      </div>
                      <h4 className="text-2xl font-extrabold text-white mb-1 pr-16">
                        {cert.title}
                      </h4>
                      <p className="text-[#f97316] font-bold text-xs tracking-wide mb-4">
                        {cert.full}
                      </p>
                      <p className="text-gray-400 font-medium text-sm leading-relaxed">
                        {cert.body}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Additional Registrations */}
                <h4 className="text-xl font-bold text-[#0a1121] mb-6">
                  Additional Registrations
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                  {[
                    {
                      title: "BIS License (IS:1678)",
                      body: "Bureau of Indian Standards license for manufacturing PSC Poles as per Indian Standard specifications, ensuring product quality and safety compliance.",
                      badge: "BIS",
                    },
                    {
                      title: "GST Registration",
                      body: "Registered under Goods and Services Tax for seamless and transparent business transactions across all states.",
                      badge: "GST",
                    },
                    {
                      title: "MSME Registration",
                      body: "Registered under Micro, Small and Medium Enterprises Development Act for government recognition, benefits, and priority sector lending.",
                      badge: "MSME",
                    },
                    {
                      title: "Factory License",
                      body: "Valid factory license issued under the Factories Act, ensuring compliance with all labor laws, safety regulations, and worker welfare provisions.",
                      badge: "FAC",
                    },
                    {
                      title: "Pollution Control Board",
                      body: "Consent to Operate from State Pollution Control Board, ensuring environmental compliance and responsible manufacturing practices.",
                      badge: "PCB",
                    },
                    {
                      title: "Trade License",
                      body: "Valid trade license from local municipal authority permitting commercial manufacturing operations at the registered factory premises.",
                      badge: "TL",
                    },
                  ].map((cert, idx) => (
                    <div
                      key={idx}
                      className="bg-[#fcfbf9] rounded-2xl p-7 border border-gray-100 hover:shadow-xl hover:border-orange-100 transition-all group relative"
                    >
                      <div className="absolute top-6 right-6">
                        <div className="w-12 h-12 rounded-xl bg-[#0a1121] flex items-center justify-center">
                          <span className="text-[#f97316] font-black text-xs">
                            {cert.badge}
                          </span>
                        </div>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center mb-4">
                        <FileCheck size={20} className="text-[#d95d18]" />
                      </div>
                      <h4 className="text-lg font-bold text-[#0a1121] mb-2 pr-16">
                        {cert.title}
                      </h4>
                      <p className="text-gray-700 font-medium text-sm leading-relaxed">
                        {cert.body}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Approved By Banner */}
                <div className="bg-[#0a1121] rounded-2xl p-8 lg:p-10 text-white">
                  <div className="w-12 h-1 bg-[#f97316] mb-6"></div>
                  <h4 className="text-xl font-black mb-6">
                    Approved & Registered With
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      "CESU",
                      "WESCO",
                      "NESCO",
                      "SOUTHCO",
                      "OPTCL",
                      "TPCODL",
                      "TPNODL",
                      "TPSODL",
                    ].map((org, idx) => (
                      <div
                        key={idx}
                        className="bg-white/5 border border-white/10 rounded-xl p-3 flex items-center justify-center hover:bg-white/10 transition-colors"
                      >
                        <span className="text-sm font-bold text-gray-200">
                          {org}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ==================== LIST OF CUSTOMERS ==================== */}
            {activeTab === "LIST OF CUSTOMERS" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-[2px] bg-[#f97316]"></div>
                  <span className="text-[#f97316] font-bold tracking-widest text-xs uppercase">
                    OUR NETWORK
                  </span>
                </div>
                <h3 className="text-[2.5rem] leading-tight font-extrabold text-[#0a1121] mb-4">
                  Our Customers
                </h3>
                <div className="w-12 h-1 bg-[#f97316] mb-8"></div>

                <p className="text-gray-800 font-medium text-lg leading-relaxed max-w-3xl mb-12">
                  We are proud to serve major power utilities and infrastructure
                  organizations across India.
                </p>

                {/* Major Clients */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {[
                    "Central Electricity Supply Utility (CESU)",
                    "WESCO Utility",
                    "NESCO Utility",
                    "SOUTHCO Utility",
                    "OPTCL (Odisha Power Transmission Corporation Ltd.)",
                    "TPCODL (TP Central Odisha Distribution Ltd.)",
                    "TPNODL (TP Northern Odisha Distribution Ltd.)",
                    "TPSODL (TP Southern Odisha Distribution Ltd.)",
                    "TPWODL (TP Western Odisha Distribution Ltd.)",
                    "Various EPC Contractors",
                  ].map((name, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-4 p-5 bg-[#fcfbf9] border border-gray-100 rounded-xl hover:border-orange-100 hover:shadow-sm transition-all"
                    >
                      <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                        <Building2
                          size={18}
                          className="text-[#d95d18]"
                        />
                      </div>
                      <span className="font-bold text-[#0a1121] text-sm">
                        {name}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Trust Banner */}
                <div className="bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-100 rounded-2xl p-8 flex flex-col md:flex-row gap-6 items-center">
                  <div className="w-20 h-20 rounded-full bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                    <Users size={36} className="text-[#d95d18]" />
                  </div>
                  <div>
                    <h4 className="text-[#0a1121] font-extrabold text-xl mb-2">
                      Trusted by Leading Utilities
                    </h4>
                    <p className="text-gray-800 font-medium text-sm leading-relaxed">
                      Our consistent quality, timely delivery, and competitive
                      pricing have earned us the trust of major power
                      distribution companies and EPC contractors across Odisha
                      and beyond.
                    </p>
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
                <div className="w-12 h-1 bg-[#f97316] mb-12"></div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Head Office */}
                    <div className="bg-[#fcfbf9] rounded-2xl p-7 border border-gray-100">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center flex-shrink-0">
                          <Building2 size={22} className="text-[#d95d18]" />
                        </div>
                        <div>
                          <h4 className="font-bold text-[#0a1121] mb-2">
                            Head Office
                          </h4>
                          <p className="text-[#0a1121] font-bold text-sm mb-1">PABITRA GROUPS</p>
                          <p className="text-gray-700 font-medium text-sm leading-relaxed">
                            Chudiharipada, Tarini Mandir Road
                            <br />
                            Bhawanipatna, Kalahandi,
                            <br />
                            Odisha - 766001
                          </p>
                          <div className="mt-3 pt-3 border-t border-gray-200 space-y-1">
                            <p className="text-gray-700 text-sm"><span className="font-bold text-[#0a1121]">Phone:</span> 06670-233716</p>
                            <p className="text-gray-700 text-sm"><span className="font-bold text-[#0a1121]">Mobile:</span> +91 7894423471, +91 9078072700</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Corporate Office */}
                    <div className="bg-gradient-to-br from-[#0a1121] to-[#162033] rounded-2xl p-7 relative overflow-hidden">
                      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#f97316] via-[#ea580c] to-transparent"></div>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-[#f97316]/20 flex items-center justify-center flex-shrink-0">
                          <Building2 size={22} className="text-[#f97316]" />
                        </div>
                        <div>
                          <h4 className="font-bold text-white mb-2">
                            Corporate Office
                          </h4>
                          <p className="text-[#f97316] font-bold text-sm mb-1">Sonali Industries</p>
                          <p className="text-gray-300 font-medium text-sm leading-relaxed">
                            Plot No: 3971/9464, Pandra,
                            <br />
                            Rasulgarh, Bhubaneswar, Orissa
                          </p>
                          <div className="mt-3 pt-3 border-t border-white/10 space-y-1">
                            <p className="text-gray-300 text-sm"><span className="font-bold text-white">Mobile:</span> 9078072700, 7894423488</p>
                            <p className="text-gray-300 text-sm">
                              <span className="font-bold text-white">Email:</span>{" "}
                              <a href="mailto:si@pabitragroups.com" className="text-[#f97316] hover:underline">si@pabitragroups.com</a>
                            </p>
                          </div>
                        </div>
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
                <div className="w-12 h-1 bg-[#f97316] mb-12"></div>

                <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                  {[
                    "/images/gallery/sonali/sonali-prdct1.jpg",
                    "/images/gallery/sonali/sonali-prdct2.jpg",
                    "/images/gallery/sonali/sonali-prdct5.jpg",
                    "/images/gallery/sonali/sonali-prdct6.jpg",
                    "/images/gallery/sonali/sonali-prdct9.jpg",
                    "/images/gallery/sonali/thumbs_IMAG0701.jpg",
                    "/images/gallery/sonali/thumbs_IMAG0705.jpg",
                    "/images/gallery/sonali/thumbs_IMAG0706-1.jpg",
                    "/images/gallery/sonali/thumbs_IMAG0706.jpg",
                    "/images/gallery/sonali/thumbs_gallery1.jpg",
                    "/images/gallery/sonali/thumbs_gallery2.jpg",
                    "/images/gallery/sonali/thumbs_gallery3.jpg",
                    "/images/gallery/sonali/thumbs_gallery4.jpg",
                    "/images/gallery/sonali/thumbs_gallery5.jpg",
                    "/images/gallery/sonali/thumbs_work-pabitra7.jpg",
                    "/images/gallery/sonali/thumbs_work-pabitra9.jpg",
                  ].map((src, idx) => (
                    <div
                      key={idx}
                      className="break-inside-avoid relative rounded-2xl overflow-hidden bg-gray-100 border border-gray-100 group shadow-sm hover:shadow-xl transition-all duration-500"
                    >
                      <img
                        src={src}
                        alt={`Sonali Industries Gallery ${idx + 1}`}
                        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a1121]/90 via-[#0a1121]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                          <div className="w-10 h-10 rounded-full bg-[#f97316] text-white flex items-center justify-center mb-3">
                            <Eye size={20} />
                          </div>
                          <h4 className="text-white font-bold text-lg mb-1">
                            Gallery View
                          </h4>
                          <p className="text-gray-300 font-medium text-xs">
                            Sonali Industries Facility & Products
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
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
