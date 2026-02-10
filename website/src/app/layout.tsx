import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://automateiq.ca";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AutomateIQ - AI Automation Agency | Montreal",
    template: "%s | AutomateIQ",
  },
  description:
    "AutomateIQ is a Montreal-based AI automation agency helping small businesses save 20+ hours per week. AI receptionists, workflow automation, and custom AI solutions starting at $199/mo.",
  keywords: [
    "AI automation",
    "AI receptionist",
    "workflow automation",
    "small business AI",
    "Montreal AI agency",
    "business automation",
    "AI chatbot",
    "lead generation AI",
    "AI phone answering",
    "Canada AI solutions",
  ],
  authors: [{ name: "AutomateIQ" }],
  creator: "AutomateIQ",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    title: "AutomateIQ - AI Automation for Small Businesses",
    description:
      "Save 20+ hours per week with AI-powered automation. AI receptionists, workflow automation, and custom solutions for small businesses.",
    url: siteUrl,
    siteName: "AutomateIQ",
    type: "website",
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: "AutomateIQ - AI Automation for Small Businesses",
    description:
      "Save 20+ hours per week with AI-powered automation. AI receptionists, workflow automation, and custom solutions.",
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#030712] text-gray-50`}
      >
        {children}
      </body>
    </html>
  );
}
