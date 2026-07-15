
"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { Mail, Phone, ArrowUpRight, CheckCircle } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    // Changed background to a rich off-black/slate color
    <footer className="bg-[#12141c] border-t border-neutral-800/40 overflow-hidden relative text-neutral-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-12 relative">

        {/* Top Operational Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 lg:gap-12 pb-16 border-b border-neutral-800/60">

          {/* Left Column: Navigations & Context */}
          <div>
            {/* Headers are now sharp, high-contrast white with letter-spacing */}
            <h4 className="text-[11px] font-black uppercase text-neutral-200 tracking-[3px] mb-8">
              About Our Ecosystem
            </h4>

            <div className="flex flex-col space-y-4">
              {[
                { label: "Contact Us", path: "/contact" },
                { label: "Track My Orders", path: "/orders" },
                { label: "Frequently Asked Questions", path: "/faq" },
              ].map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className="group flex items-center gap-1 text-sm font-semibold text-neutral-400 hover:text-white transition-colors duration-200 w-fit"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transform translate-y-0.5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-200 text-neutral-500" />
                </Link>
              ))}
            </div>

            {/* Micro Collaborations Unit */}
            <div className="mt-16 bg-neutral-900/50 border border-neutral-800/60 rounded-2xl p-5 max-w-sm">
              <h5 className="text-[10px] font-bold uppercase text-neutral-400 tracking-wider mb-3">
                Authorized Partnerships
              </h5>
              <div className="flex items-center gap-6 text-2xl filter grayscale invert brightness-200 contrast-125 opacity-40 hover:opacity-80 transition-opacity duration-300 select-none">
                <span title="Gourmet Dining Partners">🍔</span>
                <span title="Fresh Organic Produce">🥗</span>
                <span title="Certified Medical Stores">💊</span>
              </div>
            </div>
          </div>

          {/* Center Column: Core Categories Matrix */}
          <div>
            <h4 className="text-[11px] font-black uppercase text-neutral-200 tracking-[3px] mb-8">
              Core Verticals
            </h4>

            <div className="flex flex-col space-y-4">
              {[
                { label: "Food Delivery Hub", path: "/food" },
                { label: "Instant Grocery Grid", path: "/grocery" },
                { label: "Verified Medicines", path: "/medicine" },
                { label: "Exclusive Member Offers", path: "/offers" },
              ].map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className="text-sm font-semibold text-neutral-400 hover:text-white transition-colors duration-200 w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Column: Support & Newsletter Hub */}
          <div className="flex flex-col justify-between">
            <div>
              <h4 className="text-[11px] font-black uppercase text-neutral-200 tracking-[3px] mb-8">
                Customer Care Direct
              </h4>

              <div className="space-y-4 mb-10">
                <a 
                  href="mailto:support@foodie.com" 
                  className="flex items-center gap-3 text-sm font-bold text-neutral-300 hover:text-white transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400">
                    <Mail size={14} />
                  </div>
                  <span>support@foodie.com</span>
                </a>

                <a 
                  href="tel:+919876543210" 
                  className="flex items-center gap-3 text-sm font-bold text-neutral-300 hover:text-white transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400">
                    <Phone size={14} />
                  </div>
                  <span>+91 9876543210</span>
                </a>
              </div>
            </div>

            {/* Premium Pill Newsletter Element */}
            <div>
              <h4 className="text-[10px] font-black uppercase text-neutral-400 tracking-[2px] mb-3">
                Join the Network Newsletter
              </h4>
              <p className="text-xs text-neutral-400 font-medium leading-relaxed mb-4">
                Receive weekly micro-incentives, culinary updates, and system clearances directly.
              </p>

              <form onSubmit={handleSubscribe} className="relative flex items-center bg-neutral-900 border border-neutral-800 rounded-full p-1.5 focus-within:border-neutral-600 focus-within:bg-neutral-950 transition-all duration-300">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter institutional email address"
                  className="w-full bg-transparent text-xs text-neutral-200 font-semibold pl-4 pr-3 py-2 outline-none placeholder:text-neutral-500"
                />

                <button
                  type="submit"
                  disabled={subscribed}
                  className={`px-5 py-2 rounded-full text-xs font-black tracking-wide transition-all duration-300 shrink-0 ${
                    subscribed 
                      ? "bg-emerald-950 text-emerald-400 border border-emerald-800" 
                      : "bg-white hover:bg-neutral-200 text-neutral-950 shadow-xs active:scale-97"
                  }`}
                >
                  {subscribed ? (
                    <span className="flex items-center gap-1.5">
                      <CheckCircle size={12} strokeWidth={3} /> Joined
                    </span>
                  ) : (
                    "Subscribe"
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Metadata */}
        <div className="relative mt-16 pt-8 pb-32 flex flex-col sm:flex-row items-center justify-between gap-6 z-10">
          
          {/* Subtle Regional Context Switcher */}
          <div className="flex items-center gap-2 text-xs font-bold text-neutral-500 select-none order-2 sm:order-1">
            <span>Operational Region:</span>
            <button className="text-neutral-300 hover:underline tracking-wider font-extrabold uppercase">
              India
            </button>
          </div>

          <p className="text-xs font-bold text-neutral-500 order-3 sm:order-2">
            &copy; {new Date().getFullYear()} Foodie Logistics Ecosystem. All rights reserved.
          </p>
        </div>

        {/* Large Massive Watermark Typography - Crystal Clear & Perfectly Cropped */}
        <div className="absolute left-0 right-0 bottom-[-15px] sm:bottom-[-30px] md:bottom-[-55px] lg:bottom-[-75px] pointer-events-none select-none z-0 overflow-hidden leading-none flex justify-center w-full">
          <h1 className="text-[120px] sm:text-[200px] md:text-[280px] lg:text-[360px] font-black text-white/[0.04] tracking-tighter uppercase w-full text-center">
            FOODIE
          </h1>
        </div>

      </div>
    </footer>
  );
}