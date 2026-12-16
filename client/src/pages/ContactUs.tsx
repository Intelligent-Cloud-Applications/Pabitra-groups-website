import { Navbar } from "../components/sections/Navbar";
import { Footer } from "../components/sections/Footer";
import { ContactSection } from "../components/sections/ContactSection";
import { ChevronRight, MessageSquare, Send, MapPin, Mail, Phone, Building2 } from "lucide-react";
import { useState } from "react";
import { GlobalReveal } from "../components/ui/GlobalReveal";

export default function ContactUs() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000); // Reset after 5 seconds
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfbf9]">
      <Navbar />
      <GlobalReveal>

      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-[#0a1121] via-[#0f1d36] to-[#162033] pt-[120px] sm:pt-[130px] pb-12 sm:pb-20 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-[#f97316] rounded-full blur-[120px]"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500 rounded-full blur-[150px]"></div>
        </div>
        <div className="relative z-10 flex flex-col items-center justify-center text-center w-full max-w-5xl mx-auto">
          <MessageSquare size={40} className="text-[#f97316] mb-6" />
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            Let's Start a <br />
            <span className="text-[#f97316]">Conversation</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            Whether you have a question about our services, need a consultation for your next project, or just want to say hello, our team is ready to answer all your questions.
          </p>
        </div>
      </div>

      {/* Contact Section from components */}
      <div className="-mt-10">
        <ContactSection />
      </div>

      {/* Contact Form & Office Locations */}
      <section className="py-20 px-6 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Form Column */}
            <div className="flex-1">
              <div className="mb-6">
                <span className="text-xs font-bold tracking-widest uppercase text-[#f97316] mb-2 block">Find Us</span>
                <h2 className="text-3xl font-extrabold text-[#0a1121] mb-4">Our Location</h2>
                <p className="text-gray-600 font-medium">Navigate to our main office easily.</p>
              </div>

              <div className="w-full h-[300px] sm:h-[400px] lg:h-[450px] rounded-2xl overflow-hidden border border-gray-100 shadow-sm relative">
                <iframe
                  src="https://maps.google.com/maps?q=Bhawanipatna,+Odisha&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                ></iframe>
              </div>
            </div>

            {/* Offices Column */}
            <div className="flex-1 lg:max-w-md space-y-8">
              <div className="mb-10">
                <span className="text-xs font-bold tracking-widest uppercase text-[#f97316] mb-2 block">Our Locations</span>
                <h2 className="text-3xl font-extrabold text-[#0a1121]">Visit Our Offices</h2>
              </div>

              {/* Head Office */}
              <div className="bg-[#fcfbf9] rounded-2xl p-8 border border-gray-100 hover:border-[#f97316]/30 hover:shadow-lg transition-all duration-300 group">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center text-[#f97316] group-hover:bg-[#f97316] group-hover:text-white transition-colors duration-300">
                    <Building2 size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0a1121] text-lg">Head Office</h3>
                    <p className="text-sm font-medium text-gray-500">Bhawanipatna</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="text-gray-400 mt-1 shrink-0" />
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Near Govt. Women's College, Po- Bhawanipatna,<br/>
                      Dist- Kalahandi, Odisha - 766001
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone size={18} className="text-gray-400 shrink-0" />
                    <a href="tel:+917894423488" className="text-gray-600 text-sm hover:text-[#f97316] font-medium">+91 78944 23488</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail size={18} className="text-gray-400 shrink-0" />
                    <a href="mailto:hello@pabitraworkshop.com" className="text-gray-600 text-sm hover:text-[#f97316] font-medium">hello@pabitraworkshop.com</a>
                  </div>
                </div>
              </div>

              {/* Corporate Office */}
              <div className="bg-[#fcfbf9] rounded-2xl p-8 border border-gray-100 hover:border-[#f97316]/30 hover:shadow-lg transition-all duration-300 group">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center text-[#f97316] group-hover:bg-[#f97316] group-hover:text-white transition-colors duration-300">
                    <Building2 size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0a1121] text-lg">Corporate Office</h3>
                    <p className="text-sm font-medium text-gray-500">Bhubaneswar</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="text-gray-400 mt-1 shrink-0" />
                    <p className="text-gray-600 text-sm leading-relaxed">
                      N-5/534, IRC Village, Nayapalli,<br/>
                      Bhubaneswar, Odisha - 751015
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone size={18} className="text-gray-400 shrink-0" />
                    <a href="tel:+919078072700" className="text-gray-600 text-sm hover:text-[#f97316] font-medium">+91 90780 72700</a>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
      </GlobalReveal>
      <Footer />
    </div>
  );
}
