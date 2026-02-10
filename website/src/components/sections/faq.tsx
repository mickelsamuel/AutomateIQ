"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/shared/section-wrapper";
import { fadeUp } from "@/lib/animations";

const faqs = [
  {
    q: "Will my customers know they're talking to AI?",
    a: "Our AI uses advanced natural language processing with human-like voice synthesis. Most callers don't realize they're speaking with AI. We can also set up seamless transfers to your team when needed.",
  },
  {
    q: "How long does setup take?",
    a: "Most businesses are live within 48 hours. We handle all the configuration — you just need to provide your business info, FAQs, and calendar access. No technical skills required.",
  },
  {
    q: "What happens if the AI can't answer a question?",
    a: "The AI gracefully handles unknown questions by collecting the caller's contact info and flagging it for your team. It can also transfer calls directly to your staff during business hours.",
  },
  {
    q: "Is this compliant with Canadian privacy laws?",
    a: "Yes. We're fully PIPEDA compliant. All call data is encrypted, stored securely in Canadian data centers, and we never share your data with third parties.",
  },
  {
    q: "Can I try it before committing?",
    a: "Absolutely! Every plan includes a 7-day free trial. We'll set up a demo number you can call yourself to experience exactly what your customers will hear.",
  },
  {
    q: "What's the ROI on this?",
    a: "If you're missing even 5 calls per week and each call is worth $200-1,000 in potential revenue, the AI pays for itself many times over. Our clients see positive ROI within the first 2 weeks.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <Section id="faq" className="relative py-24 sm:py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div variants={fadeUp} className="text-center mb-16">
          <Badge
            variant="outline"
            className="mb-4 px-3 py-1 text-xs border-indigo-500/30 text-indigo-300 bg-indigo-500/[0.06] rounded-full"
          >
            Common Questions
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Frequently asked <span className="gradient-text">questions</span>
          </h2>
        </motion.div>
        <motion.div variants={fadeUp} className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/[0.06] bg-[#0a0f1c]/40 overflow-hidden transition-colors hover:border-white/[0.10]"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left"
                aria-expanded={openIndex === i}
              >
                <span className="text-sm font-medium text-white pr-4">{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-gray-500 shrink-0 transition-transform duration-300 ${
                    openIndex === i ? "rotate-180 text-indigo-400" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-4">
                      <p className="text-sm text-gray-400 leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
