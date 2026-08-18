import React from "react";
import { UserCheck, Globe, Building2, ShieldCheck, Plane } from "lucide-react";

const TRUST_PILLARS = [
  {
    step: "01",
    icon: UserCheck,
    title: "Personalized Guidance",
    description: "One-to-one counselling tailored to your academic strengths, career ambitions, and budget.",
  },
  {
    step: "02",
    icon: Globe,
    title: "Global Destinations",
    description: "Objective evaluation across USA, UK, Europe, Australia, Ireland, South Korea, Japan & New Zealand.",
  },
  {
    step: "03",
    icon: Building2,
    title: "University Shortlisting",
    description: "Data-backed shortlisting of accredited universities aligning with your exact career trajectory.",
  },
  {
    step: "04",
    icon: ShieldCheck,
    title: "Application & Visa Support",
    description: "Thorough Statement of Purpose review, document verification, and comprehensive visa guidance.",
  },
  {
    step: "05",
    icon: Plane,
    title: "Pre-Departure Guidance",
    description: "Housing, Forex, travel health checklists, and pre-departure briefings for a seamless transition.",
  },
];

export function TrustSection() {
  return (
    <section className="py-20 lg:py-24 bg-white border-y border-ivory-300 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ivory-100 border border-ivory-300 text-navy-800 text-xs font-bold uppercase tracking-wider mb-3">
            <span>Consultancy Framework</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy-900 font-display tracking-tight">
            Comprehensive Guidance at Every Stage
          </h2>
          <p className="text-sm sm:text-base text-navy-600 mt-3 leading-relaxed">
            A structured, step-by-step advisory framework designed to eliminate guesswork and turn international higher education ambitions into reality.
          </p>
        </div>

        {/* Editorial Framework Grid with Connecting Line */}
        <div className="relative">
          {/* Continuous Gold Connecting Line on Desktop */}
          <div
            className="hidden lg:block absolute top-7 left-12 right-12 h-[2px] bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300 z-0"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6 relative z-10">
            {TRUST_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex flex-col items-center lg:items-start text-center lg:text-left group"
                >
                  {/* Step Icon with Number */}
                  <div className="relative mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-white border-2 border-gold-500/80 text-navy-900 flex items-center justify-center shadow-subtle group-hover:scale-105 group-hover:bg-navy-900 group-hover:text-gold-400 group-hover:border-navy-900 transition-all duration-300">
                      <Icon className="w-6 h-6 stroke-[1.75]" />
                    </div>
                    <span className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-md bg-navy-900 text-gold-400 text-[10px] font-extrabold tracking-wider border border-gold-500/40">
                      {pillar.step}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-base font-bold text-navy-900 font-display mb-2 group-hover:text-gold-700 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-navy-600 leading-relaxed max-w-xs">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
