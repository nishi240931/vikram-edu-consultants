import React from "react";
import { Landmark, ArrowUpRight, GraduationCap, MapPin, CheckCircle2 } from "lucide-react";
import { University } from "@/lib/data/universities";

interface LeadingUniversitiesProps {
  universities: University[];
  destinationName: string;
  isEurope?: boolean;
}

export function LeadingUniversities({
  universities,
  destinationName,
  isEurope = false,
}: LeadingUniversitiesProps) {
  if (!universities || universities.length === 0) {
    return null;
  }

  const supportingText = isEurope
    ? "Explore leading universities across Europe and compare institutions across major study destinations."
    : `Explore established universities across ${destinationName} and identify institutions that align with your academic interests and career goals.`;

  return (
    <section className="bg-white rounded-3xl p-6 sm:p-10 border border-ivory-300 shadow-card space-y-8">
      {/* Section Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ivory-100 text-navy-800 text-xs font-bold uppercase tracking-wider">
          <Landmark className="w-3.5 h-3.5 text-gold-600" />
          <span>Institutions &amp; Campuses</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 font-display">
          Leading Universities for Your Study Goals
        </h2>
        <p className="text-sm sm:text-base text-navy-600 leading-relaxed max-w-3xl">
          {supportingText}
        </p>
      </div>

      {/* Responsive Grid: 3 cols Desktop, 2 cols Tablet, 1 col Mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {universities.map((uni) => (
          <div
            key={uni.id}
            className="bg-ivory-50/70 hover:bg-white rounded-2xl p-6 border border-ivory-200 hover:border-gold-400/70 shadow-subtle hover:shadow-card transition-all duration-200 flex flex-col justify-between group"
          >
            <div className="space-y-4">
              {/* Top: Icon + Location Badge */}
              <div className="flex items-start justify-between gap-3">
                <div className="w-11 h-11 rounded-xl bg-navy-800 text-gold-400 flex items-center justify-center shadow-subtle group-hover:scale-105 transition-transform shrink-0">
                  <GraduationCap className="w-5 h-5 stroke-[1.75]" />
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-navy-600 bg-white px-2.5 py-1 rounded-lg border border-ivory-200 truncate">
                  <MapPin className="w-3 h-3 text-gold-600 shrink-0" />
                  <span className="truncate">{uni.location}</span>
                </span>
              </div>

              {/* University Title & Description */}
              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-navy-900 font-display group-hover:text-navy-950 transition-colors leading-snug">
                  {uni.name}
                </h3>
                <p className="text-xs sm:text-sm text-navy-600 leading-relaxed line-clamp-3">
                  {uni.description}
                </p>
              </div>

              {/* Popular Study Areas */}
              <div className="pt-2 border-t border-ivory-200/80 space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-navy-700 block">
                  Popular Study Areas:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {uni.studyAreas.map((area) => (
                    <span
                      key={area}
                      className="px-2 py-0.5 rounded-md bg-white border border-ivory-200 text-[11px] font-medium text-navy-800"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom CTA Link */}
            <div className="pt-5 mt-5 border-t border-ivory-200/80">
              {uni.website ? (
                <a
                  href={uni.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-800 group-hover:text-gold-700 transition-colors"
                >
                  <span>Explore University</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-gold-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <span className="text-xs font-semibold text-navy-500">
                  Admissions Open
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
