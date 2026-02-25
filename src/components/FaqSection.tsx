"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question:
      "How is Silver Homebase different from other coliving spaces in Pune?",
    answer:
      "Silver Homebase offers a premium coliving experience with fully furnished modern rooms, high-speed WiFi, 24/7 security, daily housekeeping, healthy meals, and a vibrant community environment. We focus on comfort, safety, and a tech-enabled lifestyle in prime Pune locations.",
  },
  {
    question:
      "What types of PG accommodations does Silver Homebase offer in Pune?",
    answer:
      "We offer single, double, and shared occupancy rooms designed for students and working professionals. All rooms are fully furnished with beds, wardrobes, study areas, and attached or common washrooms depending on the category.",
  },
  {
    question: "Can I visit the room before renting it?",
    answer:
      "Yes, absolutely. We encourage property visits so you can experience the space personally before confirming your booking. Simply schedule a visit with our team.",
  },
  {
    question: "Are there any charges for scheduling visits?",
    answer:
      "No, property visits are completely free. There are no hidden charges for scheduling or viewing a room at Silver Homebase.",
  },
  {
    question: "What is the checkout process at Silver Homebase?",
    answer:
      "You need to inform us in advance as per the notice period mentioned in your agreement. After inspection and clearance of dues, the checkout is completed and your refund is initiated.",
  },
  {
    question: "What are the best areas for PGs and coliving spaces in Pune?",
    answer:
      "Popular areas in Pune for PG and coliving include Hinjewadi, Wakad, Baner, Kharadi, and Viman Nagar due to proximity to IT hubs, colleges, and business parks. Silver Homebase is strategically located for easy connectivity and convenience.",
  },
];

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="relative py-10 bg-gray-100 text-gray-900">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.4em] text-purple-500 mb-4">
            Support
          </p>
          <h2 className="text-3xl md:text-4xl font-sans font-bold">
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl shadow-sm"
              >
                {/* Question */}
                <button
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="text-base md:text-lg font-semibold">
                    {faq.question}
                  </span>

                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ChevronDown className="text-gray-600" />
                  </motion.div>
                </button>

                {/* Animated Answer */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-5 pb-5 text-gray-600 leading-relaxed"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
