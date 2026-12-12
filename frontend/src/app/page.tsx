"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/landing/Hero";
import { ProductShowcase } from "@/components/landing/ProductShowcase";
import { BeforeAfterSection } from "@/components/landing/BeforeAfterSection";
import { BentoSection } from "@/components/landing/BentoSection";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { TemplatesSection } from "@/components/landing/TemplatesSection";
import { FaqSection } from "@/components/landing/FaqSection";
import { FinalCta } from "@/components/landing/FinalCta";
import { Footer } from "@/components/layout/Footer";

export default function LandingPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-canvas">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <ProductShowcase />
          <BeforeAfterSection />
          <BentoSection />
          <HowItWorks />
          <TemplatesSection />
          <FaqSection />
          <FinalCta />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
