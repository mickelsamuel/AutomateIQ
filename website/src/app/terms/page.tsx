import type { Metadata } from "next";
import Link from "next/link";
import { Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "AutomateIQ terms of service — the agreement governing use of our AI automation services.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#030712] text-gray-300">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <Link href="/" className="inline-flex items-center gap-2 mb-12 text-gray-500 hover:text-white transition-colors">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Zap className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-sm font-medium">Back to AutomateIQ</span>
        </Link>

        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Terms of Service</h1>
        <p className="text-sm text-gray-500 mb-12">Last updated: February 2026</p>

        <div className="space-y-8 text-sm leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-white mb-3">1. Agreement to Terms</h2>
            <p>
              By accessing or using AutomateIQ&apos;s services, you agree to be bound by these Terms
              of Service. If you do not agree to these terms, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">2. Services</h2>
            <p>
              AutomateIQ provides AI-powered automation services including AI receptionists,
              workflow automation, and custom AI solutions for businesses. Our services are
              provided on a subscription basis as described in our pricing plans.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">3. Free Trial</h2>
            <p>
              All plans include a 7-day free trial. No credit card is required to start your trial.
              If you do not subscribe to a paid plan before the trial ends, your access to the
              service will be suspended.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">4. Billing & Payments</h2>
            <p>
              Paid subscriptions are billed monthly. You authorize us to charge your payment method
              on each billing date. You may cancel your subscription at any time, and cancellation
              will take effect at the end of the current billing period.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">5. Acceptable Use</h2>
            <p className="mb-3">You agree not to use our services to:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>Violate any applicable laws or regulations</li>
              <li>Engage in fraudulent, deceptive, or misleading activities</li>
              <li>Harass, abuse, or harm others</li>
              <li>Transmit malware or other harmful code</li>
              <li>Interfere with the proper functioning of our services</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">6. Intellectual Property</h2>
            <p>
              All content, software, and technology provided by AutomateIQ are owned by or licensed
              to us and are protected by Canadian and international intellectual property laws. You
              may not copy, modify, or distribute our services without prior written consent.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">7. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, AutomateIQ shall not be liable for any
              indirect, incidental, special, consequential, or punitive damages, including loss of
              profits, data, or business opportunities, arising from your use of our services.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">8. Service Level</h2>
            <p>
              We strive to provide 99.9% uptime for our AI services. Enterprise plan subscribers
              receive a formal SLA with defined uptime guarantees and compensation terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">9. Modifications</h2>
            <p>
              We reserve the right to modify these terms at any time. We will notify you of
              significant changes via email or through our website. Continued use of our services
              after changes constitutes acceptance of the updated terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">10. Governing Law</h2>
            <p>
              These terms are governed by the laws of the Province of Quebec and the federal laws
              of Canada applicable therein. Any disputes shall be resolved in the courts of
              Montreal, Quebec.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">11. Contact</h2>
            <p>
              For questions about these terms, contact us at{" "}
              <a href="mailto:contact@automateiq.ca" className="text-indigo-400 hover:text-indigo-300">
                contact@automateiq.ca
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
