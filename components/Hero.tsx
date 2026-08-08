"use client";
import { motion } from "framer-motion";

const stagger = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" },
});

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col overflow-hidden pt-32">
      {/* Video Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover scale-105"
        >
          <source src="/Animate_mini_farm_journey_202606072205.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#faf9f6]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 text-center">
        <div className="max-w-4xl w-full">
          <motion.div {...stagger(0.2)}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-green-500/20 text-green-300 font-bold text-sm tracking-widest uppercase mb-6 backdrop-blur-sm border border-green-500/30">
              Integrated Multi-Product Farm
            </span>
          </motion.div>

          <motion.h1 
            {...stagger(0.3)}
            className="font-display italic text-5xl md:text-8xl text-white leading-[0.9] tracking-[-3px] mb-8"
          >
            Nature's bounty, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-green-400 to-yellow-500">
              Directly to You
            </span>
          </motion.h1>

          <motion.p 
            {...stagger(0.4)}
            className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed"
          >
            From farm-fresh eggs and pure milk to premium mangoes and organic mushrooms. Experience the sustainable harvest of our integrated mini-farm.
          </motion.p>

          <motion.div {...stagger(0.5)} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#shop"
              className="px-10 py-4 rounded-full bg-green-600 text-white font-bold text-lg transition-transform hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(34,197,94,0.3)]"
            >
              Explore Produce
            </a>
            <a 
              href="#ourorchards"
              className="px-10 py-4 rounded-full bg-white/10 text-white font-bold text-lg backdrop-blur-md border border-white/20 transition-all hover:bg-white/20"
            >
              Our Journey
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
