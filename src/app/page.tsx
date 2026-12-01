'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import InteractiveGlobe3D from '@/components/motion/InteractiveGlobe3D';
import TechStackBanner from '@/components/TechStackBanner';
import FloatingShowcaseCarousel from '@/components/motion/FloatingShowcaseCarousel';
import ServicesCatalog from '@/components/ServicesCatalog';
import IndustriesSection from '@/components/IndustriesSection';
import ProcessTimeline from '@/components/ProcessTimeline';
import AiSimulator from '@/components/AiSimulator';
import WhyUs from '@/components/WhyUs';
import PricingPacks from '@/components/PricingPacks';
import ConsultationBooking from '@/components/booking/ConsultationBooking';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import LanguageCurrencyModal from '@/components/LanguageCurrencyModal';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { ServicePole, LeadSource } from '@/types';

export default function HomePage() {
  const [selectedPoleFilter, setSelectedPoleFilter] = useState<ServicePole | 'all'>('all');
  const [preselectedServiceForQuote, setPreselectedServiceForQuote] = useState<string>('ai-agents-whatsapp');
  const [leadSource, setLeadSource] = useState<LeadSource>('formulaire_web');

  const handleSelectPole = (pole: ServicePole) => {
    setSelectedPoleFilter(pole);
  };

  const handleSelectServiceForQuote = (serviceId: string) => {
    setPreselectedServiceForQuote(serviceId);
    setLeadSource('formulaire_web');
  };

  const handleApplyAutomationFromSimulator = (serviceId: string) => {
    setPreselectedServiceForQuote(serviceId);
    setLeadSource('simulateur_ia');
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50 dark:bg-[#0B0F17] text-slate-800 dark:text-slate-100 flex flex-col selection:bg-emerald-500/30 selection:text-emerald-600 dark:selection:text-emerald-300 transition-colors duration-300">
      {/* Fixed Navbar with MegaMenu, ThemeToggle, and Language/Currency Trigger */}
      <Navbar onSelectPole={handleSelectPole} />

      {/* Hero Section with interactive ERP/WhatsApp mockup and dual CTAs */}
      <Hero />

      {/* 3D WebGL Interactive Globe (Rabat, Casablanca, Paris, Dubaï, Montréal) */}
      <InteractiveGlobe3D />

      {/* Infinite Scrolling Tech Stack Marquee */}
      <TechStackBanner />

      {/* 3D Floating & Rotating Showcase Carousel */}
      <FloatingShowcaseCarousel onSelectServiceForQuote={handleSelectServiceForQuote} />

      {/* Full 10-Disciplines Services Catalog with dynamic pricing */}
      <ServicesCatalog
        selectedPoleFilter={selectedPoleFilter}
        onSelectServiceForQuote={handleSelectServiceForQuote}
      />

      {/* Interactive Industry Verticals & Concrete Use Cases */}
      <IndustriesSection onSelectServiceForQuote={handleSelectServiceForQuote} />

      {/* 8-Step Engineering Process Timeline */}
      <ProcessTimeline />

      {/* Interactive AI ROI & Hours-Saved Simulator */}
      <AiSimulator onApplyAutomation={handleApplyAutomationFromSimulator} />

      {/* 4 Reassurance Pillars (Sur-Mesure, Support Local, Sécurité, Modernité) */}
      <WhyUs />

      {/* Dynamic Pricing Plans in MAD, EUR and USD */}
      <PricingPacks onSelectPlan={handleSelectServiceForQuote} />

      {/* 3-Step Free 30-Min Consultation Booking synced with Firestore `bookings` */}
      <ConsultationBooking />

      {/* Comprehensive Quote Request Form connected to API/n8n & Firestore */}
      <ContactSection
        preselectedServiceId={preselectedServiceForQuote}
        leadSource={leadSource}
      />

      {/* Comprehensive Footer with SLA status */}
      <Footer />

      {/* Global Language & Currency Preference Modal */}
      <LanguageCurrencyModal />

      {/* Permanent Floating WhatsApp Action Button */}
      <FloatingWhatsApp />
    </main>
  );
}
