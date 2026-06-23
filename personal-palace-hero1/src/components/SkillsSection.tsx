import { ReactNode } from "react";
import { motion } from "motion/react";

interface SkillItem {
  name: string;
  role: string;
  color: string;
  icon: ReactNode;
}

export default function SkillsSection() {
  const capabilities = [
    {
      index: "01",
      category: "Brand Strategy",
      description: "Forging authentic psychological foundations and precise commercial positioning.",
      items: ["Brand Positioning", "Verbal Architecture", "Audience Analysis", "Sensory Ecosystems"],
    },
    {
      index: "02",
      category: "Art Direction",
      description: "Sculpting cohesive visual styles, pristine typography, and tactile publications.",
      items: ["Typography curation", "Editorial Design", "Packaging Identity", "Color Science"],
    },
    {
      index: "03",
      category: "Digital Interactive",
      description: "Crafting fluid interactive screens, immersive experiences, and motion graphics.",
      items: ["Premium UI/UX Design", "Interactive Motion", "System Engineering", "Creative Prototyping"],
    },
  ];

  const tools: SkillItem[] = [
    {
      name: "Figma",
      role: "Interface Architecture",
      color: "group-hover:border-[#F24E1E]/20 group-hover:bg-[#F24E1E]/[0.02]",
      icon: (
        <img
          src="https://static.vecteezy.com/system/resources/previews/065/386/871/non_2x/figma-logo-icon-figma-app-editable-transparent-background-premium-social-media-design-for-digital-download-free-png.png"
          alt="Figma Logo"
          className="w-6 h-6 object-contain"
          referrerPolicy="no-referrer"
        />
      )
    },
    {
      name: "Adobe Photoshop",
      role: "Image Synthesis & Post",
      color: "group-hover:border-[#31A8FF]/20 group-hover:bg-[#31A8FF]/[0.01]",
      icon: (
        <div className="w-8 h-8 rounded bg-[#001C33] border border-[#31A8FF]/80 flex items-center justify-center font-mono text-[11px] font-bold text-[#31A8FF] select-none tracking-tight">
          Ps
        </div>
      )
    },
    {
      name: "Adobe Illustrator",
      role: "Vector & Letterform Crafting",
      color: "group-hover:border-[#FF9A00]/20 group-hover:bg-[#FF9A00]/[0.01]",
      icon: (
        <div className="w-8 h-8 rounded bg-[#261300] border border-[#FF9A00]/80 flex items-center justify-center font-mono text-[11px] font-bold text-[#FF9A00] select-none tracking-tight">
          Ai
        </div>
      )
    },
    {
      name: "Adobe XD",
      role: "Interactive Experience Prototype",
      color: "group-hover:border-[#FF61F6]/20 group-hover:bg-[#FF61F6]/[0.01]",
      icon: (
        <div className="w-8 h-8 rounded bg-[#2E001F] border border-[#FF61F6]/80 flex items-center justify-center font-mono text-[11px] font-bold text-[#FF61F6] select-none tracking-tight">
          Xd
        </div>
      )
    }
  ];

  return (
    <section id="services" className="relative w-full bg-[#050505] border-t border-white/5 py-24 md:py-32">
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        
        {/* Minimalist Heading Block */}
        <div className="max-w-2xl mb-16 md:mb-24">
          <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-white/30 block mb-3">
            ✦ Expertise & Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight font-space text-white">
            Our Core Competencies.
          </h2>
        </div>

        {/* Minimal Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-16">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.category}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
              className="flex flex-col items-start border-t border-white/10 pt-6 group"
            >
              {/* Sequential Indicator */}
              <span className="font-mono text-xs text-white/30 mb-8 block select-none">
                // CAPABILITY {cap.index}
              </span>

              {/* Title & Description */}
              <h3 className="text-xl font-medium font-space text-white mb-3 tracking-tight">
                {cap.category}
              </h3>
              
              <p className="text-xs sm:text-sm text-white/50 font-light leading-relaxed mb-8 max-w-sm">
                {cap.description}
              </p>

              {/* Minimal list of skills */}
              <ul className="flex flex-col gap-2.5 w-full mt-auto">
                {cap.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-xs text-white/70 font-light tracking-wide transition-colors duration-250 hover:text-white"
                  >
                    <span className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-white/50 transition-colors" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Minimalist Software Tool Suite */}
        <div className="mt-28 md:mt-36 pt-16 border-t border-white/5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-white/30 block mb-2.5">
                // Command Stack Suite
              </span>
              <h3 className="text-2xl font-medium font-space text-white tracking-tight">
                Primary Software Toolkit.
              </h3>
            </div>
            <p className="text-xs md:text-sm text-white/40 font-light max-w-md leading-relaxed">
              We command state-of-the-art vector environments and layout systems to materialize brand strategies into high-frequency digital and physical assets.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {tools.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
                className={`group flex items-center gap-4 p-5 rounded-xl border border-white/5 bg-white/[0.01] transition-all duration-300 ${tool.color}`}
              >
                {/* Brand Visual Icon Container */}
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-black/40 border border-white/5 group-hover:border-white/10 transition-all duration-350 shrink-0">
                  {tool.icon}
                </div>

                {/* Details */}
                <div className="flex flex-col gap-0.5">
                  <h4 className="text-sm font-medium text-white group-hover:text-white transition-colors">
                    {tool.name}
                  </h4>
                  <span className="text-[10px] text-white/40 font-light tracking-wide">
                    {tool.role}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
