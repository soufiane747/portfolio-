import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import RotatingEarth from "./ui/wireframe-dotted-globe";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);
    // Simulate premium ingest pipeline
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" className="relative w-full bg-[#000000] border-t border-white/5 py-24 md:py-32 overflow-hidden">
      {/* Absolute faint grid pattern overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none mix-blend-overlay bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        
        {/* Modern Minimal Heading */}
        <div className="max-w-2xl mb-16 md:mb-24">
          <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-white/30 block mb-3">
            ✦ INITIATE TRANSMISSION
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight font-space text-white leading-tight">
            Connect With Our Studio.
          </h2>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Form / Ingestion Engine */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-6"
                >
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="form-name" className="text-[10px] select-none uppercase font-mono tracking-widest text-white/40">
                      Your Identity / Name
                    </label>
                    <input
                      id="form-name"
                      type="text"
                      required
                      placeholder="e.g. Alexander Sterling"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white/[0.02] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-white/30 focus:bg-white/[0.04] transition-all duration-300 font-light"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="form-email" className="text-[10px] select-none uppercase font-mono tracking-widest text-white/40">
                      Digital Location / Email
                    </label>
                    <input
                      id="form-email"
                      type="email"
                      required
                      placeholder="e.g. sterling@studio.design"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white/[0.02] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-white/30 focus:bg-white/[0.04] transition-all duration-300 font-light"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="form-message" className="text-[10px] select-none uppercase font-mono tracking-widest text-white/40">
                      Brief Message / Request Matrix
                    </label>
                    <textarea
                      id="form-message"
                      rows={5}
                      required
                      placeholder="Detail your inquiry, objective, or creative ambition..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-white/[0.02] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-white/30 focus:bg-white/[0.04] resize-none transition-all duration-300 font-light leading-relaxed"
                    />
                  </div>

                  {/* Submission Button with Fluid micro-interaction */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="relative cursor-pointer self-start overflow-hidden px-8 py-3.5 mt-2 rounded-full border border-white/10 bg-white/5 hover:bg-white text-black font-semibold tracking-wider text-xs uppercase transition-all duration-300 shadow-md shadow-black/40 disabled:opacity-50"
                  >
                    <span className="relative z-10 transition-colors duration-300 group-hover:text-black">
                      {isSubmitting ? "TRANSMITTING..." : "Send Transmission"}
                    </span>
                    
                    {/* Hover slider mask to paint white background */}
                    <div className="absolute inset-x-0 bottom-0 top-0 bg-white scale-y-0 origin-bottom hover:scale-y-100 transition-transform duration-300 -z-0" />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="submission-success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="flex flex-col gap-5 border border-white/10 bg-white/[0.02] backdrop-blur-md p-8 rounded-2xl"
                >
                  <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase select-none">
                    ✦ TRANSACTION INGESTED
                  </span>
                  <h3 className="text-xl font-medium font-space text-white select-none">
                    Connection Established, {name}.
                  </h3>
                  <p className="text-xs sm:text-sm text-white/50 font-light leading-relaxed">
                    We have successfully intercepted your wave packet. Our coordinates will align inside your digital mailboxes shortly. Thank you for initiating contact.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="text-[10px] uppercase font-mono tracking-wider text-white/30 hover:text-white/80 self-start transition-colors pt-2 cursor-pointer"
                  >
                    // Send another transmission
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Rotating 3D Globe Vector Map */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center relative min-h-[350px] lg:min-h-[500px]">
            {/* Soft backdrop radial light mask */}
            <div className="absolute inset-0 bg-radial from-white/[0.03] to-transparent pointer-events-none blur-3xl rounded-full" />
            <RotatingEarth width={520} height={420} className="relative z-10 w-full" />
          </div>

        </div>

        {/* Global Coordinates bottom badge */}
        <div className="flex flex-col md:flex-row items-center justify-between border-t border-white/5 mt-20 pt-8 gap-4 text-center select-none font-mono text-[9px] text-white/30 tracking-widest">
          <div>LOC // 51.5074° N, 0.1278° W • LONDON, DIGITAL GLOBE</div>
          <div>INQUIRIES @ SFN.DESIGN • SECURE MATRIX V_1.0</div>
        </div>

      </div>
    </section>
  );
}
