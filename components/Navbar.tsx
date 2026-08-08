"use client";
import { useState, useEffect } from "react";
import { ShoppingCart, Menu, X, Leaf } from "lucide-react";
import { motion } from "framer-motion";

import { useCart } from "@/context/CartContext";
import CartDrawer from "./CartDrawer";

export default function Navbar() {
  const { totalItems } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const navLinks = [
    { name: "HOME", href: "#home" },
    { name: "PRODUCE", href: "#shop" },
    { name: "THE FARM", href: "#ourorchards" },
    { name: "RECIPES", href: "#recipes" },
    { name: "CONTACT", href: "#contact" },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50">
        {/* Top Banner - Earthy Green */}
        <div className="w-full bg-gradient-to-r from-green-800 to-green-700 text-white text-center py-2.5 text-sm font-bold tracking-widest">
          EXPERIENCE THE PURE HARVEST OF OUR INTEGRATED MINI-FARM
        </div>

        {/* Main Navbar */}
        <motion.div 
          initial={{ y: 0 }}
          animate={{ y: scrolled ? -5 : 0 }}
          transition={{ duration: 0.3 }}
          className={`transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-xl py-2' : 'bg-white py-4'}`}
        >
          <div className="mx-auto px-4 md:px-8 max-w-7xl">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <div className="flex items-center gap-3 cursor-pointer group">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl bg-gradient-to-br from-green-500 to-yellow-500 shadow-lg group-hover:rotate-12 transition-transform duration-300">
                  🌱
                </div>
                <div className="flex flex-col">
                  <h1 className="text-2xl font-black leading-none tracking-tighter">
                    <span className="text-green-700">GOLDEN</span>
                    <span className="text-yellow-600">HARVEST</span>
                  </h1>
                  <span className="text-[10px] font-bold text-gray-400 tracking-[0.2em] uppercase">Integrated Farm</span>
                </div>
              </div>

              {/* Desktop nav */}
              <div className="hidden md:flex items-center gap-10">
                {navLinks.map(l => (
                  <a key={l.name} href={l.href}
                    className="text-xs font-black text-gray-600 hover:text-green-600 tracking-widest transition-colors duration-200">
                    {l.name}
                  </a>
                ))}
              </div>

              {/* CTA */}
              <div className="hidden md:flex items-center gap-4">
                <button 
                  onClick={() => setCartOpen(true)}
                  className="relative group flex items-center gap-3 px-8 py-3 rounded-2xl text-sm font-bold text-white bg-gray-900 hover:bg-black transition-all hover:scale-105 active:scale-95 shadow-xl shadow-gray-200"
                >
                  <ShoppingCart size={18} className="group-hover:rotate-[-12deg] transition-transform" />
                  CART
                  {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-green-500 text-white text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                      {totalItems}
                    </span>
                  )}
                </button>
              </div>

              {/* Mobile menu btn */}
              <button className="md:hidden p-2 text-gray-800" onClick={() => setOpen(!open)}>
                {open ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>

            {/* Mobile menu */}
            {open && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden pb-8 border-t border-gray-100 pt-6 flex flex-col gap-6"
              >
                {navLinks.map(l => (
                  <a key={l.name} href={l.href} onClick={() => setOpen(false)}
                    className="text-lg font-bold text-gray-800 hover:text-green-600 transition-colors">
                    {l.name}
                  </a>
                ))}
                <button 
                  onClick={() => { setOpen(false); setCartOpen(true); }}
                  className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl text-lg font-bold text-white bg-green-600 shadow-lg shadow-green-100"
                >
                  <ShoppingCart size={22} /> OPEN CART ({totalItems})
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </nav>

      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
