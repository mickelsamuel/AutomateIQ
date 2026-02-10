"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Section } from "@/components/shared/section-wrapper";
import { fadeUp, staggerChild } from "@/lib/animations";

const testimonials = [
  {
    quote: "We were missing over half our calls. AutomateIQ's AI receptionist changed everything — our bookings went up 40% in the first month alone.",
    name: "Dr. Sophie Tremblay",
    role: "Owner, Clinique Dentaire Montreal",
    initials: "ST",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    quote: "The workflow automation saved our team 25 hours per week. What used to take manual data entry now happens automatically. It's like having an extra employee.",
    name: "Marc Pelletier",
    role: "Managing Partner, Pelletier Law",
    initials: "MP",
    gradient: "from-indigo-500 to-purple-600",
  },
  {
    quote: "I was skeptical about AI answering my clients' calls, but the quality is incredible. My clients often can't tell the difference. Best investment I've made.",
    name: "Jessica Chen",
    role: "Broker, RE/MAX Montreal",
    initials: "JC",
    gradient: "from-purple-500 to-fuchsia-600",
  },
];

export function Testimonials() {
  return (
    <Section className="relative py-24 sm:py-32 border-y border-white/[0.04]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div variants={fadeUp} className="text-center mb-16">
          <Badge
            variant="outline"
            className="mb-4 px-3 py-1 text-xs border-indigo-500/30 text-indigo-300 bg-indigo-500/[0.06] rounded-full"
          >
            Client Results
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Businesses that <span className="gradient-text">never miss a beat</span>
          </h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={staggerChild}>
              <Card className="h-full bg-[#0a0f1c]/60 border-white/[0.06] rounded-2xl">
                <CardContent className="p-6 sm:p-8 flex flex-col h-full">
                  <div className="flex gap-0.5 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed flex-1 mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-xs font-bold text-white`}>
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{t.name}</p>
                      <p className="text-xs text-gray-500">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
