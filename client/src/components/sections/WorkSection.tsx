import { Reveal } from "../ui/Reveal";
import { CheckCircle, Clock3, Factory, Zap, ShieldCheck } from "lucide-react";

const lifecycleServices = [
  "Build and Install",
  "Test & Commission",
  "Maintain (including remedial repairs)",
  "Replace and responsibly dispose of existing electrical asset (we hold a carriers licence to dispose of waste in accordance to environmental legislation)."
];

const otherServices = [
  "24-7 / 365 – Energy Fault Rapid Response – Call Out Service",
  "Weekend working & unsocial hours (shift work to meet our clients outage constraints)",
  "Free initial consultancy",
  "Fault finding inspection and testing + Defect repair",
  "Operational Switching Duties (SAP)",
  "Fixed electrical testing (17th Edition IEE Regulations)",
  "Authorising Engineer Duties (Assessments and devising safety rules & systems)"
];

export function WorkSection() {
  return (
    <section id="services" className="py-24 bg-white border-t border-gray-100 overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <Reveal>
          <div className="text-center mb-16">
            <span className="text-xs font-bold tracking-widest uppercase text-[#f97316] mb-2 block">Our Work</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#0a1121] leading-tight">Everything behind <br/><em className="text-[#f97316] not-italic">the switch.</em></h2>
            <p className="mt-6 text-gray-600 max-w-3xl mx-auto font-medium text-lg leading-relaxed">
              We offer a range of services through the complete electrical asset lifecycle. We install, test, commission, operate and maintain substations, switch boards and associated switchgear and auxiliary systems including all cabling and jointing.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <Reveal delay={0.1} yOffset={20}>
                <div className="bg-[#fcfbf9] rounded-3xl p-8 lg:p-12 border border-gray-100 shadow-sm h-full">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center">
                            <Factory className="text-[#d95d18]" size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-[#0a1121]">Lifecycle Services</h3>
                    </div>
                    
                    <ul className="space-y-5 mb-10">
                        {lifecycleServices.map((service, idx) => (
                            <li key={idx} className="flex gap-4 items-start">
                                <CheckCircle className="text-[#f97316] mt-1 shrink-0" size={22} />
                                <span className="text-gray-800 font-medium leading-snug text-lg">{service}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="pt-8 border-t border-gray-200">
                        <h4 className="font-bold text-[#0a1121] mb-6 flex items-center gap-3">
                           <Zap size={22} className="text-[#f97316]" /> Voltage Capabilities
                        </h4>
                        <div className="flex flex-wrap gap-3">
                            <span className="px-5 py-2.5 bg-white rounded-full text-sm font-bold text-gray-700 border border-gray-200 shadow-sm hover:border-orange-200 transition-colors">Low Voltage 11kV</span>
                            <span className="px-5 py-2.5 bg-white rounded-full text-sm font-bold text-gray-700 border border-gray-200 shadow-sm hover:border-orange-200 transition-colors">High Voltage 33kV</span>
                            <span className="px-5 py-2.5 bg-white rounded-full text-sm font-bold text-gray-700 border border-gray-200 shadow-sm hover:border-orange-200 transition-colors">Extra High Voltage up to 400kV</span>
                            <span className="px-5 py-2.5 bg-white rounded-full text-sm font-bold text-gray-700 border border-gray-200 shadow-sm hover:border-orange-200 transition-colors">Protection Testing</span>
                        </div>
                    </div>
                </div>
            </Reveal>

            <Reveal delay={0.2} yOffset={20}>
                <div className="bg-[#0a1121] rounded-3xl p-8 lg:p-12 border border-gray-800 shadow-lg h-full relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                       <Clock3 size={120} className="text-white" />
                    </div>
                    
                    <div className="flex items-center gap-4 mb-8 relative z-10">
                        <div className="w-16 h-16 bg-gray-800 rounded-2xl flex items-center justify-center">
                            <Clock3 className="text-[#f97316]" size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-white">Other Services & Rapid Response</h3>
                    </div>
                    
                    <ul className="space-y-6 relative z-10">
                        {otherServices.map((service, idx) => (
                            <li key={idx} className="flex gap-4 items-start">
                                <ShieldCheck className="text-gray-400 mt-1 shrink-0" size={22} />
                                <span className="text-gray-300 font-medium leading-relaxed text-lg">{service}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </Reveal>
        </div>
      </div>
    </section>
  );
}
