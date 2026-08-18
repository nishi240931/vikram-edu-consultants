import React from "react";
import { HeroSection } from "@/components/hero/HeroSection";
import { TrustSection } from "@/components/trust/TrustSection";
import { ValueProposition } from "@/components/value/ValueProposition";
import { ProcessTimeline } from "@/components/process/ProcessTimeline";
import { DestinationExplorer } from "@/components/destinations/DestinationExplorer";
import { SuccessStoryGrid } from "@/components/success-stories/SuccessStoryGrid";
import { ContactSection } from "@/components/contact/ContactSection";

export default function HomePage() {
  return (
    <>
      {/* 1. High-Conversion 2-Column Hero Section */}
      <HeroSection />

      {/* 2. 5-Pillar Value & Trust Section */}
      <TrustSection />

      {/* 3. Strategic Value Proposition: "Your Goals. The Right Direction." */}
      <ValueProposition />

      {/* 4. Interactive 7-Step Process Timeline */}
      <ProcessTimeline />

      {/* 5. Interactive 8-Destination Explorer */}
      <DestinationExplorer />

      {/* 6. Approved Student Success Stories & Experiences */}
      <SuccessStoryGrid />

      {/* 7. Deep Navy Consultation CTA & Contact Section */}
      <ContactSection />
    </>
  );
}
