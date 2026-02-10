import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Welcome to AutomateIQ!",
  description: "Your subscription is active. Let's get started with your AI automation.",
};

export default function CheckoutSuccess() {
  return (
    <div className="min-h-screen bg-[#030712] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 mb-8 shadow-xl shadow-emerald-600/25">
          <CheckCircle2 className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
          Welcome aboard!
        </h1>
        <p className="text-gray-400 mb-2">
          Your 7-day free trial has started. We&apos;re setting up your AI automation now.
        </p>
        <p className="text-gray-500 text-sm mb-8">
          Check your email for next steps and login details.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            asChild
            className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-full px-8 h-11 shadow-lg shadow-indigo-600/25"
          >
            <Link href="/">
              <Zap className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
