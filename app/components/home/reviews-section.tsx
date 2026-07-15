
"use client";

import { useState } from "react";
import { Star, ThumbsUp, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const initialReviews = [
  {
    id: 1,
    name: "Pramod Kumar",
    rating: 5,
    tag: "Food Delivery",
    date: "2 days ago",
    comment: "Super fast delivery and food quality is excellent. The item arrived steaming hot and well-packaged.",
    helpfulCount: 12,
  },
  {
    id: 2,
    name: "Rahul Sharma",
    rating: 5,
    tag: "Groceries",
    date: "1 week ago",
    comment: "Best grocery delivery experience I've had. Produce was fresh, and the delivery executive was polite.",
    helpfulCount: 8,
  },
  {
    id: 3,
    name: "Anjali Singh",
    rating: 4,
    tag: "Medicines",
    date: "2 weeks ago",
    comment: "Medicine delivery was quick and reliable. Prescription verification took less than 5 minutes.",
    helpfulCount: 15,
  },
];

export default function ReviewsSection() {
  const [helpfulVotes, setHelpfulVotes] = useState<{ [key: number]: { count: number; voted: boolean } }>(
    initialReviews.reduce((acc, curr) => ({
      ...acc,
      [curr.id]: { count: curr.helpfulCount, voted: false }
    }), {})
  );

  const handleHelpfulClick = (id: number) => {
    setHelpfulVotes((prev) => {
      const current = prev[id];
      if (current.voted) {
        return {
          ...prev,
          [id]: { count: current.count - 1, voted: false }
        };
      } else {
        return {
          ...prev,
          [id]: { count: current.count + 1, voted: true }
        };
      }
    });
  };

  // Helper helper function to generate cleaner profile avatars
  const getInitials = (name: string) => {
    return name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Structural Minimalist Ambient Glow background layer */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-tr from-neutral-100/40 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header Module */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[2px] bg-neutral-50 text-neutral-500 border border-neutral-200">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mt-4">
            What Our Community Says
          </h2>
          <p className="mt-3 text-gray-500 font-medium">
            Real feedback from verified shoppers enjoying seamless daily essentials across the region.
          </p>
        </div>

        {/* Staggered Grid Container layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {initialReviews.map((review, idx) => {
            const userVote = helpfulVotes[review.id] || { count: review.helpfulCount, voted: false };
            const fullStars = review.rating;
            const emptyStars = 5 - review.rating;

            return (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative bg-white border border-neutral-200/80 rounded-[2rem] p-8 flex flex-col justify-between shadow-[0_4px_25px_-5px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.06)] hover:border-neutral-300/80 transition-all duration-300"
              >
                <div>
                  {/* Avatar identity row header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-neutral-50 border border-neutral-200 flex items-center justify-center font-extrabold text-sm text-gray-700 shadow-3xs tracking-wider">
                        {getInitials(review.name)}
                      </div>
                      <div>
                        <h4 className="font-extrabold text-base text-gray-900 tracking-tight">
                          {review.name}
                        </h4>
                        <div className="flex items-center gap-1.5 mt-0.5 text-emerald-600">
                          <CheckCircle2 size={12} strokeWidth={2.5} />
                          <span className="text-[10px] font-bold uppercase tracking-wider">Verified Order</span>
                        </div>
                      </div>
                    </div>
                    
                    <span className="text-xs font-bold text-gray-400 bg-neutral-50 px-2.5 py-1 rounded-lg border border-neutral-100">
                      {review.tag}
                    </span>
                  </div>

                  {/* Rating Matrix Block */}
                  <div className="flex items-center gap-0.5 mb-4">
                    {[...Array(fullStars)].map((_, i) => (
                      <Star key={`full-${i}`} size={15} className="fill-amber-400 text-amber-400" />
                    ))}
                    {[...Array(emptyStars)].map((_, i) => (
                      <Star key={`empty-${i}`} size={15} className="text-neutral-200" />
                    ))}
                    <span className="text-xs font-black text-gray-900 ml-1.5">{review.rating}.0</span>
                  </div>

                  {/* Comment Core Copy space */}
                  <p className="text-gray-600 text-sm leading-relaxed font-medium">
                    "{review.comment}"
                  </p>
                </div>

                {/* Footer Engagement Controls */}
                <div className="mt-8 pt-5 border-t border-neutral-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-400">{review.date}</span>
                  
                  <button
                    onClick={() => handleHelpfulClick(review.id)}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all active:scale-95 ${
                      userVote.voted
                        ? "bg-neutral-900 border-neutral-900 text-white shadow-xs"
                        : "bg-white border-neutral-200 text-gray-500 hover:text-gray-900 hover:border-neutral-300"
                    }`}
                  >
                    <ThumbsUp size={12} strokeWidth={userVote.voted ? 3 : 2.5} />
                    <span>Helpful ({userVote.count})</span>
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}