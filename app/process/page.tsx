import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  UserCheck,
  Compass,
  GraduationCap,
  FileCheck2,
  Award,
  ShieldCheck,
  PlaneTakeoff,
  CheckCircle,
  ArrowRight,
  Sparkles,
  HelpCircle,
} from "lucide-react";
import { PROCESS_STEPS } from "@/lib/data/processSteps";
import { HeroCounsellingForm } from "@/components/hero/HeroCounsellingForm";

export const metadata: Metadata = {
  title: "Our 7-Step Study Abroad Process",
  description:
    "Explore our structured 7-step study abroad process at Vikram Edu Consultants: from profile evaluation and university shortlisting to visa preparation and pre-departure briefings.",
};

const STEP_ICONS: Record<string, React.ElementType> = {
  UserCheck,
  Compass,
  GraduationCap,
  FileCheck2,
  Award,
  ShieldCheck,
  PlaneTakeoff,
};

const FAQS = [
  {
    q: "When should I begin my study-abroad application process?",
    a: "We recommend starting 8 to 12 months prior to your intended intake (e.g. starting in October for the following August/September intake). This allows ample time for standardized testing, document curation, university deadlines, and visa processing.",
  },
  {
    q: "How does Vikram Edu Consultants help shortlist universities?",
    a: "We evaluate your complete academic profile, GPA, standardized test scores, budget, and long-term career aspirations to create a balanced shortlist of Ambitious, Target, and Safe institutions.",
  },
  {
    q: "Do you assist with Statement of Purpose (SOP) and Letters of Recommendation (LOR)?",
    a: "Yes. We guide you on structure, tone, and key elements to highlight, ensuring your SOP is authentic, compelling, and free of boilerplate clichés.",
  },
  {
    q: "What visa support is provided?",
    a: "We provide comprehensive checklists, financial document review, visa portal guidance (such as DS-160, VFS, etc.), and 1-on-1 mock interviews to build your confidence before the actual appointment.",
  },
];

export default function ProcessPage() {
  return (
    <div className="pt-32 sm:pt-36 pb-20 bg-ivory-100 min-h-screen">
      
      {/* Hero Header with generous breathing space */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-800 text-gold-400 text-xs font-bold uppercase tracking-wider mb-4 shadow-subtle">
          <Compass className="w-3.5 h-3.5 text-gold-400" />
          <span>Proven Step-by-Step Methodology</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-navy-900 font-display tracking-tight max-w-3xl mx-auto">
          Your Complete Study-Abroad Roadmap
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-navy-600 mt-3.5 max-w-2xl mx-auto leading-relaxed">
          Navigating international admissions requires structure, precision, and timely execution. Here is how Vikram Edu Consultants guides you across all seven stages.
        </p>
      </section>

      {/* Main 7 Steps Detailed List */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 mb-20">
        {PROCESS_STEPS.map((step, index) => {
          const Icon = STEP_ICONS[step.iconName] || Compass;
          const isEven = index % 2 === 1;

          return (
            <div
              key={step.number}
              className="bg-white rounded-3xl p-6 sm:p-10 border border-ivory-300 shadow-card hover:border-gold-400/50 transition-all duration-300 relative overflow-hidden"
            >
              {/* Step number watermark */}
              <div className="absolute -right-4 -bottom-6 text-7xl sm:text-9xl font-extrabold text-ivory-200/50 select-none font-display pointer-events-none">
                {step.number}
              </div>

              <div className="relative z-10 space-y-6">
                
                {/* Header */}
                <div className="flex items-start sm:items-center justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-navy-800 text-gold-400 flex items-center justify-center shadow-subtle shrink-0">
                      <Icon className="w-7 h-7" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
                        Stage {step.number} of 07
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-bold text-navy-800 font-display">
                        {step.title}
                      </h2>
                    </div>
                  </div>

                  <span className="px-3 py-1 rounded-full bg-ivory-100 text-navy-700 text-xs font-semibold border border-ivory-300">
                    {step.shortDescription}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm sm:text-base text-navy-700 leading-relaxed">
                  {step.detailedDescription}
                </p>

                {/* Key Deliverables */}
                <div className="space-y-3 pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-navy-800">
                    Key Focus Areas &amp; Deliverables:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {step.keyDeliverables.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-navy-700 bg-ivory-50/70 p-3 rounded-xl border border-ivory-200"
                      >
                        <CheckCircle className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Counsellor Pro-Tip */}
                <div className="p-4 rounded-xl bg-gold-50/80 border border-gold-200/90 text-xs sm:text-sm text-navy-800 flex items-start gap-3">
                  <Sparkles className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-gold-900">Counsellor Tip:</strong> {step.tips}
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </section>

      {/* Frequently Asked Questions */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ivory-200 text-navy-800 text-xs font-bold uppercase tracking-wider mb-2">
            <HelpCircle className="w-3.5 h-3.5 text-gold-600" />
            <span>Process FAQs</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-800 font-display">
            Common Questions About the Process
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FAQS.map((faq) => (
            <div
              key={faq.q}
              className="bg-white p-6 rounded-2xl border border-ivory-300 shadow-subtle space-y-2"
            >
              <h3 className="text-sm sm:text-base font-bold text-navy-800 font-display">
                {faq.q}
              </h3>
              <p className="text-xs sm:text-sm text-navy-600 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Consultation Form CTA Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <HeroCounsellingForm source="process_page" />
      </section>

    </div>
  );
}
