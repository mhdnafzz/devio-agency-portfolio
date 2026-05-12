"use client";

export default function TrustBar() {
  const services = [
    "Web Development",
    "Brand Identity",
    "UI/UX Design",
    "Motion Graphics",
    "E-Commerce Solutions",
    "3D Interactions",
    "Web3 Integration",
  ];

  return (
    <section className="w-full py-8 border-y border-charcoal-800 bg-black overflow-hidden flex whitespace-nowrap">
      <div className="animate-ticker flex items-center gap-16">
        {/* Double the list to create a seamless loop */}
        {[...services, ...services].map((service, index) => (
          <div key={index} className="flex items-center gap-16">
            <span className="font-montserrat font-bold text-2xl md:text-4xl text-charcoal-600 uppercase tracking-wider hover:text-white transition-colors duration-300">
              {service}
            </span>
            {/* Dot separator */}
            <span className="w-2 h-2 rounded-full bg-accent text-glow"></span>
          </div>
        ))}
      </div>
    </section>
  );
}
