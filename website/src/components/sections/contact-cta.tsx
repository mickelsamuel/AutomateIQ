"use client";

import { useActionState } from "react";
import { motion } from "framer-motion";
import { Phone, Sparkles, Send, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Section } from "@/components/shared/section-wrapper";
import { fadeUp } from "@/lib/animations";
import { submitContact, type ContactState } from "@/app/actions/contact";

const CAL_URL = process.env.NEXT_PUBLIC_CAL_URL || "#";

const initialState: ContactState = { success: false };

export function ContactCTA() {
  const [state, formAction, isPending] = useActionState(submitContact, initialState);

  return (
    <Section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-indigo-600/[0.06] blur-[120px]" />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: CTA text */}
          <motion.div variants={fadeUp} className="text-center lg:text-left">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 mb-8 shadow-xl shadow-indigo-600/25">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Ready to never miss
              <br />
              <span className="gradient-text">another call?</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-xl mb-8">
              Join 50+ Canadian businesses that use AutomateIQ to capture every lead,
              book every appointment, and grow on autopilot.
            </p>
            <div className="flex flex-col sm:flex-row items-center lg:items-start gap-4">
              <Button
                asChild
                size="lg"
                className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-full px-8 h-12 text-base shadow-xl shadow-indigo-600/25 hover:shadow-indigo-600/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <a href={CAL_URL} target="_blank" rel="noopener noreferrer">
                  <Phone className="w-4 h-4 mr-2" />
                  Book Your Free Strategy Call
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full px-8 h-12 text-base border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-gray-300 hover:text-white"
              >
                <a href="#pricing">See Our Plans</a>
              </Button>
            </div>
            <p className="text-xs text-gray-600 mt-6">
              Free 15-minute consultation. No commitment required.
            </p>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div variants={fadeUp}>
            <div className="relative">
              <div className="absolute -inset-2 bg-indigo-500/[0.04] rounded-3xl blur-xl" />
              <div className="relative bg-[#0a0f1c] border border-white/[0.08] rounded-2xl p-6 sm:p-8 shadow-2xl shadow-black/40">
                <h3 className="text-lg font-semibold text-white mb-1">Send us a message</h3>
                <p className="text-sm text-gray-500 mb-6">We&apos;ll get back to you within 2 hours.</p>

                {state.success ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
                    <h4 className="text-lg font-semibold text-white mb-2">Message sent!</h4>
                    <p className="text-sm text-gray-400">
                      Thank you for reaching out. We&apos;ll be in touch shortly.
                    </p>
                  </motion.div>
                ) : (
                  <form action={formAction} className="space-y-4">
                    {state.error && (
                      <div className="text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-2">
                        {state.error}
                      </div>
                    )}

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-sm text-gray-300">Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          required
                          placeholder="John Doe"
                          className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-gray-600 focus:border-indigo-500/50 rounded-xl"
                        />
                        {state.fieldErrors?.name && (
                          <p className="text-xs text-red-400">{state.fieldErrors.name[0]}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-sm text-gray-300">Email *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="john@company.com"
                          className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-gray-600 focus:border-indigo-500/50 rounded-xl"
                        />
                        {state.fieldErrors?.email && (
                          <p className="text-xs text-red-400">{state.fieldErrors.email[0]}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-sm text-gray-300">Phone</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          placeholder="(514) 555-0123"
                          className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-gray-600 focus:border-indigo-500/50 rounded-xl"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="company" className="text-sm text-gray-300">Company</Label>
                        <Input
                          id="company"
                          name="company"
                          placeholder="Your Company Inc."
                          className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-gray-600 focus:border-indigo-500/50 rounded-xl"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-sm text-gray-300">Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        rows={4}
                        placeholder="Tell us about your business and what you'd like to automate..."
                        className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-gray-600 focus:border-indigo-500/50 rounded-xl resize-none"
                      />
                      {state.fieldErrors?.message && (
                        <p className="text-xs text-red-400">{state.fieldErrors.message[0]}</p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      disabled={isPending}
                      className="w-full bg-indigo-600 hover:bg-indigo-500 text-white rounded-full h-11 text-sm font-medium shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40 transition-all disabled:opacity-50"
                    >
                      {isPending ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
