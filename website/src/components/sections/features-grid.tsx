"use client";

import { motion } from "framer-motion";
import { Sparkles, Globe, Calendar, BarChart3, Shield, MousePointerClick } from "lucide-react";
import { Section } from "@/components/shared/section-wrapper";
import { fadeUp, staggerChild } from "@/lib/animations";

const features = [
  { icon: Sparkles, title: "Natural Voice AI", desc: "Sounds human, not robotic. Advanced speech synthesis with natural pauses and tone." },
  { icon: Globe, title: "Bilingual Support", desc: "Fluent in English and French — perfect for Quebec businesses serving diverse clients." },
  { icon: Calendar, title: "Smart Scheduling", desc: "Integrates with your calendar to check availability and book appointments instantly." },
  { icon: BarChart3, title: "Real-Time Analytics", desc: "Track every call, measure conversion rates, and get weekly performance reports." },
  { icon: Shield, title: "PIPEDA Compliant", desc: "Built with Canadian privacy laws in mind. Your data stays secure and compliant." },
  { icon: MousePointerClick, title: "Zero Effort Setup", desc: "We handle everything. Go live in 48 hours with no technical skills required." },
];

export function FeaturesGrid() {
  return (
    <Section className="relative py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div variants={fadeUp} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Everything you need to{" "}
            <span className="gradient-text">scale with AI</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Enterprise-grade features at small business pricing.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={i}
              variants={staggerChild}
              className="feature-card group p-6 rounded-2xl border border-white/[0.06] bg-[#0a0f1c]/40"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-4 group-hover:bg-indigo-500/20 transition-colors">
                <f.icon className="w-5 h-5 text-indigo-400" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
