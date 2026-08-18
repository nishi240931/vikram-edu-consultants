import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Quote, Sparkles, ArrowRight, ShieldCheck, UserCheck, Compass } from "lucide-react";
import { SUCCESS_STORIES } from "@/lib/data/successStories";
import { HeroCounsellingForm } from "@/components/hero/HeroCounsellingForm";

export const metadata: Metadata = {
  title: "Success Stories & Student Experiences",
  description:
    "Explore student study-abroad milestones and experiences guided by Vikram Edu Consultants across USA, UK, Europe, Australia, and more.",
};

const STUDY_PATHWAYS = [
  {
    destination: "USA",
    flag: "🇺🇸",
    title: "STEM & Graduate Research",
    description: "Personalized shortlisting across top US state and private universities with 3-year STEM OPT guidance.",
    stages: "GRE/IELTS Assessment → SOP Curation → I-20 & F-1 Visa",
  },
  {
    destination: "United Kingdom",
    flag: "🇬🇧",
    title: "1-Year Master's & Management",
    description: "Accelerated degree alignment with post-study Graduate Route Visa opportunities.",
    stages: "Profile Evaluation → CAS Processing → UK Student Visa",
  },
  {
    destination: "Europe / Germany",
    flag: "🇪🇺",
    title: "Engineering & Applied Sciences",
    description: "Guidance on English-taught degrees at world-class public technical universities.",
    stages: "APS Verification → University Portal Filing → D-Visa",
  },
  {
    destination: "Australia & New Zealand",
    flag: "🇦🇺",
    title: "Technology & Business Analytics",
    description: "CoE clearance and Genuine Student compliance for major metropolitan campuses.",
    stages: "Genuine Student (GS) → CoE Issuance → Subclass 500",
  },
];

export default function SuccessStoriesPage() {
  return (
    <div className="pt-32 sm:pt-36 pb-20 bg-ivory-100 min-h-screen">
      
      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-800 text-gold-400 text-xs font-bold uppercase tracking-wider mb-4 shadow-subtle">
          <Compass className="w-3.5 h-3.5 text-gold-400" />
          <span>Student Milestones &amp; Aspirations</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-navy-900 font-display tracking-tight max-w-3xl mx-auto">
          Your Success Story <br className="hidden sm:block" />
          <span className="text-navy-800">Starts With The Right Direction.</span>
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-navy-600 mt-4 max-w-2xl mx-auto leading-relaxed">
          From choosing your destination to stepping onto your university campus, we guide students through every milestone of the international education journey.
        </p>
      </section>

      {/* Pathways Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {STUDY_PATHWAYS.map((path) => (
            <div
              key={path.destination}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-card hover:border-gold-400/60 transition-all duration-300 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ivory-100 border border-ivory-300 text-xs font-bold text-navy-900">
                    <span>{path.flag}</span>
                    <span>{path.destination}</span>
                  </span>
                  <span className="text-xs font-bold text-gold-700">Target Intake 2025/2026</span>
                </div>

                <h2 className="text-xl font-bold text-navy-900 font-display">
                  {path.title}
                </h2>

                <p className="text-xs sm:text-sm text-navy-600 leading-relaxed">
                  {path.description}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-ivory-50 border border-ivory-200 text-xs text-navy-700">
                <strong className="text-navy-900 block mb-0.5">Milestone Sequence:</strong>
                <span>{path.stages}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Authenticity Banner */}
        <div className="mt-12 p-5 rounded-2xl bg-white border border-ivory-300 text-center max-w-3xl mx-auto space-y-2 shadow-subtle">
          <div className="flex items-center justify-center gap-2 text-xs font-bold text-navy-800 uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-gold-600" />
            <span>Transparency &amp; Verified Case Policy</span>
          </div>
          <p className="text-xs text-navy-600 leading-relaxed">
            At Vikram Edu Consultants, we respect student privacy and uphold genuine admissions transparency. Only client-authorized student cases are showcased.
          </p>
        </div>
      </section>

      {/* Consultation Form CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <HeroCounsellingForm source="success_stories_page" />
      </section>

    </div>
  );
}
