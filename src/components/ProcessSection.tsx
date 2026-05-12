"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery & Concept",
    description: "We dive deep into your brand vision, extracting the core architectural principles of your digital presence.",
  },
  {
    number: "02",
    title: "UX/UI Architecture",
    description: "Drafting the blueprints. We design high-fidelity, interactive prototypes focusing on intuitive flow and boutique aesthetics.",
  },
  {
    number: "03",
    title: "Technical Engineering",
    description: "Building the foundation. Our developers write clean, scalable code using cutting-edge frameworks like Next.js and WebGL.",
  },
  {
    number: "04",
    title: "Launch & Iterate",
    description: "Deploying your vision to the world, followed by rigorous performance tuning and continuous enhancement.",
  },
];

export default function ProcessSection() {
  return (
    <section className="py-24 px-4 bg-charcoal-950 border-y border-charcoal-900">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <h2 className="font-montserrat text-4xl md:text-6xl font-bold uppercase tracking-tight text-white mb-4">
            The <span className="text-accent text-glow">Process</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-[2px] bg-charcoal-800 md:-translate-x-1/2">
            <motion.div
              className="absolute top-0 w-full bg-accent"
              initial={{ height: "0%" }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </div>

          <div className="space-y-16">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className={`flex flex-col md:flex-row gap-8 items-start md:items-center relative z-10 ${
                  idx % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="hidden md:block md:w-1/2" />
                
                {/* Node */}
                <div className="absolute left-0 md:left-1/2 w-14 h-14 rounded-full bg-black border-4 border-charcoal-800 md:-translate-x-1/2 flex items-center justify-center font-montserrat font-bold text-accent">
                  {step.number}
                </div>

                <div className={`md:w-1/2 pl-20 md:pl-0 ${idx % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                  <div className="glass-panel p-8 rounded-2xl hover:border-accent transition-colors duration-500">
                    <h3 className="font-montserrat text-2xl font-bold text-white mb-3">{step.title}</h3>
                    <p className="text-charcoal-400 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
