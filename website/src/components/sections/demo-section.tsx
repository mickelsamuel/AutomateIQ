"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Bot, MessageSquare, Globe, Calendar, BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/shared/section-wrapper";
import { fadeUp } from "@/lib/animations";

const messages = [
  { role: "ai" as const, text: "Thank you for calling Montreal Dental Clinic! How can I help you today?" },
  { role: "user" as const, text: "Hi, I'd like to book a cleaning appointment for next week." },
  { role: "ai" as const, text: "Of course! I have availability on Tuesday at 10 AM or Thursday at 2 PM. Which works better for you?" },
  { role: "user" as const, text: "Tuesday at 10 works perfectly." },
  { role: "ai" as const, text: "Great! I've booked you for Tuesday, January 14th at 10:00 AM with Dr. Tremblay. You'll receive a confirmation text shortly. Is there anything else I can help with?" },
];

const highlights = [
  { icon: MessageSquare, text: "Natural language understanding" },
  { icon: Globe, text: "Bilingual: English & French" },
  { icon: Calendar, text: "Real-time calendar integration" },
  { icon: BarChart3, text: "Full call analytics & transcripts" },
];

export function DemoSection() {
  const [activeMessage, setActiveMessage] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!inView) return;
    setActiveMessage(0);
  }, [inView]);

  useEffect(() => {
    if (!inView || activeMessage >= messages.length) return;
    const timer = setTimeout(
      () => setActiveMessage((prev) => prev + 1),
      activeMessage === 0 ? 800 : 1800
    );
    return () => clearTimeout(timer);
  }, [inView, activeMessage]);

  return (
    <Section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div variants={fadeUp}>
            <Badge
              variant="outline"
              className="mb-4 px-3 py-1 text-xs border-indigo-500/30 text-indigo-300 bg-indigo-500/[0.06] rounded-full"
            >
              See It Live
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Your customers won&apos;t know{" "}
              <span className="gradient-text">it&apos;s AI</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Natural conversations that sound human. Our AI handles complex scheduling,
              answers detailed questions, and even speaks French — all in real-time.
            </p>

            <div className="space-y-4">
              {highlights.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-indigo-400" />
                  </div>
                  <span className="text-sm text-gray-300">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUp} ref={ref}>
            <div className="relative">
              <div className="absolute -inset-4 bg-indigo-500/[0.06] rounded-3xl blur-xl" />
              <div className="relative bg-[#0a0f1c] border border-white/[0.08] rounded-2xl overflow-hidden shadow-2xl shadow-black/40">
                <div className="flex items-center gap-3 px-5 py-4 border-b border-white/[0.06] bg-white/[0.02]">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">AI Receptionist</p>
                    <p className="text-[11px] text-emerald-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                      Active now
                    </p>
                  </div>
                </div>
                <div className="p-4 space-y-3 min-h-[320px]">
                  {messages.slice(0, activeMessage).map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                          msg.role === "user"
                            ? "bg-indigo-600 text-white rounded-br-md"
                            : "bg-white/[0.06] text-gray-200 rounded-bl-md border border-white/[0.04]"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </motion.div>
                  ))}
                  {activeMessage < messages.length && activeMessage > 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex justify-start"
                    >
                      <div className="bg-white/[0.06] rounded-2xl rounded-bl-md px-4 py-3 border border-white/[0.04]">
                        <div className="flex gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: "0ms" }} />
                          <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: "150ms" }} />
                          <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: "300ms" }} />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
