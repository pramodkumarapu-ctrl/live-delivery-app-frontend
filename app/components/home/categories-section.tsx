
"use client";

import {
  UtensilsCrossed,
  ShoppingBasket,
  Pill,
  Apple,
  Coffee,
  Beef,
  IceCream,
  Fish,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

import { motion } from "framer-motion";

const categories = [
  {
    title: "Food",
    icon: UtensilsCrossed,
    color: "from-orange-400 via-pink-500 to-red-500",
  },
  {
    title: "Groceries",
    icon: ShoppingBasket,
    color: "from-emerald-400 via-teal-500 to-cyan-600",
  },
  {
    title: "Medicines",
    icon: Pill,
    color: "from-blue-500 via-indigo-500 to-violet-600",
  },
  {
    title: "Fruits",
    icon: Apple,
    color: "from-amber-400 via-orange-500 to-amber-600",
  },
  {
    title: "Bakery",
    icon: Coffee,
    color: "from-amber-700 via-yellow-600 to-amber-800",
  },
  {
    title: "Meat",
    icon: Beef,
    color: "from-rose-500 via-red-600 to-purple-700",
  },
  {
    title: "Desserts",
    icon: IceCream,
    color: "from-pink-400 via-fuchsia-500 to-rose-500",
  },
  {
    title: "Sea Food",
    icon: Fish,
    color: "from-cyan-400 via-blue-500 to-indigo-600",
  },
];

export default function CategoriesSection() {
  
  // Dynamic Click Handler
  const handleCategoryClick = (categoryTitle: string) => {
    alert(`Navigating to ${categoryTitle} category...`);
    // If using Next.js App Router, you can do: router.push(`/categories/${categoryTitle.toLowerCase()}`)
  };

  return (
    <section className="w-full py-24 bg-white relative overflow-hidden">
      {/* Subtle Background Decorative Mesh Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-tr from-orange-100/30 to-rose-100/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-br from-blue-100/30 to-emerald-100/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-16">
          <div>
            <span className="inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[2px] bg-orange-50 text-orange-600 border border-orange-100">
              Browse Categories
            </span>

            <h2 className="mt-4 text-4xl md:text-5xl font-black tracking-tight text-gray-900">
              Shop by Category
            </h2>

            <p className="mt-3 text-gray-500 max-w-2xl text-base md:text-lg font-medium leading-relaxed">
              Order food, groceries, medicines and more from trusted local stores delivered straight to your doorstep.
            </p>
          </div>

          <button className="group self-start md:self-auto flex items-center gap-2 px-6 py-3.5 rounded-full bg-gray-900 text-white font-semibold shadow-md hover:bg-gray-800 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300">
            View All
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1.5"
            />
          </button>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-8 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.04,
                  duration: 0.5,
                  ease: "easeOut",
                }}
                onClick={() => handleCategoryClick(category.title)}
                className="
                  group 
                  relative 
                  overflow-hidden 
                  rounded-3xl 
                  bg-white/80
                  backdrop-blur-sm
                  border 
                  border-gray-100 
                  p-6 
                  flex 
                  flex-col 
                  items-center 
                  justify-center 
                  cursor-pointer 
                  transition-all 
                  duration-500 
                  shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]
                  hover:-translate-y-3 
                  hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.12)]
                  hover:border-transparent
                "
              >
                {/* Dynamic Background Glow Layer on Card Hover */}
                <div
                  className={`
                    absolute 
                    inset-0 
                    opacity-0 
                    group-hover:opacity-[0.04] 
                    transition-opacity 
                    duration-500 
                    bg-gradient-to-br 
                    ${category.color}
                  `}
                />

                {/* Animated Radial Outer Circle Accent */}
                <div className="absolute inset-0 border-2 border-transparent rounded-3xl group-hover:border-gray-50 transition-colors duration-500 pointer-events-none" />

                {/* Card Icon Wrapper */}
                <div
                  className={`
                    relative 
                    w-20 
                    h-20 
                    rounded-2xl 
                    bg-gradient-to-tr 
                    ${category.color} 
                    flex 
                    items-center 
                    justify-center 
                    text-white 
                    shadow-lg
                    shadow-black/10
                    transition-all 
                    duration-500 
                    group-hover:scale-110 
                    group-hover:rotate-6
                    group-hover:shadow-xl
                  `}
                >
                  <Icon size={32} strokeWidth={2.2} />
                </div>

                {/* Title */}
                <h3 className="relative mt-5 font-bold text-gray-900 text-base text-center tracking-tight transition-colors duration-300 group-hover:text-black">
                  {category.title}
                </h3>

                {/* Dynamic Interactive Subtitle Element */}
                <div className="relative mt-2 flex items-center justify-center gap-0.5 text-xs font-semibold text-gray-400 transition-colors duration-300 group-hover:text-gray-700">
                  <span>Explore</span>
                  <ChevronRight 
                    size={14} 
                    className="transform transition-transform duration-300 group-hover:translate-x-0.5" 
                  />
                </div>

              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}