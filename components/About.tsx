"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Leaf, Award, Users, Clock, Map } from "lucide-react";

const STATS = [
  { icon: Award, value: "15+", label: "Years of Experience" },
  { icon: Leaf, value: "100%", label: "Organic Methods" },
  { icon: Users, value: "2,800+", label: "Happy Customers" },
  { icon: Map, value: "10 Acre", label: "Integrated Farm" },
];

const stagger = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" },
});

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="ourorchards" className="relative py-24 px-4 md:px-8 bg-white overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left - Visual Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl">
              <img 
                src="/overall _view.jpeg" 
                alt="Farm Overall View" 
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              
              {/* Floating Badge on Image */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl">
                <p className="text-white text-lg font-medium italic leading-relaxed">
                  "A self-sustaining ecosystem where every element supports the other — from poultry to orchards."
                </p>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-green-500/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-yellow-500/10 rounded-full blur-3xl" />
          </motion.div>

          {/* Right - Text Content */}
          <div className="flex flex-col">
            <motion.p
              {...stagger(0.1)}
              className="text-green-600 text-xs font-bold tracking-[4px] uppercase mb-5">
              🚜 OUR STORY & MISSION
            </motion.p>
            <motion.h2
              {...stagger(0.2)}
              className="text-gray-900 text-5xl md:text-6xl leading-[0.95] tracking-[-2px] mb-8 font-bold font-display italic">
              Integrated Farming<br />
              <span className="text-green-600">Reimagined</span>
            </motion.h2>
            
            <motion.div {...stagger(0.3)} className="space-y-6 text-gray-600 text-lg leading-relaxed font-light mb-10">
              <p>
                Our journey began with a simple vision: to create a farm that mimics nature's own cycles. Today, our 10-acre integrated mini-farm is home to happy poultry, healthy cattle, and vibrant orchards.
              </p>
              <p>
                We believe that the best food comes from a balanced environment. The cattle provide organic fertilizer for the mangoes and coconuts, while the poultry keeps the ecosystem pest-free and active. No chemicals, no compromises.
              </p>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {STATS.map(({ icon: Icon, value, label }, i) => (
                <motion.div key={label}
                  {...stagger(0.4 + i * 0.1)}
                  className="bg-gray-50 rounded-2xl p-6 flex flex-col gap-3 border border-gray-100 hover:bg-green-50 hover:border-green-100 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-green-600 shadow-lg shadow-green-200">
                    <Icon size={22} className="text-white" />
                  </div>
                  <div>
                    <p className="text-gray-900 text-3xl font-bold tracking-tight">{value}</p>
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mt-1">{label}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.a href="#shop"
              {...stagger(0.8)}
              className="inline-flex items-center justify-center gap-3 px-10 py-4 rounded-2xl bg-gray-900 hover:bg-black text-white font-bold transition-all hover:scale-105 active:scale-95 shadow-xl shadow-gray-200">
              Explore Our Produce <Clock size={18} className="text-green-400" />
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
