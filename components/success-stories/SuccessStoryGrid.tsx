import React from "react";
import Link from "next/link";
import { Compass, Sparkles, ArrowRight, ShieldCheck, Award, GraduationCap } from "lucide-react";

export function SuccessStoryGrid() {
  const JOURNEY_PREVIEWS = [
    {
      destination: "USA",
      flag: "🇺🇸",
      focus: "STEM & Computer Science",
      milestone: "Profile Assessment → University Shortlisting → F-1 Visa",
      badge: "Target Intake 2025/2026",
    },
    {
      destination: "United Kingdom",
      flag: "🇬🇧",
      focus: "1-Year Master's & Management",
      milestone: "Course Alignment → CAS Clearance → Student Visa",
      badge: "Target Intake 2025/2026",
    },
    {
      destination: "Australia",
      flag: "🇦🇺",
      focus: "Data Science & Engineering",
      milestone: "Genuine Student (GS) Compliance → CoE → Subclass 500",
      badge: "Target Intake 2025/2026",
    },
  ];

  return (
    <section className="py-20 sm:py-24 bg-ivory-100 border-b border-ivory-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Editorial Hero Box */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 lg:p-16 border border-ivory-300 shadow-card text-center relative overflow-hidden">
          
          {/* Subtle background compass accent */}
          <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-gold-100/40 pointer-events-none blur-2xl" />
          
          <div className="max-w-3xl mx-auto space-y-5 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-800 text-gold-400 text-xs font-bold uppercase tracking-wider shadow-subtle">
              <Compass className="w-3.5 h-3.5" />
              <span>Student Milestones &amp; Aspirations</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-navy-900 font-display tracking-tight leading-tight">
              Your Success Story <br className="hidden sm:block" />
              <span className="text-navy-800">Could Be Next.</span>
            </h2>

            <p className="text-base sm:text-lg text-navy-600 leading-relaxed max-w-2xl mx-auto">
              From choosing your destination to stepping onto your university campus, your journey starts with the right direction.
            </p>

            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/#counselling-form"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-bold text-white bg-navy-800 hover:bg-navy-950 border border-gold-500/40 shadow-card hover:shadow-gold transition-all duration-300 group"
              >
                <span>Start Your Journey</span>
                <ArrowRight className="w-4 h-4 text-gold-400 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/process"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm font-semibold text-navy-700 bg-ivory-50 hover:bg-ivory-100 border border-ivory-300 transition-all duration-200"
              >
                <span>View Our 7-Step Process</span>
              </Link>
            </div>
          </div>

          {/* 3 Pathway Sample Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-10 border-t border-ivory-200 text-left">
            {JOURNEY_PREVIEWS.map((path) => (
              <div
                key={path.destination}
                className="p-5 rounded-2xl bg-ivory-50/80 border border-ivory-200 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-navy-900 flex items-center gap-1.5">
                    <span>{path.flag}</span>
                    <span>{path.destination}</span>
                  </span>
                  <span className="text-[10px] font-bold text-gold-700 bg-gold-100/70 px-2 py-0.5 rounded">
                    {path.badge}
                  </span>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-navy-800">{path.focus}</p>
                  <p className="text-[11px] text-navy-500 leading-relaxed">{path.milestone}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Authenticity Policy Footnote */}
        <div className="mt-8 text-center text-xs text-navy-500 max-w-xl mx-auto flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-gold-600 shrink-0" />
          <span>Vikram Edu Consultants publishes genuine, client-authorized student milestones only.</span>
        </div>

      </div>
    </section>
  );
}

