"use client";

import React from "react";
import Link from "next/link";
import { Check, ArrowRight, Compass, Globe2, Sparkles, MapPin, GraduationCap } from "lucide-react";
import { HeroCounsellingForm } from "./HeroCounsellingForm";

export function HeroSection() {
  const scrollToForm = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const formElement = document.getElementById("counselling-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center pt-28 pb-16 lg:pt-32 lg:pb-20 bg-ivory-100 overflow-hidden">
      {/* Subtle Background Visual Accents (Compass & Global Orbit Lines) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Soft Warm Radial Lighting */}
        <div className="absolute top-10 right-10 w-[450px] h-[450px] rounded-full bg-gold-200/15 blur-3xl" />
        <div className="absolute bottom-10 left-10 w-[450px] h-[450px] rounded-full bg-navy-200/10 blur-3xl" />

        {/* Sophisticated Compass & Global Latitude Vector Linework */}
        <svg
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] lg:w-[700px] h-[600px] lg:h-[700px] text-navy-800/[0.035]"
          viewBox="0 0 800 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="400" cy="400" r="360" stroke="currentColor" strokeWidth="1" strokeDasharray="8 8" />
          <circle cx="400" cy="400" r="260" stroke="#D6A32A" strokeWidth="1" strokeOpacity="0.25" />
          <circle cx="400" cy="400" r="160" stroke="currentColor" strokeWidth="1" strokeOpacity="0.1" />
          <ellipse cx="400" cy="400" rx="360" ry="140" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.15" />
          <ellipse cx="400" cy="400" rx="140" ry="360" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.15" />
          <line x1="400" y1="20" x2="400" y2="780" stroke="#D6A32A" strokeWidth="1" strokeOpacity="0.2" />
          <line x1="20" y1="400" x2="780" y2="400" stroke="#D6A32A" strokeWidth="1" strokeOpacity="0.2" />
          <polygon points="400,60 415,385 400,400 385,385" fill="#D6A32A" fillOpacity="0.2" />
          <polygon points="400,740 415,415 400,400 385,415" fill="#071C33" fillOpacity="0.08" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Desktop Two-Column / Mobile Stacked Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* LEFT SIDE ON DESKTOP: High-Conversion Counselling Card (approx 42% on desktop: 5 cols) */}
          <div className="order-2 lg:order-1 lg:col-span-5 w-full">
            <HeroCounsellingForm id="counselling-form" />
          </div>

          {/* RIGHT SIDE ON DESKTOP: Dominant Marketing & Value Content (approx 58% on desktop: 7 cols) */}
          <div className="order-1 lg:order-2 lg:col-span-7 space-y-5 lg:space-y-6">
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-800 text-white text-xs font-semibold shadow-subtle border border-gold-500/40">
              <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
              <span>International Education Consultancy • Vijayawada</span>
            </div>

            {/* Dominant Responsive Headline */}
            <h1 className="text-navy-900 font-display tracking-tight leading-[1.12]">
              <span className="block text-navy-800 font-bold text-xl sm:text-2xl md:text-3xl lg:text-[2.1rem] mb-1 tracking-tight">
                Confused About
              </span>
              <span className="relative inline-block text-navy-950 font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-[2.75rem] xl:text-[3.25rem]">
                <span className="relative z-10">Where to Study Abroad?</span>
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-gold-400/30 -z-0 rounded-sm" />
              </span>
            </h1>

            {/* Exact Supporting Text */}
            <p className="text-base sm:text-lg text-navy-700 font-normal leading-relaxed max-w-xl">
              Find the right country, course &amp; university based on your profile.
            </p>

            {/* Exact Benefits List with Gold check icon + Navy text */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-gold-100 border border-gold-500/40 flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-gold-700 stroke-[2.5]" />
                </div>
                <span className="text-sm sm:text-base font-semibold text-navy-900">
                  Profile-based guidance
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-gold-100 border border-gold-500/40 flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-gold-700 stroke-[2.5]" />
                </div>
                <span className="text-sm sm:text-base font-semibold text-navy-900">
                  University shortlisting
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-gold-100 border border-gold-500/40 flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-gold-700 stroke-[2.5]" />
                </div>
                <span className="text-sm sm:text-base font-semibold text-navy-900">
                  Application → Visa support
                </span>
              </div>
            </div>

            {/* Hero CTAs: Primary Dominant vs Secondary Quiet */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href="#counselling-form"
                onClick={scrollToForm}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-navy-800 hover:bg-navy-950 border border-gold-500/40 shadow-card hover:shadow-gold transition-all duration-300 group cursor-pointer"
              >
                <span>Get Free Counselling</span>
                <ArrowRight className="w-4 h-4 text-gold-400 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <Link
                href="/destinations"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-navy-700 bg-white/80 hover:bg-white hover:text-navy-950 border border-ivory-300 hover:border-gold-400/70 shadow-subtle transition-all duration-200"
              >
                <Globe2 className="w-4 h-4 text-gold-600" />
                <span>Explore 8 Destinations</span>
              </Link>
            </div>

            {/* Subtle destination badge row */}
            <div className="pt-3 border-t border-ivory-300/80">
              <p className="text-[11px] font-bold uppercase tracking-wider text-navy-500 mb-2">
                POPULAR STUDY DESTINATIONS:
              </p>
              <div className="flex flex-wrap gap-1.5 sm:gap-2 text-xs font-semibold text-navy-800">
                {["USA", "UK", "Europe", "Australia", "Ireland", "South Korea", "Japan", "New Zealand"].map((dest) => (
                  <span
                    key={dest}
                    className="px-2.5 py-0.5 rounded-lg bg-white border border-ivory-300 text-navy-800 shadow-subtle"
                  >
                    {dest}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
