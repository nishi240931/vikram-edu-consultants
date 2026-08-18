"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  UserCheck,
  Compass,
  GraduationCap,
  FileCheck2,
  Award,
  ShieldCheck,
  PlaneTakeoff,
  ArrowRight,
  CheckCircle,
  Sparkles,
} from "lucide-react";
import { PROCESS_STEPS, ProcessStep } from "@/lib/data/processSteps";
import { cn } from "@/lib/utils";

const ICON_COMPONENTS: Record<string, React.ElementType> = {
  UserCheck,
  Compass,
  GraduationCap,
  FileCheck2,
  Award,
  ShieldCheck,
  PlaneTakeoff,
};

export function ProcessTimeline() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = PROCESS_STEPS[activeStepIndex];
  const CurrentIcon = ICON_COMPONENTS[currentStep.iconName] || Compass;

  return (
    <section className="py-20 sm:py-24 bg-navy-900 text-white relative overflow-hidden border-y border-navy-800">
      {/* Subtle compass line accents in background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10" aria-hidden="true">
        <svg className="absolute -left-20 top-1/2 -translate-y-1/2 w-[700px] h-[700px]" viewBox="0 0 700 700" fill="none">
          <circle cx="350" cy="350" r="320" stroke="#D6A32A" strokeWidth="1" strokeDasharray="8 8" />
          <circle cx="350" cy="350" r="220" stroke="#FFFFFF" strokeWidth="1" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-950 border border-gold-500/40 text-gold-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5 text-gold-400" />
            <span>Structured Step-by-Step Roadmap</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-display tracking-tight">
            Your Study-Abroad Journey
          </h2>
          <p className="text-sm sm:text-base text-navy-200 mt-3 leading-relaxed">
            From your initial profile evaluation to landing at your overseas campus, here is how we navigate every milestone with you.
          </p>
        </div>

        {/* Step Navigation Bar (7 Connected Stage Indicators) */}
        <div className="mb-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 sm:gap-3">
            {PROCESS_STEPS.map((step, idx) => {
              const isSelected = idx === activeStepIndex;
              const isPast = idx < activeStepIndex;
              const StepIcon = ICON_COMPONENTS[step.iconName] || Compass;

              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStepIndex(idx)}
                  className={cn(
                    "flex flex-col items-center text-center p-3 sm:p-3.5 rounded-2xl transition-all duration-200 border cursor-pointer group",
                    isSelected
                      ? "bg-gold-500 text-navy-950 border-gold-400 shadow-elevated scale-105"
                      : "bg-navy-950/80 text-navy-200 border-navy-800 hover:bg-navy-800 hover:text-white hover:border-gold-500/40"
                  )}
                >
                  <div className="flex items-center justify-between w-full mb-2">
                    <span
                      className={cn(
                        "text-[10px] font-bold px-1.5 py-0.5 rounded",
                        isSelected
                          ? "bg-navy-950 text-gold-400"
                          : "bg-navy-900 text-gold-500/80"
                      )}
                    >
                      {step.number}
                    </span>
                    {isPast && <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />}
                  </div>

                  <div
                    className={cn(
                      "w-9 h-9 rounded-xl flex items-center justify-center mb-2 transition-transform group-hover:scale-110",
                      isSelected
                        ? "bg-navy-950 text-gold-400"
                        : "bg-navy-900 text-gold-400 border border-navy-700"
                    )}
                  >
                    <StepIcon className="w-4 h-4" />
                  </div>

                  <span className="text-xs font-bold leading-tight line-clamp-2">
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Step Detailed View Card */}
        <div className="bg-navy-950 rounded-3xl p-6 sm:p-10 border border-navy-700 shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Step Overview */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3.5">
                <span className="text-3xl sm:text-5xl font-extrabold text-gold-400 font-display">
                  {currentStep.number}
                </span>
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-gold-500/80">
                    Stage {activeStepIndex + 1} of 07
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white font-display">
                    {currentStep.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-navy-200 leading-relaxed">
                {currentStep.detailedDescription}
              </p>

              {/* Key Deliverables List */}
              <div className="space-y-2.5 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400">
                  Key Actions &amp; Deliverables:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {currentStep.keyDeliverables.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 text-xs text-navy-200 bg-navy-900/90 p-3 rounded-xl border border-navy-800"
                    >
                      <CheckCircle className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Counsellor Tip */}
              <div className="p-4 rounded-xl bg-navy-900 border border-gold-500/40 text-xs sm:text-sm text-navy-100 flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-gold-400">Counsellor Tip:</strong> {currentStep.tips}
                </div>
              </div>
            </div>

            {/* Right: Quick Action Box */}
            <div className="lg:col-span-5 bg-navy-900/80 rounded-2xl p-6 sm:p-8 border border-navy-700 shadow-subtle flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 text-gold-400 border border-gold-500/30 flex items-center justify-center">
                  <CurrentIcon className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-white font-display">
                  Need assistance with {currentStep.title.toLowerCase()}?
                </h4>
                <p className="text-xs text-navy-300 leading-relaxed">
                  Our counsellors in Vijayawada assist you directly with document reviews, test strategies, and application preparation.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <Link
                  href="/#counselling-form"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-xs font-bold text-white bg-navy-800 hover:bg-navy-950 border border-gold-500/40 transition-all shadow-subtle group"
                >
                  <span>Book Free Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gold-400 transition-transform group-hover:translate-x-1" />
                </Link>

                <div className="flex items-center justify-between text-xs text-navy-400 pt-2 border-t border-navy-800">
                  <button
                    type="button"
                    disabled={activeStepIndex === 0}
                    onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                    className="hover:text-white disabled:opacity-40 disabled:cursor-not-allowed font-medium cursor-pointer"
                  >
                    ← Previous Step
                  </button>

                  <button
                    type="button"
                    disabled={activeStepIndex === PROCESS_STEPS.length - 1}
                    onClick={() => setActiveStepIndex((prev) => Math.min(PROCESS_STEPS.length - 1, prev + 1))}
                    className="hover:text-white disabled:opacity-40 disabled:cursor-not-allowed font-semibold text-gold-400 cursor-pointer"
                  >
                    Next Step →
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* View all process details link */}
        <div className="mt-10 text-center">
          <Link
            href="/process"
            className="inline-flex items-center gap-2 text-sm font-bold text-gold-400 hover:text-gold-300 transition-colors"
          >
            <span>View complete in-depth 7-step process guide</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}
