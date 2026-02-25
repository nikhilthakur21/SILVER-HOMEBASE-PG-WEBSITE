"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Pallavi Kurhe",
    date: "2 months ago",
    content:
      "Very good PG in pimple saudagar, I stayed 3.5years, comfortable they take care Of everything like Cleaning, security,parking, canteen.One of the best PG in vicinity. For Girls very Safe PG.Datta bhau is always helpful and patient.Highly recommend.",
    avatar: "P",
  },
  {
    name: "Riya More",
    date: "1 month ago",
    content:
      "I have been staying in this hostel for the past 1.3 years, and my experience has been very good overall. The environment feels safe and comfortable, and it truly feels like a second home. Management is supportive, and the staff is helpful whenever needed. Cleanliness and basic facilities are well maintained. I would definitely recommend this hostel to anyone looking for a long-term, peaceful stay.",
    avatar: "R",
  },
  {
    name: "Swarali Kasar",
    date: "3 weeks ago",
    content:
      "Highly recommended PG for girls! It offers excellent security, ensuring a very safe environment. The rooms are spacious and well-maintained, providing a comfortable living space. The staff is friendly and always ready to assist, making it a welcoming place to stay. Additionally, the location is convenient with easy access to nearby amenities. Overall, it's a great choice",
    avatar: "S",
  },
  {
    name: "Sakshi Londhe",
    date: "5 days ago",
    content:
      "• Highly Recommended.• Good Location.• One of the best PG for girls in locality.• Clean, Hygienic and Spacious Rooms.• Very Safe and Secure Premises.",
    avatar: "S",
  },
  {
    name: "Samruddhi Shelar",
    date: "4 months ago",
    content:
      "No Doubt Just Go for it Very very Safe and Preferred for girls .Already lived for almost 2 Long Years .",
    avatar: "S",
  },
];

const duplicatedReviews = [...reviews, ...reviews];

export default function GoogleReviewMarquee() {
  return (
    <section className="py-5 bg-zinc-50 overflow-hidden font-sans">
      <div className="mx-auto max-w-7xl px-6 mb-12 flex flex-col items-center text-center">
        <div className="flex items-center gap-2 mb-4">
          <span className="px-3 py-1 bg-white border border-zinc-200 rounded-full text-[10px] font-bold text-zinc-500 uppercase tracking-widest shadow-sm">
            Live Google Feed
          </span>
        </div>
        <h2 className="text-3xl lg:text-4xl font-bold font-sans text-zinc-700">
          What Our Residents Say
        </h2>
      </div>

      {/* Infinite Moving Container */}
      <div className="relative flex overflow-x-hidden group">
        <motion.div
          className="flex whitespace-nowrap"
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            ease: "linear",
            duration: 20, // Adjust speed here
            repeat: Infinity,
          }}
        >
          {duplicatedReviews.map((review, index) => (
            <div
              key={index}
              className="inline-block w-[350px] mx-4 bg-white rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-zinc-100"
            >
              {/* Google Review Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600 font-bold text-sm border border-zinc-200">
                    {review.avatar}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-zinc-900 leading-none mb-1">
                      {review.name}
                    </h4>
                    <p className="text-[11px] text-zinc-400 font-medium">
                      {review.date}
                    </p>
                  </div>
                </div>
                {/* Google "G" Icon Aesthetic */}
                <div className="w-5 h-5">
                  <svg viewBox="0 0 24 24" className="w-full h-full">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                </div>
              </div>

              {/* Verified Star Rating */}
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-sm text-zinc-600 leading-relaxed whitespace-normal line-clamp-3">
                {review.content}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Shadow Fades for Smooth Edge */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-zinc-50 to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-zinc-50 to-transparent pointer-events-none" />
      </div>

      <div className="mt-12 text-center">
        <a
          href="https://www.google.com/maps/place/Silver+Homebase+Executive"
          className="text-xs font-bold text-purple-600 hover:text-purple-700 transition-colors underline underline-offset-4"
        >
          View all 200+ Google Reviews
        </a>
      </div>
    </section>
  );
}
