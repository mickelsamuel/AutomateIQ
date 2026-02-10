"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Shield, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Section } from "@/components/shared/section-wrapper";
import { fadeUp, fadeIn, staggerChild } from "@/lib/animations";

const plans = [
  {
    name: "Starter",
    key: "starter",
    price: "199",
    period: "/month",
    description: "Perfect for small businesses just getting started with AI.",
    features: [
      "AI Receptionist (500 min/mo)",
      "Appointment booking",
      "Call transcripts",
      "Email notifications",
      "Business hours support",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Professional",
    key: "professional",
    price: "499",
    period: "/month",
    description: "For growing businesses that need full automation.",
    features: [
      "Everything in Starter",
      "1,500 minutes/month",
      "Workflow automation (5 flows)",
      "CRM integration",
      "Lead scoring & routing",
      "Priority support",
      "Weekly analytics report",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    key: "enterprise",
    price: "999",
    period: "/month",
    description: "Complete AI transformation for established businesses.",
    features: [
      "Everything in Professional",
      "3,000+ minutes/month",
      "Unlimited workflows",
      "Custom AI agents",
      "API access",
      "Dedicated account manager",
      "Custom integrations",
      "SLA guarantee",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export function Pricing() {
  const [loading, setLoading] = useState<string | null>(null);

  async function handleCheckout(planKey: string) {
    setLoading(planKey);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: planKey }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        console.error("Checkout error:", data.error);
        setLoading(null);
      }
    } catch {
      console.error("Failed to start checkout");
      setLoading(null);
    }
  }

  return (
    <Section id="pricing" className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div variants={fadeUp} className="text-center mb-16">
          <Badge
            variant="outline"
            className="mb-4 px-3 py-1 text-xs border-indigo-500/30 text-indigo-300 bg-indigo-500/[0.06] rounded-full"
          >
            Simple Pricing
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Plans that <span className="gradient-text">pay for themselves</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            One missed call can cost $200-$1,000 in lost revenue. Our AI pays for itself by capturing just a few.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {plans.map((plan, i) => (
            <motion.div key={i} variants={staggerChild}>
              <div className={`relative rounded-2xl overflow-hidden ${plan.popular ? "animated-border" : ""}`}>
                {plan.popular && (
                  <div className="absolute -top-px left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-fuchsia-500 z-10" />
                )}
                <Card className={`relative h-full border-white/[0.06] rounded-2xl ${plan.popular ? "bg-[#0d1225] border-transparent" : "bg-[#0a0f1c]/60"}`}>
                  <CardContent className="p-6 sm:p-8">
                    {plan.popular && (
                      <Badge className="mb-4 bg-indigo-600/20 text-indigo-300 border-indigo-500/30 rounded-full text-[11px]">
                        Most Popular
                      </Badge>
                    )}
                    <h3 className="text-lg font-semibold text-white mb-1">{plan.name}</h3>
                    <p className="text-sm text-gray-500 mb-5">{plan.description}</p>
                    <div className="flex items-baseline gap-1 mb-6">
                      <span className="text-4xl font-bold text-white">${plan.price}</span>
                      <span className="text-gray-500 text-sm">{plan.period}</span>
                    </div>
                    <Button
                      onClick={() => handleCheckout(plan.key)}
                      disabled={loading !== null}
                      className={`w-full rounded-full h-11 text-sm font-medium transition-all ${
                        plan.popular
                          ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40"
                          : "bg-white/[0.06] hover:bg-white/[0.10] text-white border border-white/[0.08]"
                      }`}
                    >
                      {loading === plan.key ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <>
                          {plan.cta}
                          <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                        </>
                      )}
                    </Button>
                    <div className="h-px bg-white/[0.06] my-6" />
                    <ul className="space-y-3">
                      {plan.features.map((feature, j) => (
                        <li key={j} className="flex items-start gap-2.5 text-sm text-gray-300">
                          <Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>
        <motion.p variants={fadeIn} className="text-center text-sm text-gray-500 mt-8">
          <Shield className="w-3.5 h-3.5 inline mr-1.5 text-emerald-400" />
          7-day free trial on all plans. No credit card required to start.
        </motion.p>
      </div>
    </Section>
  );
}
