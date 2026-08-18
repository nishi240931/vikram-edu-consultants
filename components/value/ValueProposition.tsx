import React from "react";
import Link from "next/link";
import { Compass, ArrowRight, Check } from "lucide-react";

const DECISION_POINTS = [
  { step: "01", label: "Country Selection", detail: "Assessing post-study work rights, immigration policies, safety, and cost of living." },
  { step: "02", label: "Course Alignment", detail: "Matching academic curriculum with emerging international industry demands." },
  { step: "03", label: "University Shortlisting", detail: "Categorizing ambitious, target, and safe universities suited to your profile." },
  { step: "04", label: "Documentation & SOP", detail: "Crafting impactful Statements of Purpose and compiling verifiable credentials." },
  { step: "05", label: "Visa Compliance", detail: "Meticulous verification of country-specific financial documentation and filing." },
  { step: "06", label: "Pre-Departure Briefing", detail: "Comprehensive briefings on accommodation, Forex, insurance, and airport arrival." },
];

export function ValueProposition() {
  return (
    <section className="py-20 lg:py-28 bg-ivory-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Editorial Narrative (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-800 text-gold-400 text-xs font-bold uppercase tracking-wider shadow-subtle">
              <Compass className="w-3.5 h-3.5" />
              <span>Strategic Direction</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-navy-900 font-display tracking-tight leading-tight">
              Your Goals.{" "}
              <span className="relative inline-block text-navy-950">
                <span className="relative z-10">The Right Direction.</span>
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-gold-400/30 -z-0 rounded-sm" />
              </span>
            </h2>

            <p className="text-sm sm:text-base text-navy-700 leading-relaxed font-normal">
              Studying abroad is one of the most transformative decisions of your life. Yet, navigating complex international requirements, endless university options, varying admission deadlines, and strict visa regulations can feel overwhelming.
            </p>

            <p className="text-xs sm:text-sm text-navy-600 leading-relaxed">
              At <strong>Vikram Edu Consultants</strong>, we act as your dedicated compass. We replace guesswork with objective clarity, providing structured, transparent, and profile-based direction from your very first consultation until you arrive on campus.
            </p>

            <div className="pt-2">
              <Link
                href="/process"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-navy-800 hover:bg-navy-950 border border-gold-500/30 shadow-subtle hover:shadow-card transition-all duration-200 group"
              >
                <span>Explore Our 7-Step Roadmap</span>
                <ArrowRight className="w-4 h-4 text-gold-400 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right Column: Vertical Decision Framework (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-card border border-ivory-300 relative">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-ivory-200">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-gold-600">
                  Advisory Decision Matrix
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-navy-900 font-display mt-0.5">
                  Navigating Critical Study-Abroad Decisions
                </h3>
              </div>
              <div className="w-10 h-10 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center shadow-subtle shrink-0">
                <Compass className="w-5 h-5 stroke-[1.75]" />
              </div>
            </div>

            <div className="space-y-3">
              {DECISION_POINTS.map((item) => (
                <div
                  key={item.step}
                  className="flex items-start gap-3.5 p-3 sm:p-3.5 rounded-2xl bg-ivory-50/70 hover:bg-white hover:border-gold-400/50 border border-ivory-200/80 transition-all duration-200 group"
                >
                  <div className="w-7 h-7 rounded-xl bg-navy-800 text-gold-400 flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5 group-hover:bg-navy-950 transition-colors">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-navy-900 leading-snug group-hover:text-gold-700 transition-colors">
                      {item.label}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-navy-600 mt-0.5 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-ivory-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
              <span className="text-xs text-navy-600 font-medium">
                Need personalized evaluation on your current stage?
              </span>
              <Link
                href="/#counselling-form"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-navy-800 hover:bg-navy-950 border border-gold-500/30 transition-colors shadow-subtle group"
              >
                <span>Request Free Assessment</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-400 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
