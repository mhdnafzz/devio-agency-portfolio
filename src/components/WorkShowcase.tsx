"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { MouseEvent, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

interface Project {
  title: string;
  category: string;
  colSpan: string;
  rowSpan: string;
  color: string;
  image: string;
}

const projects: Project[] = [
  {
    title: "Aura Fragrances",
    category: "E-Commerce",
    colSpan: "md:col-span-2",
    rowSpan: "md:row-span-2",
    color: "from-purple-900/40 to-black",
    image: "/images/aura.png"
  },
  {
    title: "FinTech Pro",
    category: "Web App",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1",
    color: "from-blue-900/40 to-black",
    image: "/images/fintech.png"
  },
  {
    title: "Neon Studio",
    category: "Brand Identity",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1",
    color: "from-pink-900/40 to-black",
    image: "/images/neon.png"
  },
  {
    title: "3D Experience",
    category: "3D Experience",
    colSpan: "md:col-span-2",
    rowSpan: "md:row-span-1",
    color: "from-emerald-900/40 to-black",
    image: "/images/3d.png"
  },
];

const TiltCard = ({ project }: { project: Project }) => {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative rounded-2xl border border-charcoal-800 bg-black overflow-hidden group cursor-pointer ${project.colSpan} ${project.rowSpan} min-h-[300px] flex flex-col justify-between p-8`}
    >
      <Image
        src={project.image}
        alt={project.title}
        fill
        className="object-cover opacity-70 group-hover:opacity-40 transition-opacity duration-500 z-0"
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />
      <div
        className="absolute inset-0 z-0 transition-opacity duration-300 opacity-0 group-hover:opacity-100 mix-blend-screen"
        style={{
          background: "radial-gradient(circle at 50% 50%, rgba(157, 78, 221, 0.25), transparent 60%)",
        }}
      />
      
      <div className="relative z-10 flex justify-between items-start" style={{ transform: "translateZ(30px)" }}>
        <span className="px-3 py-1 text-xs font-semibold tracking-wider uppercase rounded-full border border-charcoal-700 bg-black/50 text-charcoal-300">
          {project.category}
        </span>
        <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <ArrowUpRight className="text-white w-5 h-5" />
        </div>
      </div>

      <div className="relative z-10" style={{ transform: "translateZ(50px)" }}>
        <h3 className="font-montserrat text-3xl font-bold text-white mb-2">{project.title}</h3>
        <div className="w-0 h-1 bg-accent transition-all duration-500 group-hover:w-12"></div>
      </div>
    </motion.div>
  );
};

export default function WorkShowcase() {
  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16"
      >
        <h2 className="font-montserrat text-4xl md:text-6xl font-bold uppercase tracking-tight text-white mb-4">
          Selected <span className="text-charcoal-600">Work</span>
        </h2>
        <p className="text-charcoal-400 max-w-lg">
          A showcase of our finest digital architectures, combining boutique aesthetics with enterprise-grade engineering.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6" style={{ perspective: "1000px" }}>
        {projects.map((project, idx) => (
          <TiltCard key={idx} project={project} />
        ))}
      </div>
    </section>
  );
}
