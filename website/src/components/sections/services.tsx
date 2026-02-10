"use client";

import { motion } from "framer-motion";
import { Headphones, Workflow, Brain, Check, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Section } from "@/components/shared/section-wrapper";
import { fadeUp, staggerChild } from "@/lib/animations";

const services = [
  {
    icon: Headphones,
    title: "AI Receptionist",
    description:
      "A virtual receptionist that answers every call instantly, books appointments, and handles FAQs — 24/7, in English and French.",
    features: ["Instant call answering", "Appointment booking", "Bilingual support", "Call transcripts & analytics"],
    gradient: "from-blue-500 to-indigo-600",
    glow: "shadow-blue-500/20",
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    description:
      "Eliminate repetitive tasks with intelligent automation. From lead capture to client onboarding, we automate your entire pipeline.",
    features: ["Lead scoring & routing", "Email automation", "CRM integration", "Custom triggers & actions"],
    gradient: "from-indigo-500 to-purple-600",
    glow: "shadow-indigo-500/20",
  },
  {
    icon: Brain,
    title: "Custom AI Solutions",
    description:
      "Bespoke AI systems designed for your specific business needs. From document processing to predictive analytics.",
    features: ["Custom AI agents", "Data analysis pipelines", "Smart document processing", "Predictive insights"],
    gradient: "from-purple-500 to-fuchsia-600",
    glow: "shadow-purple-500/20",
  },
];

export function Services() {
  return (
    <Section id="services" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div variants={fadeUp} className="text-center mb-16">
          <Badge
            variant="outline"
            className="mb-4 px-3 py-1 text-xs border-indigo-500/30 text-indigo-300 bg-indigo-500/[0.06] rounded-full"
          >
            What We Build
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            AI solutions that{" "}
            <span className="gradient-text">work while you sleep</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From answering phones to automating your entire business workflow — we deploy AI systems that generate real ROI from day one.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div key={i} variants={staggerChild}>
              <Card className="feature-card relative h-full bg-[#0a0f1c]/80 border-white/[0.06] rounded-2xl overflow-hidden group">
                <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${service.gradient} opacity-40`} />
                <CardContent className="p-6 sm:p-8">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 shadow-lg ${service.glow} group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">{service.description}</p>
                  <ul className="space-y-2.5">
                    {service.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-2.5 text-sm text-gray-300">
                        <Check className="w-4 h-4 text-indigo-400 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-6 border-t border-white/[0.06]">
                    <a
                      href="#contact"
                      className="inline-flex items-center text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors group/link"
                    >
                      Learn more
                      <ArrowUpRight className="w-3.5 h-3.5 ml-1 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                    </a>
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
