const clients = [
  { name: "OLIC", logo: "/images/clients/olic.jpg" },
  { name: "CESU", logo: "/images/clients/cesu.png" },
  { name: "WESCO", logo: "/images/clients/wesco.png" },
  { name: "OSWHC", logo: "/images/clients/oswhc.jpg" },
  { name: "Client", logo: "/images/clients/client-hh.jpg" },
  { name: "Client", logo: "/images/clients/client-ll.jpg" },
  { name: "Client", logo: "/images/clients/olic-badge.jpg" },
];

export function ClientSection() {
  return (
    <section className="py-24 bg-white border-t border-gray-100 overflow-hidden">
      <div className="container mx-auto px-6 mb-12">
        <div className="text-center">
          <span className="text-xs font-bold tracking-widest uppercase text-[#f97316] mb-2 block">Our Network</span>
          <h2 className="text-3xl font-extrabold text-[#0a1121]">Trusted by industry leaders</h2>
        </div>
      </div>

      {/* Scrolling Marquee */}
      <div className="relative w-full overflow-hidden" style={{ height: "160px" }}>
        <div className="animate-marquee whitespace-nowrap flex items-center absolute top-0 left-0" style={{ height: "160px" }}>
          {[...clients, ...clients].map((client, idx) => (
            <img
              key={`a-${idx}`}
              src={client.logo}
              alt={client.name}
              className="mx-10 object-contain"
              style={{ height: "120px", width: "auto", minWidth: "120px" }}
            />
          ))}
        </div>
        <div className="animate-marquee2 whitespace-nowrap flex items-center absolute top-0 left-0" style={{ height: "160px" }}>
          {[...clients, ...clients].map((client, idx) => (
            <img
              key={`b-${idx}`}
              src={client.logo}
              alt={client.name}
              className="mx-10 object-contain"
              style={{ height: "120px", width: "auto", minWidth: "120px" }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
