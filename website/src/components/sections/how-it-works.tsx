"use client";

import { motion } from "framer-motion";
import { Phone, Bot, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/shared/section-wrapper";
import { fadeUp, staggerChild } from "@/lib/animations";

const CAL_URL = process.env.NEXT_PUBLIC_CAL_URL || "#";

const steps = [
  {
    num: "01",
    title: "Book a Demo",
    description: "Schedule a free 15-minute call. We'll learn about your business and show you exactly how our AI handles real calls.",
    icon: Phone,
  },
  {
    num: "02",
    title: "We Build & Configure",
    description: "Our team configures your AI agent with your business info, FAQs, and booking system. Ready in under 48 hours.",
    icon: Bot,
  },
  {
    num: "03",
    title: "Go Live & Grow",
    description: "Your AI receptionist goes live. Every call answered, every lead captured, every appointment booked — automatically.",
    icon: TrendingUp,
  },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 dot-pattern opacity-30" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div variants={fadeUp} className="text-center mb-16">
          <Badge
            variant="outline"
            className="mb-4 px-3 py-1 text-xs border-indigo-500/30 text-indigo-300 bg-indigo-500/[0.06] rounded-full"
          >
            Simple Process
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Live in <span className="gradient-text">48 hours</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Three steps from overwhelmed to automated. No technical skills required.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-px bg-gradient-to-r from-indigo-500/30 via-purple-500/30 to-fuchsia-500/30" />
          {steps.map((step, i) => (
            <motion.div key={i} variants={staggerChild} className="relative text-center">
              <div className="relative inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#0a0f1c] border border-white/[0.08] mb-6">
                <step.icon className="w-6 h-6 text-indigo-400" />
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-indigo-600 text-[10px] font-bold text-white flex items-center justify-center">
                  {step.num}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div variants={fadeUp} className="text-center mt-12">
          <Button asChild size="lg" className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-full px-8 h-12 text-base shadow-xl shadow-indigo-600/25 hover:shadow-indigo-600/40 transition-all">
            <a href={CAL_URL} target="_blank" rel="noopener noreferrer">
              Book Your Free Consultation
            </a>
          </Button>
        </motion.div>
      </div>
    </Section>
  );
}
