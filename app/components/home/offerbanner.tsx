
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, Copy, Check, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function OfferBanner() {
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 34, seconds: 12 });

  // Simulate an active countdown ticking downward for conversion urgency
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 0, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy promo coupon token code: ", err);
    }
  };

  const promoCode = "SUPER70";

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Structural Layer Accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] bg-gradient-to-r from-orange-100/20 via-amber-100/10 to-rose-100/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-neutral-50/60 border border-neutral-100 backdrop-blur-md p-8 md:p-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12 shadow-[0_8px_35px_-10px_rgba(0,0,0,0.02)]">
          
          {/* Main Info Section */}
          <div className="relative z-10 max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[2px] bg-orange-50 text-orange-600 border border-orange-100/80">
                <Sparkles size={12} className="animate-spin [animation-duration:4s]" />
                Limited Time Offer
              </span>

              {/* Dynamic Countdown Display */}
              <div className="flex items-center gap-1 bg-neutral-900 text-white px-3 py-1 rounded-full text-xs font-mono font-bold shadow-sm">
                <Clock size={12} className="text-orange-400" />
                <span>
                  {String(timeLeft.hours).padStart(2, "0")}:
                  {String(timeLeft.minutes).padStart(2, "0")}:
                  {String(timeLeft.seconds).padStart(2, "0")}
                </span>
              </div>
            </div>

            <h2 className="text-gray-900 font-black leading-[1.05] mt-6 text-4xl sm:text-5xl md:text-7xl tracking-tight">
              Get Up To <br />
              <span className="bg-gradient-to-r from-orange-500 via-rose-500 to-red-600 bg-clip-text text-transparent">
                70% OFF
              </span>
            </h2>

            <p className="text-gray-500 mt-6 max-w-xl text-base md:text-lg font-medium leading-relaxed">
              Enjoy premium discounts on food delivery, daily groceries, and prescription medicines. Save instantly on every local purchase completed today.
            </p>

            {/* Interactive Action Hub Buttons */}
            <div className="flex gap-4 mt-8 flex-wrap items-center">
              <Link
                href="/offers"
                className="group px-8 py-4 bg-gray-900 hover:bg-black text-white rounded-full font-bold text-sm flex items-center gap-2 shadow-md hover:shadow-xl transition-all duration-300 transform active:scale-95"
              >
                Claim Offer
                <ArrowRight size={16} className="transform transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/stores"
                className="px-8 py-4 border border-gray-200 bg-white text-gray-700 hover:text-gray-900 hover:border-gray-400 rounded-full font-bold text-sm shadow-2xs transition-all duration-300 transform active:scale-95"
              >
                Explore Stores
              </Link>
            </div>
          </div>

          {/* Interactive Promo Coupon Voucher Widget Section */}
          <div className="relative shrink-0 lg:w-80">
            <div className="bg-white border border-neutral-200/80 p-6 rounded-3xl shadow-[0_10px_30px_-10px_rgba(0,0,0,0.06)] relative flex flex-col items-center text-center">
              
              {/* Left/Right Classic Deco Punchholes */}
              <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white border-r border-neutral-200 rounded-full z-20" />
              <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white border-l border-neutral-200 rounded-full z-20" />

              <span className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Your Exclusive Token</span>
              <span className="text-3xl font-black text-gray-900 mt-1">Voucher</span>

              <div className="w-full border-t border-dashed border-neutral-200 my-4" />

              {/* Actionable Clipboard Frame Area */}
              <button
                onClick={() => handleCopyCode(promoCode)}
                className={`w-full py-4 px-5 rounded-2xl border flex items-center justify-between transition-all duration-300 ${
                  copied
                    ? "bg-emerald-50/60 border-emerald-200 text-emerald-700"
                    : "bg-neutral-50 hover:bg-neutral-100/80 border-neutral-200 text-gray-800"
                }`}
              >
                <div className="flex flex-col items-start">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Use Promo Code</span>
                  <span className="text-lg font-mono font-black tracking-wider uppercase">{promoCode}</span>
                </div>
                
                <div className="p-2 bg-white rounded-xl shadow-2xs border border-neutral-200/40">
                  <AnimatePresence mode="wait">
                    {copied ? (
                      <motion.div
                        key="check"
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.6, opacity: 0 }}
                      >
                        <Check size={16} className="text-emerald-600" strokeWidth={3} />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="copy"
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.6, opacity: 0 }}
                      >
                        <Copy size={16} className="text-gray-500" strokeWidth={2.5} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </button>

              <p className="text-[10px] text-gray-400 font-medium mt-3">
                {copied ? "Copied successfully!" : "Click anywhere on box to copy code"}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}