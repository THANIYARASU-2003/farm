"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Clock, Users, Utensils } from "lucide-react";

const RECIPES = [
  {
    title: "Classic Mango Lassi",
    time: "10 mins",
    serves: "2 people",
    image: "https://images.unsplash.com/photo-1546173159-315724a93c90?w=400&q=80",
    difficulty: "Easy"
  },
  {
    title: "Mango Sticky Rice",
    time: "45 mins",
    serves: "4 people",
    image: "https://images.unsplash.com/photo-1632766345131-01649866e7f1?w=400&q=80",
    difficulty: "Medium"
  },
  {
    title: "Fresh Mango Salsa",
    time: "15 mins",
    serves: "6 people",
    image: "https://images.unsplash.com/photo-1516100882582-96c3a05fe590?w=400&q=80",
    difficulty: "Easy"
  }
];

export default function Recipes() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const stagger = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: "easeOut" },
  });

  return (
    <section id="recipes" className="relative py-20 px-4 md:px-8 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            {...stagger(0.1)}
            className="text-orange-600 text-xs font-bold tracking-[4px] uppercase mb-4">
            🍽️ MANGO KITCHEN
          </motion.p>
          <motion.h2
            {...stagger(0.2)}
            className="text-gray-900 text-5xl md:text-6xl leading-[0.9] tracking-[-2px] mb-4 font-bold">
            Delicious Ways to<br />
            <span className="text-orange-600">Enjoy Your Mangoes</span>
          </motion.h2>
          <motion.p
            {...stagger(0.3)}
            className="text-gray-600 max-w-md mx-auto text-sm leading-relaxed">
            From traditional desserts to modern salads, discover how to make the most of your fresh harvest.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {RECIPES.map((r, i) => (
            <motion.div key={r.title}
              {...stagger(0.1 + i * 0.1)}
              className="group bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={r.image} 
                  alt={r.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm text-gray-900 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {r.difficulty}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{r.title}</h3>
                <div className="flex items-center gap-6 text-gray-600 text-sm">
                  <div className="flex items-center gap-1.5">
                    <Clock size={16} className="text-orange-500" />
                    <span>{r.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users size={16} className="text-orange-500" />
                    <span>{r.serves}</span>
                  </div>
                </div>
                <button className="mt-6 w-full flex items-center justify-center gap-2 py-3 rounded-lg border-2 border-orange-500 text-orange-600 font-bold text-sm hover:bg-orange-500 hover:text-white transition-all">
                  <Utensils size={18} /> View Recipe
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
