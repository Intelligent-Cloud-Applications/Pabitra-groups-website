import { Navbar } from "../components/sections/Navbar";
import { Footer } from "../components/sections/Footer";
import {
  ChevronRight,
  MapPin,
  Clock,
  Briefcase,
  Users,
  Zap,
  Shield,
  Heart,
  GraduationCap,
  ArrowRight,
  Building2,
  Star,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";
import { GlobalReveal } from "../components/ui/GlobalReveal";

const jobOpenings = [
  {
    id: 1,
    title: "Electrical Engineer",
    department: "Engineering",
    location: "Bhawanipatna, Odisha",
    type: "Full-time",
    experience: "2-5 years",
    description: "Design, develop, and maintain electrical systems for power infrastructure projects. Work on substation installations, transformer testing, and relay protection systems.",
    skills: ["AutoCAD", "Relay Protection", "Substation Design", "ETAP"],
  },
  {
    id: 2,
    title: "Project Manager",
    department: "Operations",
    location: "Bhubaneswar, Odisha",
    type: "Full-time",
    experience: "5-10 years",
    description: "Lead and manage end-to-end project delivery for electrical infrastructure projects across Odisha. Coordinate with clients, vendors, and internal teams.",
    skills: ["Project Planning", "MS Project", "Client Management", "Budgeting"],
  },
  {
    id: 3,
    title: "Transformer Assembly Technician",
    department: "Manufacturing",
    location: "Bhawanipatna, Odisha",
    type: "Full-time",
    experience: "1-3 years",
    description: "Assemble, test, and quality-check transformers in our manufacturing facility. Ensure products meet ISO 9001:2008 standards.",
    skills: ["Transformer Assembly", "Quality Testing", "Winding", "Safety Standards"],
  },
  {
    id: 4,
    title: "Site Supervisor",
    department: "Field Operations",
    location: "Multiple Locations, Odisha",
    type: "Full-time",
    experience: "3-7 years",
    description: "Supervise on-site electrical installation works including 33KV/11KV line construction, distribution network, and substation commissioning.",
    skills: ["Site Management", "EHT/HT Lines", "Safety Compliance", "Team Leading"],
  },
  {
    id: 5,
    title: "Accounts & Finance Executive",
    department: "Finance",
    location: "Bhubaneswar, Odisha",
    type: "Full-time",
    experience: "2-4 years",
    description: "Handle accounting, financial reporting, GST filing, and statutory compliance. Manage vendor payments and project-wise cost tracking.",
    skills: ["Tally ERP", "GST Filing", "Financial Reporting", "Excel"],
  },
  {
    id: 6,
    title: "Junior Engineer (Trainee)",
    department: "Engineering",
    location: "Bhawanipatna, Odisha",
    type: "Full-time",
    experience: "Freshers",
    description: "Join our engineering team as a trainee. Work alongside experienced professionals on live projects and gain hands-on experience in power infrastructure.",
    skills: ["B.Tech Electrical", "AutoCAD", "Eagerness to Learn", "Fieldwork Ready"],
  },
];

const benefits = [
  { icon: Heart, title: "Health Insurance", description: "Comprehensive medical coverage for you and your family" },
  { icon: GraduationCap, title: "Learning & Growth", description: "On-the-job training and skill development programs" },
  { icon: TrendingUp, title: "Career Growth", description: "Clear promotion pathways and performance-based rewards" },
  { icon: Shield, title: "Job Security", description: "Stable employment with a trusted 15+ year old company" },
  { icon: Users, title: "Team Culture", description: "Collaborative work environment with experienced mentors" },
  { icon: Zap, title: "Exciting Projects", description: "Work on large-scale infrastructure projects across Odisha" },
];

const stats = [
  { number: "15+", label: "Years in Industry" },
  { number: "200+", label: "Team Members" },
  { number: "500+", label: "Projects Completed" },
  { number: "3", label: "Company Divisions" },
];

export default function Careers() {
  const [selectedJob, setSelectedJob] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfbf9] overflow-x-hidden">
      <Navbar />
      <GlobalReveal>

      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-[#0a1121] via-[#0f1d36] to-[#162033] py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-[#f97316] rounded-full blur-[120px]"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500 rounded-full blur-[150px]"></div>
        </div>
        <div className="relative z-10 flex flex-col items-center justify-center text-center w-full max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            Build the Future of<br />
            <span className="text-[#f97316]">Power Infrastructure</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl text-center mb-10 leading-relaxed">
            Join Pabitra Groups and be part of a team that powers Odisha's growth.
            We're looking for passionate individuals ready to make an impact.
          </p>
        </div>
      </div>

      {/* Stats Strip */}
      <div className="bg-white border-b border-gray-100">
        <div className="container mx-auto max-w-5xl px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl md:text-4xl font-extrabold text-[#0a1121]">{stat.number}</div>
                <div className="text-gray-500 text-sm font-medium mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why Join Us */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-14">
            <span className="text-xs font-bold tracking-widest uppercase text-[#f97316] mb-2 block">Why Join Us</span>
            <h2 className="text-3xl font-extrabold text-[#0a1121]">Benefits & Perks</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-7 border border-gray-100 hover:border-[#f97316]/30 hover:shadow-lg hover:shadow-orange-500/5 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#f97316] transition-colors duration-300">
                  <benefit.icon size={22} className="text-[#f97316] group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-bold text-[#0a1121] text-lg mb-2">{benefit.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section id="openings" className="py-20 px-6 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-14">
            <span className="text-xs font-bold tracking-widest uppercase text-[#f97316] mb-2 block">Open Positions</span>
            <h2 className="text-3xl font-extrabold text-[#0a1121] mb-3">Current Openings</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Explore our current job openings and find the role that matches your skills and aspirations.
            </p>
          </div>

          <div className="space-y-4">
            {jobOpenings.map((job) => (
              <div
                key={job.id}
                className={`bg-[#fcfbf9] border rounded-2xl overflow-hidden transition-all duration-300 ${
                  selectedJob === job.id
                    ? "border-[#f97316] shadow-lg shadow-orange-500/10"
                    : "border-gray-100 hover:border-gray-200"
                }`}
              >
                {/* Job Header */}
                <button
                  onClick={() => setSelectedJob(selectedJob === job.id ? null : job.id)}
                  className="w-full text-left p-6 flex flex-col md:flex-row md:items-center gap-4"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-[#0a1121] text-lg">{job.title}</h3>
                      <span className="bg-orange-50 text-[#f97316] text-xs font-bold px-3 py-1 rounded-full">{job.department}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-gray-500 text-sm">
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} /> {job.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={14} /> {job.type}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Briefcase size={14} /> {job.experience}
                      </span>
                    </div>
                  </div>
                  <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                    selectedJob === job.id
                      ? "border-[#f97316] bg-[#f97316] rotate-90"
                      : "border-gray-300"
                  }`}>
                    <ArrowRight size={14} className={selectedJob === job.id ? "text-white" : "text-gray-400"} />
                  </div>
                </button>

                {/* Expanded Details */}
                {selectedJob === job.id && (
                  <div className="px-6 pb-6 border-t border-gray-100 pt-5 animate-in fade-in slide-in-from-top-2 duration-300">
                    <p className="text-gray-600 text-sm leading-relaxed mb-5">{job.description}</p>
                    <div className="mb-6">
                      <span className="text-xs font-bold tracking-widest uppercase text-gray-400 mb-3 block">Required Skills</span>
                      <div className="flex flex-wrap gap-2">
                        {job.skills.map((skill, idx) => (
                          <span key={idx} className="bg-white border border-gray-200 text-[#0a1121] text-xs font-semibold px-3 py-1.5 rounded-full">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <a
                      href={`mailto:hr.sheikh@pabitragroups.com?subject=Application for ${job.title}`}
                      className="inline-flex items-center gap-2 bg-[#0a1121] hover:bg-[#f97316] text-white font-bold text-sm px-6 py-3 rounded-full transition-all duration-300"
                    >
                      Apply Now <ArrowRight size={15} />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      </GlobalReveal>
      <Footer />
    </div>
  );
}
