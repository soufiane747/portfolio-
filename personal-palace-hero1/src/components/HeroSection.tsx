import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ModeType } from "../types";
import { MODES_DATA } from "../data/modes";

export default function HeroSection() {
  const [activeMode, setActiveMode] = useState<ModeType>("Branding");
  const currentContent = MODES_DATA[activeMode];

  // Subtle ambient dynamic flare highlight matches for each portfolio category
  const modeGlows: Record<ModeType, string> = {
    Branding: "rgba(220, 38, 38, 0.12)", // Red warmth
    Print: "rgba(120, 110, 90, 0.12)",    // Natural warm bronze
    Digital: "rgba(59, 130, 246, 0.10)",  // Cyber electric blue
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-black font-sans text-white select-none">
      {/* Background Media Container */}
      <div className="absolute inset-0 w-full h-full z-0 select-none pointer-events-none">
        {/* Main Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center scale-110 md:scale-120 xl:scale-125 translate-x-[4%] md:translate-x-[10%] xl:translate-x-[12%] transition-all duration-700"
        >
          <source
            src="https://pikaso.cdnpk.net/private/production/4459181259/36e00562-ba62-4a4e-a30e-07e9f648ce1c-0.mp4?token=exp=1780444800~hmac=f2f8809db36a136de6bc19212c598651f26d512c1623c6044367ff81e059deff"
            type="video/mp4"
          />
        </video>

        {/* Dynamic ambient color overlay shift based on active category */}
        <motion.div
          animate={{ backgroundColor: modeGlows[activeMode] }}
          transition={{ duration: 1.0 }}
          className="absolute inset-0 z-1 pointer-events-none mix-blend-color-dodge transition-all"
        />

        {/* High-fidelity color vignette edge blending */}
        {/* Left deep density gradient for optimal readability */}
        <div className="absolute inset-y-0 left-0 w-full md:w-[75%] bg-gradient-to-r from-black/85 via-black/45 to-transparent z-10 pointer-events-none" />
        
        {/* Right side scrim */}
        <div className="absolute inset-y-0 right-0 w-[30%] bg-gradient-to-l from-black/40 to-transparent z-10 pointer-events-none" />

        {/* Vertical gradients to anchor the visual */}
        <div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-black via-black/35 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-[25%] bg-gradient-to-b from-black/75 to-transparent z-10 pointer-events-none" />
        
        {/* Textured Film Grain Layer */}
        <div className="absolute inset-0 z-20 opacity-[0.22] pointer-events-none mix-blend-overlay bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
      </div>

      {/* Interactive Main Flex Layout */}
      <div className="relative z-30 max-w-7xl mx-auto min-h-screen px-6 md:px-12 lg:px-16 flex items-center justify-between pointer-events-none">
        
        {/* Left Side: Brand Statement & Hero Texts */}
        <div className="max-w-xl flex flex-col items-start pt-24 pb-12 pointer-events-auto">
          
          {/* Active Badge / Availability Tag (✦ Available for new projects) */}
          <div className="mb-6 overflow-hidden min-h-[38px]">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full backdrop-blur-md"
            >
              <span className="text-white text-xs font-medium tracking-wide flex items-center gap-1.5">
                <span className="text-white animate-pulse">✦</span>
                Available for new projects
              </span>
            </motion.div>
          </div>

          {/* High-Contrast Bold Display Heading */}
          <div className="min-h-[160px] md:min-h-[220px] flex items-end">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.05 }}
              className="text-[2.75rem] sm:text-[3.5rem] md:text-[5.5rem] leading-[1.04] font-medium tracking-tight font-space text-white select-text"
            >
              Designed to
              <br />
              Make You
              <br />
              <span className="text-white block">Unforgettable.</span>
            </motion.h1>
          </div>

          {/* Category-Specific Brand Subtexts */}
          <div className="min-h-[90px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeMode}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="text-white/75 text-xs sm:text-sm md:text-base leading-relaxed tracking-normal max-w-lg mt-6 select-text font-light"
              >
                {currentContent.description}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* Right Center Side: Premium Floating Category Filters */}
        <div className="absolute right-6 md:right-12 lg:right-16 top-[55%] -translate-y-1/2 flex flex-col gap-3.5 pointer-events-auto z-40">
          {(["Branding", "Print", "Digital"] as ModeType[]).map((mode) => {
            const isActive = activeMode === mode;
            return (
              <button
                id={`mode-button-${mode.toLowerCase()}`}
                key={mode}
                onClick={() => setActiveMode(mode)}
                className="relative cursor-pointer group flex items-center justify-center h-10 w-26 rounded-full text-xs font-semibold select-none transition-all duration-300"
              >
                {/* Slidable capsule background highlight */}
                {isActive && (
                  <motion.div
                    layoutId="active-pill-highlight"
                    className="absolute inset-0 bg-white rounded-full shadow-lg shadow-white/10 z-0"
                    transition={{ type: "spring", stiffness: 385, damping: 32 }}
                  />
                )}

                {/* Glassy border layer for dormant category pills */}
                {!isActive && (
                  <div className="absolute inset-0 rounded-full border border-white/5 bg-black/20 backdrop-blur-md group-hover:bg-white/5 group-hover:border-white/12 transition-all duration-300" />
                )}

                {/* Filter Label string */}
                <span
                  className={`relative z-10 transition-colors duration-300 ${
                    isActive
                      ? "text-black font-bold"
                      : "text-white/70 group-hover:text-white"
                  }`}
                >
                  {mode}
                </span>
                
                {/* Visual active/hover indicator hooks */}
                {isActive ? (
                  <span className="absolute -right-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white rounded-full" />
                ) : (
                  <span className="absolute -right-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-white/0 rounded-full group-hover:bg-white/35 transition-all" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Atmospheric Bottom Information Bar (Sfn.Design Specification Footnotes) */}
      <div className="absolute bottom-6 left-6 md:left-12 lg:left-16 z-30 flex items-center gap-4 text-[10px] uppercase tracking-widest text-white/40 font-mono select-none">
        <span>[ SFN.DESIGN — 2025 ]</span>
      </div>
      
      <div className="absolute bottom-6 right-6 md:right-12 lg:right-16 z-30 flex items-center gap-4 text-[10px] uppercase tracking-widest text-white/50 font-mono select-none">
        <span>GRAPHIC DESIGN & BRANDING</span>
        <span>·</span>
        <span>MOROCCO</span>
      </div>
    </div>
  );
}
