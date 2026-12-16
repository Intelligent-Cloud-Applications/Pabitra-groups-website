import { Award, Settings, ShieldCheck, Users } from "lucide-react";

export function TrustStrip() {
  const items = [
    {
      icon: ShieldCheck,
      title: "TRUSTED LEGACY",
      desc: "Years of experience you can rely on.",
    },
    {
      icon: Users,
      title: "EXPERT TEAM",
      desc: "Skilled professionals driving excellence.",
    },
    {
      icon: Award,
      title: "QUALITY FOCUS",
      desc: "Committed to highest standards always.",
    },
    {
      icon: Settings,
      title: "END TO END SOLUTIONS",
      desc: "From concept to completion, we deliver it all.",
    },
  ];

  return (
    <div className="bg-white">
      <section className="bg-[#1a2332] text-white py-12 relative overflow-hidden">
        <div className="container relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {items.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="flex items-center gap-4 px-4 py-4 md:py-0">
                  <div className="flex-shrink-0 flex items-center justify-center w-14 h-14 rounded-full border border-[#d95d22] text-[#d95d22]">
                    <Icon size={24} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm tracking-wide mb-1">{item.title}</h3>
                    <p className="text-gray-400 text-xs leading-relaxed max-w-[200px]">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
      </section>
    </div>
  );
}
