import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Header() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const navItems = [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 select-none"
    >
      {/* Left: Logo: Sfn.Design */}
      <div className="flex items-center gap-2">
        <a href="#" className="group flex items-center gap-2">
          {/* A small elegant geometric logo dot + stylish typography */}
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shadow-md shadow-black/15">
            <span className="text-black font-space font-extrabold text-sm tracking-tighter">S</span>
          </div>
          <span className="text-base font-space font-bold tracking-tight text-white group-hover:text-white/95 transition-colors">
            Sfn<span className="text-white/60">.</span>Design
          </span>
        </a>
      </div>

      {/* Center: Navigation links as elegant custom capsules */}
      <nav 
        className="flex items-center gap-1 md:gap-2 p-1.5 rounded-full border border-white/5 bg-black/40 backdrop-blur-md"
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {navItems.map((item, index) => {
          const isHovered = hoveredIndex === index;
          return (
            <a
              key={item.label}
              href={item.href}
              onMouseEnter={() => setHoveredIndex(index)}
              className="relative px-4 py-2 rounded-full text-[11px] md:text-xs font-semibold text-white/80 transition-all duration-300 hover:text-white"
            >
              <AnimatePresence>
                {isHovered && (
                  <motion.span
                    layoutId="header-nav-hover"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 350, damping: 28 }}
                    className="absolute inset-0 bg-white/10 rounded-full z-0"
                  />
                )}
              </AnimatePresence>
              <span className="relative z-10">{item.label}</span>
            </a>
          );
        })}
      </nav>

      {/* Right: Action Buttons */}
      <div className="flex items-center gap-3">
        {/* View My Work (ghost/border white button) */}
        <a
          href="#work"
          className="hidden sm:inline-flex px-5 py-2.5 rounded-full text-xs font-semibold text-white/95 border border-white/15 bg-white/5 backdrop-blur-md transition-all duration-300 hover:bg-white/12 hover:border-white/30 hover:text-white"
        >
          View My Work
        </a>
        
        {/* Let's Talk (filled black/white button) */}
        <a
          href="#contact"
          className="px-6 py-2.5 rounded-full text-xs font-bold text-black bg-white transition-all duration-300 hover:bg-white/95 hover:scale-[1.03] active:scale-[0.97] hover:shadow-lg hover:shadow-white/10"
        >
          Let's Talk
        </a>
      </div>
    </motion.header>
  );
}
