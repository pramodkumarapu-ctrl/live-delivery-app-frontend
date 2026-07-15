
"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, Clock, MapPin, Bike, ArrowRight, RotateCcw, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const stores = [
  {
    id: 1,
    name: "Foodie Express",
    type: "Restaurant",
    rating: 4.8,
    is_open: true,
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200",
    tags: ["Fast Delivery", "Best Seller"],
    distance: "1.2 km",
    deliveryTime: "15-25 min",
    deliveryFee: "Free",
    highlights: ["Gourmet Burgers", "Artisan Pasta", "Wood-fired Pizza"],
  },
  {
    id: 2,
    name: "Fresh Grocery",
    type: "Groceries",
    rating: 4.7,
    is_open: true,
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200",
    tags: ["Fresh", "Organic"],
    distance: "0.8 km",
    deliveryTime: "20-40 min",
    deliveryFee: "$1.99",
    highlights: ["Farm-Fresh Produce", "Organic Dairy", "Gluten-Free Snacks"],
  },
  {
    id: 3,
    name: "MediCare",
    type: "Medicine",
    rating: 4.9,
    is_open: true,
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=1200",
    tags: ["24/7", "Trusted"],
    distance: "2.5 km",
    deliveryTime: "10-20 min",
    deliveryFee: "Free",
    highlights: ["Prescriptions", "Wellness Items", "First Aid Kits"],
  },
  {
    id: 4,
    name: "Pizza Hub",
    type: "Restaurant",
    rating: 4.6,
    is_open: true,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200",
    tags: ["Hot Deals", "Fast Delivery"],
    distance: "1.9 km",
    deliveryTime: "25-35 min",
    deliveryFee: "$0.99",
    highlights: ["Deep Dish Pizza", "Garlic Knots", "Stuffed Crusts"],
  },
];

