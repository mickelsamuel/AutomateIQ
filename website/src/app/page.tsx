import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { StatsBar } from "@/components/sections/stats-bar";
import { Services } from "@/components/sections/services";
import { HowItWorks } from "@/components/sections/how-it-works";
import { DemoSection } from "@/components/sections/demo-section";
import { Testimonials } from "@/components/sections/testimonials";
import { FeaturesGrid } from "@/components/sections/features-grid";
import { Pricing } from "@/components/sections/pricing";
import { FAQ } from "@/components/sections/faq";
import { ContactCTA } from "@/components/sections/contact-cta";
import { Footer } from "@/components/sections/footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "AutomateIQ",
  description:
    "AI automation agency helping small businesses save 20+ hours per week with AI receptionists, workflow automation, and custom AI solutions.",
  url: "https://automateiq.ca",
  email: "contact@automateiq.ca",
  telephone: "+15141234567",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Montreal",
    addressRegion: "QC",
    addressCountry: "CA",
  },
  areaServed: {
    "@type": "Country",
    name: "Canada",
  },
  priceRange: "$199-$999/month",
  openingHours: "Mo-Fr 09:00-18:00",
  sameAs: [],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="noise">
        <Navbar />
        <Hero />
        <StatsBar />
        <Services />
        <HowItWorks />
        <DemoSection />
        <Testimonials />
        <FeaturesGrid />
        <Pricing />
        <FAQ />
        <ContactCTA />
        <Footer />
      </div>
    </>
  );
}
