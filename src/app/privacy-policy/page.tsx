"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Shield, ArrowLeft } from "lucide-react";

const sections = [
  {
    title: "Information We Collect",
    content: [
      "Personal identification information such as your name, email address, and phone number when you fill out our contact or inquiry form.",
      "Visit scheduling details including preferred date of visit and room type preferences.",
      "Device and usage information such as IP address, browser type, and pages visited on our website for analytics purposes.",
      "Communication records when you contact us via email, phone, or WhatsApp.",
    ],
  },
  {
    title: "How We Use Your Information",
    content: [
      "To respond to your inquiries and schedule property visits.",
      "To process and confirm room bookings at Silver Homebase PG.",
      "To send you updates about availability, offers, and important notices related to your stay.",
      "To improve our website and services based on user feedback and behavior.",
      "To comply with legal obligations under applicable Indian laws.",
    ],
  },
  {
    title: "Data Sharing & Disclosure",
    content: [
      "We do not sell, trade, or rent your personal information to any third parties.",
      "We may share your information with trusted service providers who assist us in operating our website or conducting our business, provided they agree to keep your information confidential.",
      "We may disclose your information if required by law or to protect the rights, property, or safety of Silver Homebase PG, our residents, or others.",
    ],
  },
  {
    title: "Data Security",
    content: [
      "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.",
      "All form submissions on our website are transmitted securely.",
      "However, no method of transmission over the internet is 100% secure. While we strive to protect your personal data, we cannot guarantee its absolute security.",
    ],
  },
  {
    title: "Cookies & Tracking",
    content: [
      "Our website may use cookies to enhance your browsing experience. Cookies are small files stored on your device that help us understand how you use our site.",
      "You can choose to disable cookies through your browser settings. However, some features of our website may not function properly if cookies are disabled.",
      "We use Google Analytics to understand website traffic. This service may collect anonymized data about your visit.",
    ],
  },
  {
    title: "Your Rights",
    content: [
      "You have the right to access, correct, or delete any personal information we hold about you.",
      "You may opt out of receiving marketing communications from us at any time by contacting us directly.",
      "You may request that we stop processing your personal data by sending a written request to our email address.",
      "To exercise any of these rights, please contact us at info@silverpg.in.",
    ],
  },
  {
    title: "Third-Party Links",
    content: [
      "Our website may contain links to third-party websites such as Google Maps. We are not responsible for the privacy practices or content of those websites.",
      "We encourage you to read the privacy policy of any third-party website you visit through links on our site.",
    ],
  },
  {
    title: "Children's Privacy",
    content: [
      "Our services are intended for adults (18 years and above). We do not knowingly collect personal information from individuals under the age of 18.",
      "If we become aware that a minor has submitted personal information to us, we will delete it promptly.",
    ],
  },
  {
    title: "Changes to This Policy",
    content: [
      "We reserve the right to update this Privacy Policy at any time. Changes will be posted on this page with an updated revision date.",
      "We encourage you to review this policy periodically. Continued use of our website after any changes constitutes your acceptance of the updated policy.",
    ],
  },
  {
    title: "Contact Us",
    content: [
      "If you have any questions, concerns, or requests regarding this Privacy Policy, please contact us:",
      "📧 Email: info@silverpg.in",
      "📞 Phone: +91 98765 43210",
      "📍 Address: 123, Silver Lane, Kothrud, Pune, Maharashtra – 411038",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#FAF9F6]">

      {/* Hero Header */}
      <section className="relative pt-36 pb-16 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(109,40,217,1) 1px, transparent 1px)`,
            backgroundSize: "36px 36px",
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-purple-100/40 rounded-full blur-[100px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-3xl px-6 text-center"
        >
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-purple-50 border border-purple-100 text-purple-600 mb-6 mx-auto">
            <Shield size={26} strokeWidth={1.8} />
          </div>

          <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-purple-500 mb-3">
            Legal
          </p>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-[#1a0b2e] leading-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-sm text-zinc-400 font-medium leading-relaxed max-w-xl mx-auto">
            Your privacy matters to us. This policy explains how Silver Homebase PG collects, uses, and protects your personal information.
          </p>
          <p className="mt-4 text-xs text-zinc-300 font-medium">
            Last updated: February 25, 2026
          </p>
        </motion.div>
      </section>

      {/* Content */}
      <section className="pb-28 mx-auto max-w-3xl px-6">

        {/* Intro Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="bg-purple-50 border border-purple-100 rounded-2xl p-6 mb-10"
        >
          <p className="text-sm text-purple-700 font-medium leading-relaxed">
            By using the Silver Homebase PG website or submitting your information through our contact forms, you agree to the terms of this Privacy Policy. Please read it carefully before using our services.
          </p>
        </motion.div>

        {/* Sections */}
        <div className="flex flex-col gap-8">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.05,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              viewport={{ once: true, margin: "-60px" }}
              className="bg-white rounded-2xl p-7 border border-purple-50 shadow-[0_2px_16px_rgba(0,0,0,0.04)] hover:border-purple-100 transition-colors duration-300"
            >
              {/* Section number + title */}
              <div className="flex items-start gap-4 mb-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-purple-50 border border-purple-100 flex items-center justify-center text-xs font-black text-purple-600">
                  {index + 1}
                </span>
                <h2 className="text-lg font-display font-bold text-[#1a0b2e] leading-snug pt-1">
                  {section.title}
                </h2>
              </div>

              {/* Content list */}
              <ul className="flex flex-col gap-2.5 pl-12">
                {section.content.map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-500 font-medium leading-relaxed">
                    <span className="mt-2 w-1 h-1 rounded-full bg-purple-400 flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Back to Home */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-purple-100"
        >
          <p className="text-xs text-zinc-400 font-medium text-center sm:text-left">
            © {new Date().getFullYear()} Silver Homebase PG, Pune. All rights reserved.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-purple-600 hover:text-purple-800 transition-colors"
          >
            <ArrowLeft size={15} />
            Back to Home
          </Link>
        </motion.div>
      </section>
    </main>
  );
}