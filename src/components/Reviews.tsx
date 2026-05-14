"use client";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useState, useEffect } from "react";

export default function Reviews() {
  const [reviews, setReviews] = useState<any[]>([]);

  useEffect(() => {
    const fetchReviews = async () => {
      const res = await fetch("/api/reviews");
      const result = await res.json();
      if (result.success) setReviews(result.data);
    };
    fetchReviews();
  }, []);

  return (
    <section className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold text-black dark:text-white mb-4 tracking-tight">
          Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">Reviews</span>
        </h2>
        <p className="text-gray-500">Swipe to read what people say about my work</p>
      </div>

      {reviews.length === 0 ? (
        <p className="text-center text-gray-500 italic">No reviews yet. Add from dashboard!</p>
      ) : (
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 px-4 md:px-12 pb-12 pt-4 hide-scrollbar">
          {reviews.map((review) => (
            <div key={review._id} className="snap-center shrink-0 w-[85vw] md:w-[400px]">
              <div className="glass-panel h-full p-8 rounded-[2.5rem] relative group cursor-pointer flex flex-col">
                <Quote size={40} className="absolute top-6 right-6 text-black/5 dark:text-white/5 group-hover:text-blue-500/20 transition-colors" />
                <div className="flex gap-1 mb-6">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} className="fill-yellow-500 text-yellow-500" />)}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-8 italic text-lg leading-relaxed flex-grow">"{review.text}"</p>
                <div className="border-t border-black/10 dark:border-white/10 pt-4 mt-auto">
                  <h4 className="font-bold text-black dark:text-white">{review.clientName}</h4>
                  <p className="text-sm text-gray-500">{review.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}