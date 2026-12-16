import { CheckCircle2 } from "lucide-react";
import { Reveal } from "../ui/Reveal";

export function OutcomesSection() {
  const outcomes = [
    { title: "Reduced Downtime", desc: "Our proactive maintenance ensures your systems stay online." },
    { title: "Optimized Performance", desc: "We tune your infrastructure for maximum efficiency." },
    { title: "Safety First", desc: "Rigorous testing and compliance to keep your teams safe." },
    { title: "Transparent Reporting", desc: "Clear, actionable insights into your electrical health." },
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="text-4xl md:text-6xl font-extrabold text-[#0b1b2e] leading-tight tracking-tight mb-6">
              Calm teams. <br className="hidden sm:block" />
              <span className="text-[#f97316]">Clear outcomes.</span>
            </h2>
            <p className="text-lg text-gray-800 font-medium leading-relaxed">
              We remove the anxiety from electrical infrastructure management. By partnering with Pabitra Groups, your engineering teams can focus on growth while we ensure absolute reliability.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {outcomes.map((outcome, idx) => (
            <Reveal key={idx} delay={0.1 * (idx + 1)}>
              <div className="bg-[#fcfbf9] rounded-2xl p-8 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-start gap-5">
                <div className="mt-1 flex-shrink-0 w-10 h-10 bg-orange-100 text-[#f97316] rounded-full flex items-center justify-center">
                  <CheckCircle2 size={20} strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#0b1b2e] mb-2">{outcome.title}</h3>
                  <p className="text-gray-800 font-medium leading-relaxed">{outcome.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
