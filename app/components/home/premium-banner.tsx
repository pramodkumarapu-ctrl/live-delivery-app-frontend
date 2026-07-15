
"use client";

import { useState } from "react";
import { Crown, Check, ArrowRight, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function PremiumBanner() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");

  // Multi-tier structural pricing configurations
  const pricing = {
    monthly: { price: 149, period: "mo" },
    annual: { price: 99, period: "mo", savings: "Save 33%" },
  };

  const premiumFeatures = [
    "Free Delivery On All Orders",
    "Extra 15% Stackable Discounts",
    "24/7 Priority Support VIP Routing",
    "Exclusive Weekly Member Deals",
    "Unrestricted Premium Stores Access",
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Structural Ambient Background Accents */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-amber-100/20 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-tl from-indigo-50/30 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-neutral-50/70 border border-neutral-200/60 backdrop-blur-md p-8 md:p-14 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.04)]">
          
          <div className="flex flex-col lg:flex-row justify-between gap-12 lg:items-start">
            
            {/* Core Info Block */}
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[2px] bg-amber-50 text-amber-700 border border-amber-100">
                <Crown size={12} className="fill-amber-600/20" />
                Tier Upgrade Available
              </span>

              <h2 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight mt-5 leading-tight">
                Unlock Elite <br />
                <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-indigo-600 bg-clip-text text-transparent">
                  Premium Privileges
                </span>
              </h2>

              <p className="mt-4 text-gray-500 font-medium text-base md:text-lg leading-relaxed">
                Upgrade your status today to enjoy unrestricted zero-dollar delivery configurations and elevated reward matrices across all ecosystem orders.
              </p>

              {/* Dynamic Billing Switcher Engine */}
              <div className="inline-flex items-center gap-1 bg-white border border-neutral-200 p-1.5 rounded-2xl mt-8 shadow-3xs">
                <button
                  onClick={() => setBillingCycle("monthly")}
                  className={`relative px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                    billingCycle === "monthly" ? "text-gray-900 shadow-3xs border border-neutral-100 bg-neutral-50" : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setBillingCycle("annual")}
                  className={`relative px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                    billingCycle === "annual" ? "text-gray-900 shadow-3xs border border-neutral-100 bg-neutral-50" : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  Annual
                  <span className="text-[9px] bg-emerald-500 text-white px-1.5 py-0.5 rounded-md font-extrabold normal-case">
                    -33%
                  </span>
                </button>
              </div>
            </div>

            {/* Feature Badges Grid System */}
            <div className="w-full lg:max-w-md space-y-3.5 bg-white border border-neutral-200/60 p-6 md:p-8 rounded-3xl shadow-[0_10px_30px_-15px_rgba(0,0,0,0.03)]">
              <span className="text-[10px] font-extrabold uppercase text-gray-400 tracking-widest block mb-1">
                Included Club Perks
              </span>
              
              {premiumFeatures.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3.5 py-1"
                >
                  <div className="w-6 h-6 rounded-lg bg-neutral-900 flex items-center justify-center text-white shrink-0 shadow-sm">
                    <Check size={13} strokeWidth={3} />
                  </div>
                  <span className="text-sm font-bold text-gray-700 tracking-tight">{feature}</span>
                </div>
              ))}
            </div>

          </div>

          {/* Action Trigger Hub Footnote */}
          <div className="mt-12 pt-8 border-t border-neutral-200/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              {/* Dynamic Animated Counter Section */}
              <div className="h-14 flex items-baseline gap-1">
                <span className="text-4xl font-black text-gray-900 tracking-tight">
                  ₹{pricing[billingCycle].price}
                </span>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  / {pricing[billingCycle].period}
                </span>
              </div>
              
              <AnimatePresence mode="wait">
                {billingCycle === "annual" && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100"
                  >
                    Billed annually (Best Value)
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button className="group px-8 py-4 bg-gray-900 hover:bg-black text-white rounded-full font-bold text-sm flex items-center gap-2 shadow-sm transition-all duration-300 transform active:scale-95 w-full sm:w-auto justify-center">
              Join Club Premium
              <ArrowRight size={16} className="transform transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}