export default function FeaturedStores() {
  // Track flipped state per store ID
  const [flippedStoreIds, setFlippedStoreIds] = useState<number[]>([]);

  const handleCardFlip = (id: number, e: React.MouseEvent) => {
    // Stop flipping if the final dynamic redirection button on the back is pressed
    if ((e.target as HTMLElement).closest(".visit-store-btn")) return;

    setFlippedStoreIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleVisitStore = (storeName: string) => {
    alert(`Redirecting dynamically to your specialized portal for: ${storeName}`);
    // Replace with Next.js router setup if desired: router.push(`/store/${id}`)
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Top Mesh Blend Accent */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-orange-100/20 via-rose-100/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex items-end justify-between mb-14">
          <div>
            <span className="inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[2px] bg-orange-50 text-orange-600 border border-orange-100">
              Top Rated
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mt-3">
              Featured Stores
            </h2>
            <p className="mt-2 text-gray-500 font-medium max-w-xl">
              Discover verified local merchants offering fast turnaround options near you.
            </p>
          </div>

          <button className="group hidden md:flex items-center gap-2 px-6 py-3 border border-gray-200 rounded-full text-sm font-bold text-gray-800 bg-white hover:bg-gray-50 hover:border-gray-400 active:scale-95 transition-all duration-300 shadow-sm">
            View All
            <ArrowRight size={16} className="transform transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        {/* Grid Setup */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {stores.map((store, index) => {
            const isFlipped = flippedStoreIds.includes(store.id);

            return (
              <motion.div
                key={store.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                onClick={(e) => handleCardFlip(store.id, e)}
                className="w-full h-[470px] cursor-pointer group [perspective:1200px]"
              >
                {/* 3D Flipper Component */}
                <div
                  className={`relative w-full h-full duration-700 [transform-style:preserve-3d] ${
                    isFlipped ? "[transform:rotateY(180deg)]" : ""
                  }`}
                >
                  
                  {/* --- CARD FRONT SIDE --- */}
                  <div className="absolute inset-0 w-full h-full bg-white border border-gray-100 rounded-[2rem] overflow-hidden flex flex-col justify-between shadow-[0_4px_25px_-5px_rgba(0,0,0,0.04)] group-hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.08)] transition-shadow duration-300 [backface-visibility:hidden]">
                    <div>
                      {/* Image Frame */}
                      <div className="relative h-56 w-full overflow-hidden">
                        <Image
                          src={store.image}
                          alt={store.name}
                          fill
                          sizes="(max-w-7xl) 25vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                        
                        {/* Type Badge */}
                        <div className="absolute top-4 left-4">
                          <span className="bg-white/90 backdrop-blur-md text-gray-900 px-3 py-1.5 rounded-2xl text-xs font-bold shadow-sm">
                            {store.type}
                          </span>
                        </div>

                        {/* Quick Stats Overlay */}
                        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs font-bold">
                          <div className="flex items-center gap-1 bg-black/30 px-2 py-1 rounded-md backdrop-blur-sm">
                            <MapPin size={12} className="text-orange-400" />
                            <span>{store.distance}</span>
                          </div>
                          <div className="flex items-center gap-1 bg-black/30 px-2 py-1 rounded-md backdrop-blur-sm">
                            <Bike size={12} className="text-emerald-400" />
                            <span>{store.deliveryFee} delivery</span>
                          </div>
                        </div>
                      </div>

                      {/* Info Content Section */}
                      <div className="p-5">
                        <div className="flex justify-between items-start gap-2">
                          <h3 className="text-xl font-bold text-gray-900 tracking-tight leading-snug">
                            {store.name}
                          </h3>
                          <div className="flex items-center gap-1 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-xl">
                            <Star size={14} className="fill-amber-400 text-amber-400" />
                            <span className="text-xs font-bold text-amber-800">{store.rating}</span>
                          </div>
                        </div>

                        {/* Realtime Timing Flag */}
                        <div className="flex items-center gap-1.5 mt-3 text-sm font-semibold text-gray-500">
                          <Clock size={15} className="text-gray-400" />
                          <span className={store.is_open ? "text-emerald-600" : "text-rose-500"}>
                            {store.is_open ? `Open Now • ${store.deliveryTime}` : "Closed"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Footer Tags & Prompt */}
                    <div className="px-5 pb-5">
                      <div className="flex gap-1.5 flex-wrap pt-3 border-t border-gray-50">
                        {store.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 text-[11px] font-bold tracking-wide rounded-lg bg-gray-50 border border-gray-100 text-gray-500"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="mt-4 text-center text-xs font-bold text-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        Click card to flip & view highlights
                      </div>
                    </div>
                  </div>


                  {/* --- CARD BACK SIDE --- */}
                  <div className="absolute inset-0 w-full h-full bg-gray-50 border-2 border-dashed border-gray-200 rounded-[2rem] p-6 flex flex-col justify-between shadow-[inset_0_2px_10px_rgba(0,0,0,0.02)] [transform:rotateY(180deg)] [backface-visibility:hidden]">
                    
                    {/* Header Controls on Back */}
                    <div>
                      <div className="flex justify-between items-center pb-4 border-b border-gray-200/60">
                        <div>
                          <span className="text-xs font-bold uppercase text-gray-400 tracking-wider">Store Highlights</span>
                          <h4 className="text-lg font-extrabold text-gray-900">{store.name}</h4>
                        </div>
                        <div className="p-2 bg-white rounded-full border border-gray-200 text-gray-400 hover:text-gray-700 hover:border-gray-300 transition shadow-sm">
                          <RotateCcw size={14} />
                        </div>
                      </div>

                      {/* Display Menu Items / Top Highlights */}
                      <div className="mt-5 space-y-3">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Popular Selections</p>
                        {store.highlights.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-2 bg-white px-3 py-2.5 rounded-xl border border-gray-100 shadow-2xs">
                            <CheckCircle2 size={16} className="text-orange-500 shrink-0" />
                            <span className="text-sm font-medium text-gray-700">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Direct Target Navigation Trigger */}
                    <div>
                      <button
                        onClick={() => handleVisitStore(store.name)}
                        className="visit-store-btn w-full py-3.5 rounded-2xl bg-gray-900 hover:bg-black text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all duration-200 transform active:scale-[0.98]"
                      >
                        Visit Store Page
                        <ArrowRight size={16} />
                      </button>
                      <p className="text-[10px] text-center text-gray-400 font-medium mt-3">
                        Click anywhere else to flip back
                      </p>
                    </div>

                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}