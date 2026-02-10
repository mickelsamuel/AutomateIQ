import type { Metadata } from "next";
import Link from "next/link";
import { Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "AutomateIQ privacy policy — how we collect, use, and protect your personal information.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#030712] text-gray-300">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <Link href="/" className="inline-flex items-center gap-2 mb-12 text-gray-500 hover:text-white transition-colors">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Zap className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-sm font-medium">Back to AutomateIQ</span>
        </Link>

        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-12">Last updated: February 2026</p>

        <div className="space-y-8 text-sm leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-white mb-3">1. Information We Collect</h2>
            <p className="mb-3">We collect information you provide directly to us, including:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>Name, email address, phone number, and company name when you submit our contact form</li>
              <li>Call recordings and transcripts when you use our AI receptionist services</li>
              <li>Usage data and analytics from your interaction with our services</li>
              <li>Payment and billing information when you subscribe to a plan</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">2. How We Use Your Information</h2>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>To provide, maintain, and improve our AI automation services</li>
              <li>To process transactions and send related information</li>
              <li>To respond to your inquiries and provide customer support</li>
              <li>To send you updates about our services (you can opt out at any time)</li>
              <li>To comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">3. Data Storage & Security</h2>
            <p>
              All data is stored securely using industry-standard encryption. We use Canadian data
              centers wherever possible to ensure your data remains within Canada. We implement
              technical and organizational measures to protect your personal information against
              unauthorized access, alteration, or destruction.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">4. PIPEDA Compliance</h2>
            <p>
              We comply with the Personal Information Protection and Electronic Documents Act
              (PIPEDA) and applicable provincial privacy legislation. You have the right to access,
              correct, and request deletion of your personal information at any time.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">5. Third-Party Services</h2>
            <p>
              We may use third-party services (such as payment processors, analytics tools, and
              cloud hosting providers) that collect and process data on our behalf. These services
              are bound by their own privacy policies and are contractually obligated to protect your
              data.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">6. Data Retention</h2>
            <p>
              We retain your personal information only for as long as necessary to fulfill the
              purposes described in this policy, or as required by law. Call recordings and
              transcripts are retained for 90 days unless you request earlier deletion.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">7. Your Rights</h2>
            <p className="mb-3">Under PIPEDA and applicable laws, you have the right to:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400">
              <li>Access your personal information we hold</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your personal information</li>
              <li>Withdraw consent for data processing</li>
              <li>File a complaint with the Office of the Privacy Commissioner of Canada</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-white mb-3">8. Contact Us</h2>
            <p>
              If you have any questions about this privacy policy or our data practices, please
              contact us at{" "}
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
