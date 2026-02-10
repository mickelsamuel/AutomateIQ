"use client";

import { motion } from "framer-motion";
import { Phone, Clock, TrendingUp, Calendar } from "lucide-react";
import { Section, useCounter } from "@/components/shared/section-wrapper";
import { staggerChild } from "@/lib/animations";

export function StatsBar() {
  const stat1 = useCounter(62, 1800);
  const stat2 = useCounter(24, 1600);
  const stat3 = useCounter(20, 1400);
  const stat4 = useCounter(40, 1800);

  const stats = [
    { ref: stat1.ref, value: stat1.count, suffix: "%", label: "of calls go unanswered", icon: Phone },
    { ref: stat2.ref, value: stat2.count, suffix: "/7", label: "AI availability", icon: Clock },
    { ref: stat3.ref, value: stat3.count, suffix: "h+", label: "saved per week", icon: TrendingUp },
    { ref: stat4.ref, value: stat4.count, suffix: "%", label: "more appointments", icon: Calendar },
  ];

  return (
    <Section className="relative py-20 border-y border-white/[0.04]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div key={i} variants={staggerChild} className="text-center">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-500/10 mb-3">
                <stat.icon className="w-5 h-5 text-indigo-400" />
              </div>
              <div className="text-3xl sm:text-4xl font-bold text-white mb-1">
                <span ref={stat.ref}>{stat.value}</span>
                <span className="text-indigo-400">{stat.suffix}</span>
              </div>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
