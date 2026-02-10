"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, PlayCircle, Star, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  const { scrollY } = useScroll();
  const orbY = useTransform(scrollY, [0, 600], [0, 120]);
  const textY = useTransform(scrollY, [0, 400], [0, 60]);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-grid bg-grid-fade" />

      <motion.div style={{ y: orbY }} className="absolute inset-0 pointer-events-none">
        <div className="orb-1 absolute top-[15%] left-[15%] w-[500px] h-[500px] rounded-full bg-indigo-600/[0.08] blur-[120px]" />
        <div className="orb-2 absolute top-[25%] right-[10%] w-[400px] h-[400px] rounded-full bg-purple-600/[0.06] blur-[100px]" />
        <div className="orb-3 absolute bottom-[20%] left-[40%] w-[350px] h-[350px] rounded-full bg-fuchsia-600/[0.05] blur-[100px]" />
      </motion.div>

      <motion.div
        style={{ y: textY }}
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8"
        >
          <Badge
            variant="outline"
            className="px-4 py-1.5 text-xs font-medium border-indigo-500/30 text-indigo-300 bg-indigo-500/[0.08] backdrop-blur-sm rounded-full"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-dot mr-2 inline-block" />
            Now serving businesses across Canada
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
        >
          Stop Missing Calls.
          <br />
          <span className="gradient-text">Start Closing Deals.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Our AI receptionist answers every call 24/7, books appointments, and
          qualifies leads — so you never lose another customer. Built for small
          businesses in Montreal and beyond.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button
            asChild
            size="lg"
            className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-full px-8 h-12 text-base shadow-xl shadow-indigo-600/25 hover:shadow-indigo-600/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <a href="#contact">
              <Phone className="w-4 h-4 mr-2" />
              Start Automating Today
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full px-8 h-12 text-base border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-gray-300 hover:text-white transition-all"
          >
            <a href="#how-it-works">
              <PlayCircle className="w-4 h-4 mr-2" />
              See How It Works
            </a>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-sm text-gray-500"
        >
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {[
                "bg-gradient-to-br from-indigo-400 to-indigo-600",
                "bg-gradient-to-br from-purple-400 to-purple-600",
                "bg-gradient-to-br from-fuchsia-400 to-fuchsia-600",
                "bg-gradient-to-br from-blue-400 to-blue-600",
              ].map((bg, i) => (
                <div
                  key={i}
                  className={`w-7 h-7 rounded-full ${bg} border-2 border-[#030712] flex items-center justify-center text-[10px] font-medium text-white`}
                >
                  {["JD", "MK", "AL", "SC"][i]}
                </div>
              ))}
            </div>
            <span className="text-gray-400">Trusted by 50+ businesses</span>
          </div>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            ))}
            <span className="ml-1 text-gray-400">4.9/5 rating</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-gray-400">PIPEDA Compliant</span>
          </div>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#030712] to-transparent" />
    </div>
  );
}
