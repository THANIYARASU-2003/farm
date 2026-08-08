"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { CheckCircle, Loader2, AlertCircle, ShoppingBag, User, Phone, Mail, MapPin, MessageSquare, Trash2, FileText } from "lucide-react";
import { useCart } from "@/context/CartContext";
import jsPDF from "jspdf";
import "jspdf-autotable";

const VARIETIES = [
  "Ratnagiri Alphonso — ₹299/kg",
  "Farm Fresh Eggs — ₹90/dozen",
  "A2 Desi Cow Milk — ₹85/liter",
  "Organic Mushrooms — ₹150/250g",
  "Tender Coconut — ₹60/piece",
  "Pure Cow Ghee — ₹1200/liter",
];

const UNITS = ["kg", "dozen", "box (5kg)", "crate (20kg)"];

type Status = "idle" | "loading" | "success" | "error";

export default function OrderForm() {
  const { cart, totalPrice, removeFromCart, clearCart } = useCart();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [form, setForm] = useState({
    name: "", phone: "", email: "", address: "",
    variety: "", quantity: "", unit: "kg", message: "",
  });

  const stagger = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: "easeOut" },
  });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const generatePDF = () => {
    const doc = new jsPDF() as any;
    const isCartOrder = cart.length > 0;
    const orderID = `GH-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    
    // 1. Professional Header
    doc.setFillColor(22, 163, 74); // Green Header
    doc.rect(0, 0, 210, 40, 'F');
    
    doc.setFontSize(24);
    doc.setTextColor(255, 255, 255);
    doc.text("GOLDEN HARVEST FARM", 14, 25);
    
    doc.setFontSize(10);
    doc.text("Premium Integrated Organic Farming", 14, 32);
    
    doc.setFontSize(18);
    doc.text("INVOICE", 196, 25, { align: "right" });
    doc.setFontSize(10);
    doc.text(`#${orderID}`, 196, 32, { align: "right" });

    // 2. Vendor & Customer Details (Split Columns)
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(10);
    
    // Vendor Side
    doc.setFont("helvetica", "bold");
    doc.text("FROM:", 14, 55);
    doc.setFont("helvetica", "normal");
    doc.text("Golden Harvest Farm HQ", 14, 60);
    doc.text("Integrated Agriculture Block-A", 14, 65);
    doc.text("Ratnagiri, Maharashtra, India", 14, 70);
    doc.text("Email: singleking666@gmail.com", 14, 75);

    // Customer Side
    doc.setFont("helvetica", "bold");
    doc.text("BILL TO:", 120, 55);
    doc.setFont("helvetica", "normal");
    doc.text(form.name, 120, 60);
    doc.text(form.phone, 120, 65);
    doc.text(form.email || "N/A", 120, 70);
    doc.text(form.address, 120, 75, { maxWidth: 80 });

    // 3. Order Info Bar
    doc.setFillColor(245, 245, 245);
    doc.rect(14, 90, 182, 10, 'F');
    doc.setFont("helvetica", "bold");
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 18, 96.5);
    doc.text(`Payment Status: PENDING CONFIRMATION`, 192, 96.5, { align: "right" });

    // 4. Products Table
    const tableData = isCartOrder 
      ? cart.map(item => [item.name, `${item.quantity}`, `₹${item.price}`, `₹${item.price * item.quantity}`])
      : [[form.variety.split(" — ")[0], `${form.quantity} ${form.unit}`, "N/A", "TBD"]];

    if (typeof (doc as any).autoTable === 'function') {
      (doc as any).autoTable({
        startY: 105,
        head: [["Product Description", "Qty", "Unit Price", "Total"]],
        body: tableData,
        theme: 'striped',
        headStyles: { fillColor: [22, 163, 74], textColor: [255, 255, 255], fontStyle: 'bold' },
        bodyStyles: { fontSize: 9 },
        columnStyles: {
          3: { halign: 'right', fontStyle: 'bold' }
        }
      });
    }

    // 5. Financial Summary
    const finalY = (doc as any).lastAutoTable?.finalY || 130;
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("SUBTOTAL:", 140, finalY + 15);
    doc.text(`₹${isCartOrder ? totalPrice : "TBD"}`, 196, finalY + 15, { align: "right" });
    
    doc.text("SHIPPING:", 140, finalY + 22);
    doc.text("₹0.00", 196, finalY + 22, { align: "right" });
    
    doc.setFillColor(22, 163, 74);
    doc.rect(138, finalY + 28, 60, 10, 'F');
    doc.setTextColor(255, 255, 255);
    doc.text("GRAND TOTAL:", 142, finalY + 34.5);
    doc.text(`₹${isCartOrder ? totalPrice : "TBD"}`, 194, finalY + 34.5, { align: "right" });

    // 6. Realistic Barcode Representation
    doc.setTextColor(0, 0, 0);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text("SCAN FOR ORDER TRACKING", 14, finalY + 15);
    
    // Simple visual barcode lines
    for (let i = 0; i < 40; i++) {
      const x = 14 + (i * 1.2);
      const width = Math.random() > 0.5 ? 0.8 : 0.4;
      doc.rect(x, finalY + 18, width, 12, 'F');
    }
    doc.text(orderID, 14, finalY + 34);

    // 7. Footer Terms
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text("TERMS & CONDITIONS:", 14, 280);
    doc.text("1. All items are farm-fresh. 2. Please pay upon delivery confirmation. 3. Contact us for any issues within 2 hours.", 14, 284);
    doc.text("THANK YOU FOR SUPPORTING SUSTAINABLE FARMING!", 105, 290, { align: "center" });

    return doc.output("datauristring");
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const isCartOrder = cart.length > 0;
    if (!form.name || !form.phone || !form.address) return;
    if (!isCartOrder && (!form.variety || !form.quantity)) return;

    setStatus("loading");
    
    try {
      const pdfBase64 = generatePDF();

      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          cart: isCartOrder ? cart : null,
          totalPrice: isCartOrder ? totalPrice : null,
          variety: isCartOrder ? "Cart Order" : form.variety.split(" — ")[0],
          pdfBase64: pdfBase64
        }),
      });
      
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        if (isCartOrder) clearCart();
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Failed to place order. Please try again.");
      }
    } catch (err: any) {
      console.error(err);
      setStatus("error");
      setErrorMessage(err.message || "An unexpected error occurred.");
    }
  };

  return (
    <section id="contact" className="relative py-20 px-4 md:px-8 overflow-hidden bg-gradient-to-b from-white to-amber-50">
      <div className="max-w-5xl mx-auto" ref={ref}>
        {/* Wooden Crate Box */}
        <div className="bg-gradient-to-b from-amber-800 to-amber-900 rounded-lg shadow-2xl p-12 border-4 border-amber-950"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect fill='%23654321' width='100' height='100'/%3E%3Cline x1='10' y1='0' x2='10' y2='100' stroke='%23432110' stroke-width='2'/%3E%3Cline x1='30' y1='0' x2='30' y2='100' stroke='%23432110' stroke-width='2'/%3E%3Cline x1='50' y1='0' x2='50' y2='100' stroke='%23432110' stroke-width='2'/%3E%3Cline x1='70' y1='0' x2='70' y2='100' stroke='%23432110' stroke-width='2'/%3E%3Cline x1='90' y1='0' x2='90' y2='100' stroke='%23432110' stroke-width='2'/%3E%3C/svg%3E")`,
          }}
        >
          {/* Header */}
          <div className="text-center mb-10">
            <motion.p
              {...stagger(0.1)}
              className="text-yellow-300 text-xs font-bold tracking-[4px] uppercase mb-4">
              🛒 {cart.length > 0 ? "CHECKOUT YOUR CART" : "PLACE YOUR ORDER"}
            </motion.p>
            <motion.h2
              {...stagger(0.2)}
              className="text-white text-5xl md:text-6xl leading-[0.9] tracking-[-2px] font-bold">
              {cart.length > 0 ? "Complete Your" : "Fresh to Your"}<br />
              <span className="text-yellow-300">{cart.length > 0 ? "Purchase" : "Doorstep"}</span>
            </motion.h2>
          </div>

          {status === "success" ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="bg-green-50 rounded-2xl p-12 text-center border-2 border-green-200">
              <CheckCircle size={56} className="text-green-700 mx-auto mb-5" />
              <h3 className="text-gray-900 text-3xl mb-3 font-bold">Order Received! 🥭</h3>
              <p className="text-gray-700 text-sm max-w-sm mx-auto leading-relaxed">
                An invoice has been sent to your email. We'll contact you on your phone shortly to confirm delivery details.
              </p>
              <button onClick={() => { setStatus("idle"); setForm({ name: "", phone: "", email: "", address: "", variety: "", quantity: "", unit: "kg", message: "" }); }}
                className="mt-8 bg-orange-500 hover:bg-orange-600 px-6 py-2.5 rounded-lg text-sm font-semibold text-white transition-all hover:scale-105 active:scale-95">
                Place Another Order
              </button>
            </motion.div>
          ) : (
            <motion.div {...stagger(0.3)} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Left Side: Cart Summary */}
              {cart.length > 0 && (
                <div className="lg:col-span-1 space-y-4">
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                    <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                      <ShoppingBag size={18} /> Order Summary
                    </h3>
                    <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                      {cart.map((item) => (
                        <div key={item.id} className="flex gap-3 items-center text-white">
                          <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center text-2xl">
                            {item.emoji}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-bold text-sm truncate">{item.name}</p>
                            <p className="text-xs text-yellow-300">{item.quantity}kg x ₹{item.price}</p>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-white/40 hover:text-red-400 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 pt-4 border-t border-white/10">
                      <div className="flex justify-between items-end">
                        <span className="text-white/60 text-xs uppercase font-bold">Total Amount</span>
                        <span className="text-white text-2xl font-bold">₹{totalPrice}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Right Side: Form */}
              <form onSubmit={submit} className={`${cart.length > 0 ? 'lg:col-span-2' : 'lg:col-span-3'} bg-white rounded-2xl p-8 md:p-10 shadow-xl`}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-xs font-semibold text-green-700 uppercase tracking-wider">
                      <User size={11} /> Full Name *
                    </label>
                    <input type="text" required value={form.name} onChange={set("name")}
                      placeholder="Your full name"
                      className="w-full rounded-lg px-4 py-3 text-sm bg-white border border-gray-300 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500" />
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-xs font-semibold text-green-700 uppercase tracking-wider">
                      <Phone size={11} /> Phone Number *
                    </label>
                    <input type="tel" required value={form.phone} onChange={set("phone")}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-lg px-4 py-3 text-sm bg-white border border-gray-300 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500" />
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-xs font-semibold text-green-700 uppercase tracking-wider">
                      <Mail size={11} /> Email * (To receive PDF Invoice)
                    </label>
                    <input type="email" required value={form.email} onChange={set("email")}
                      placeholder="you@example.com"
                      className="w-full rounded-lg px-4 py-3 text-sm bg-white border border-gray-300 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500" />
                  </div>

                  {cart.length === 0 && (
                    <>
                      <div className="space-y-2">
                        <label className="flex items-center gap-2 text-xs font-semibold text-green-700 uppercase tracking-wider">
                          🌾 Product Selection *
                        </label>
                        <select required value={form.variety} onChange={set("variety")}
                          className="w-full rounded-lg px-4 py-3 text-sm bg-white border border-gray-300 transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500">
                          <option value="">Select produce...</option>
                          {VARIETIES.map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="flex items-center gap-2 text-xs font-semibold text-green-700 uppercase tracking-wider">
                          <ShoppingBag size={11} /> Quantity *
                        </label>
                        <div className="flex gap-2">
                          <input type="number" required min="1" value={form.quantity} onChange={set("quantity")}
                            placeholder="e.g. 5"
                            className="flex-1 rounded-lg px-4 py-3 text-sm bg-white border border-gray-300 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500" />
                          <select value={form.unit} onChange={set("unit")}
                            className="w-32 rounded-lg px-3 py-3 text-sm cursor-pointer bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500">
                            {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
                          </select>
                        </div>
                      </div>
                    </>
                  )}

                  <div className="md:col-span-2 space-y-2">
                    <label className="flex items-center gap-2 text-xs font-semibold text-green-700 uppercase tracking-wider">
                      <MapPin size={11} /> Delivery Address *
                    </label>
                    <textarea required rows={3} value={form.address} onChange={set("address")}
                      placeholder="Flat no, Building, Street, City, State, PIN code"
                      className="w-full rounded-lg px-4 py-3 text-sm bg-white border border-gray-300 transition-all duration-200 resize-none focus:outline-none focus:ring-2 focus:ring-orange-500" />
                  </div>

                  <div className="md:col-span-2 space-y-2">
                    <label className="flex items-center gap-2 text-xs font-semibold text-green-700 uppercase tracking-wider">
                      <MessageSquare size={11} /> Special Instructions (optional)
                    </label>
                    <textarea rows={2} value={form.message} onChange={set("message")}
                      placeholder="e.g. Please deliver in the morning..."
                      className="w-full rounded-lg px-4 py-3 text-sm bg-white border border-gray-300 transition-all duration-200 resize-none focus:outline-none focus:ring-2 focus:ring-orange-500" />
                  </div>
                </div>

                {status === "error" && (
                  <div className="mt-4 flex items-center gap-2 text-red-600 text-sm bg-red-50 rounded-lg px-4 py-3 border border-red-200">
                    <AlertCircle size={15} />
                    {errorMessage}
                  </div>
                )}

                <button type="submit" disabled={status === "loading"}
                  className="mt-6 w-full flex items-center justify-center gap-3 py-4 rounded-lg bg-green-600 hover:bg-green-700 text-white font-bold text-lg disabled:opacity-70 disabled:cursor-not-allowed transition-all hover:scale-105 active:scale-95 shadow-xl shadow-green-100">
                  {status === "loading"
                    ? <><Loader2 size={22} className="animate-spin" /> Generating PDF & Sending...</>
                    : <><FileText size={22} /> {cart.length > 0 ? `Confirm Order & Receive PDF (₹${totalPrice})` : "Confirm Order & Receive PDF"}</>}
                </button>
              </form>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
