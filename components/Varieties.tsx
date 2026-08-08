"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Droplets, Sun, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

const PRODUCE = [
  {
    name: "Ratnagiri Alphonso",
    category: "Mangoes",
    tagline: "The King of Kings",
    price: 299,
    unit: "per kg",
    emoji: "🥭",
    badge: "Premium",
    badgeColor: "bg-gradient-to-r from-yellow-500 to-orange-500",
    tags: ["Organic", "Hand-picked"],
    flavor: "Rich & Creamy",
    origin: "Ratnagiri Orchards"
  },
  {
    name: "Farm Fresh Eggs",
    category: "Poultry",
    tagline: "Natural & Healthy",
    price: 90,
    unit: "per dozen",
    emoji: "🥚",
    badge: "Daily Fresh",
    badgeColor: "bg-gradient-to-r from-red-500 to-orange-500",
    tags: ["Free Range", "No Hormones"],
    flavor: "High Protein",
    origin: "Farm Poultry"
  },
  {
    name: "A2 Desi Cow Milk",
    category: "Cattle",
    tagline: "Pure & Unadulterated",
    price: 85,
    unit: "per liter",
    emoji: "🥛",
    badge: "Pure",
    badgeColor: "bg-gradient-to-r from-blue-500 to-indigo-500",
    tags: ["Grass Fed", "Morning Fresh"],
    flavor: "Highly Nutritious",
    origin: "Cattle Section"
  },
  {
    name: "Organic Mushrooms",
    category: "Mushroom",
    tagline: "Grown with Care",
    price: 150,
    unit: "per 250g",
    emoji: "🍄",
    image: "/Mushroom.jpeg",
    badge: "Superfood",
    badgeColor: "bg-gradient-to-r from-stone-500 to-stone-700",
    tags: ["Lab Tested", "Organic"],
    flavor: "Earthy & Umami",
    origin: "Climate Controlled"
  },
  {
    name: "Tender Coconut",
    category: "Coconut",
    tagline: "Refreshing & Hydrating",
    price: 60,
    unit: "per piece",
    emoji: "🥥",
    badge: "Natural Drink",
    badgeColor: "bg-gradient-to-r from-green-500 to-emerald-600",
    tags: ["Electrolyte Rich", "Sweet"],
    flavor: "Fresh & Sweet",
    origin: "Coastal Block"
  },
  {
    name: "Pure Cow Ghee",
    category: "Cattle",
    tagline: "Traditional Bilona Method",
    price: 1200,
    unit: "per liter",
    emoji: "🍯",
    badge: "Authentic",
    badgeColor: "bg-gradient-to-r from-amber-500 to-yellow-600",
    tags: ["A2 Milk", "Handmade"],
    flavor: "Rich Aroma",
    origin: "Farm Kitchen"
  }
];

export default function Varieties() {
  const { addToCart } = useCart();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const stagger = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: "easeOut" },
  });

  return (
    <section id="shop" className="relative py-24 px-4 md:px-8 overflow-hidden bg-gradient-to-b from-white via-green-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.p
            {...stagger(0.1)}
            className="text-green-600 text-xs font-bold tracking-[4px] uppercase mb-4">
            🌿 FROM OUR INTEGRATED FARM
          </motion.p>
          <motion.h2
            {...stagger(0.2)}
            className="text-gray-900 text-5xl md:text-7xl leading-[0.9] tracking-[-2px] mb-6 font-bold">
            Fresh Produce,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-yellow-600">
              Honest Farming
            </span>
          </motion.h2>
          <motion.p
            {...stagger(0.3)}
            className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed font-light">
            Our farm follows a sustainable ecosystem where poultry, cattle, and crops thrive together. Discover the pure taste of integrated agriculture.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCE.map((p, i) => (
            <motion.div key={p.name}
              {...stagger(0.1 + i * 0.1)}
              className="relative group"
            >
              <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 h-full flex flex-col">
                {/* Visual Area */}
                <div className="relative h-64 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
                  {p.image ? (
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  ) : (
                    <div className="text-8xl group-hover:scale-125 transition-transform duration-500 drop-shadow-lg">{p.emoji}</div>
                  )}
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold text-gray-800 uppercase tracking-widest border border-white/50 shadow-sm">
                      {p.category}
                    </span>
                  </div>

                  {/* Feature Badge */}
                  <div className="absolute top-4 right-4">
                    <span className={`${p.badgeColor} text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg`}>
                      {p.badge}
                    </span>
                  </div>
                </div>

                {/* Info Area */}
                <div className="p-8 flex-1 flex flex-col">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">{p.name}</h3>
                    <p className="text-green-600 font-semibold text-sm">{p.tagline}</p>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {p.tags.map(t => (
                      <span key={t} className="bg-green-50 text-green-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-3 mb-8 text-sm text-gray-600 flex-1">
                    <div className="flex items-center gap-3">
                      <MapPin size={16} className="text-green-500" />
                      <span>{p.origin}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Droplets size={16} className="text-green-500" />
                      <span>{p.flavor}</span>
                    </div>
                  </div>

                  {/* Price + Action */}
                  <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                    <div>
                      <span className="text-3xl font-bold text-gray-900">₹{p.price}</span>
                      <span className="text-gray-500 text-sm ml-1 font-medium">{p.unit}</span>
                    </div>
                    <button 
                      onClick={() => addToCart(p)}
                      className="group flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-[0_10px_20px_rgba(22,163,74,0.2)]"
                    >
                      <ShoppingBag size={18} />
                      <span className="text-sm">ADD</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
