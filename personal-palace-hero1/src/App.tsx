/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import { LuminaInteractiveList } from "./components/ui/lumina-interactive-list";
import SkillsSection from "./components/SkillsSection";
import ContactSection from "./components/ContactSection";

export default function App() {
  return (
    <div className="relative w-full min-h-screen bg-black text-white selection:bg-white/20">
      <Header />
      
      {/* Home Section */}
      <section id="home">
        <HeroSection />
      </section>

      {/* Selected Works Portfolio Section with 3D liquid refraction interactive Slider */}
      <section id="work" className="relative w-full bg-black border-t border-white/5 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-lg">
              <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-white/40 block mb-3">
                ✦ Selected Works Portfolio
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight font-space text-white leading-tight">
                Crafted Stories.
              </h2>
            </div>
            <div className="max-w-md">
              <p className="text-xs md:text-sm text-white/50 font-light leading-relaxed">
                An immersive experiential portfolio showcase displaying our tactical printed publications, sensory spatial identities, and fluid interactive screen designs. Trigger refraction shocks by exploring the entries.
              </p>
            </div>
          </div>
        </div>

        {/* High fidelity interactive glass list wrapper frame */}
        <div className="w-full relative px-0 sm:px-6 md:px-12 lg:px-16">
          <div className="max-w-7xl mx-auto overflow-hidden sm:rounded-2xl border-y sm:border border-white/10 shadow-2xl shadow-black/90">
            <LuminaInteractiveList />
          </div>
        </div>
      </section>

      {/* Skills & Capabilities Section with viewport-triggered tab animations */}
      <SkillsSection />

      {/* Contact Section with 3D world projection and clean form */}
      <ContactSection />

      {/* Footer copyright anchor */}
      <footer className="bg-black py-8 border-t border-white/5 text-center text-[10px] uppercase tracking-widest text-white/30">
        © 2025 Sfn.Design — ALL RIGHTS RESERVED
      </footer>
    </div>
  );
}


