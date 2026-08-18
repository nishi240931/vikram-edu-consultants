"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Globe, ArrowRight, Check, Sparkles, BookOpen, Calendar, ShieldCheck } from "lucide-react";
import { DESTINATIONS } from "@/lib/data/destinations";
import { cn } from "@/lib/utils";

export function DestinationExplorer() {
  const [selectedSlug, setSelectedSlug] = useState<string>("usa");
  const selectedDest = DESTINATIONS.find((d) => d.slug === selectedSlug) || DESTINATIONS[0];

  return (
    <section className="py-20 bg-ivory-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-800 text-gold-400 text-xs font-bold uppercase tracking-wider mb-3 shadow-subtle">
            <Globe className="w-3.5 h-3.5" />
            <span>Interactive Country Guide</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-navy-900 font-display tracking-tight">
            Explore International Study Destinations
          </h2>
          <p className="text-sm sm:text-base text-navy-600 mt-3 leading-relaxed">
            Discover key academic specializations, admission intake timelines, and career opportunities across major global education hubs.
          </p>
        </div>

        {/* Destination Country Pills Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-10">
          {DESTINATIONS.map((dest) => {
            const isSelected = dest.slug === selectedSlug;
            return (
              <button
                key={dest.slug}
                type="button"
                onClick={() => setSelectedSlug(dest.slug)}
                className={cn(
                  "inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer border",
                  isSelected
                    ? "bg-navy-900 text-white border-gold-500 shadow-elevated scale-105"
                    : "bg-white text-navy-800 border-ivory-300 hover:border-gold-400 hover:bg-ivory-50/80"
                )}
              >
                <span>{dest.flag}</span>
                <span>{dest.name}</span>
                {isSelected && (
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 ml-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {/* Interactive Destination Preview Card */}
        <div className="bg-white rounded-3xl overflow-hidden border border-ivory-300 shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left Image & Quick Stats (5 cols) */}
            <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px] lg:min-h-[460px] overflow-hidden bg-navy-900">
              <Image
                src={selectedDest.heroImage}
                alt={`Study in ${selectedDest.name}`}
                fill
                className="object-cover transition-all duration-500 hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-transparent" />

              {/* Overlay Badge & Tagline */}
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gold-500 text-navy-950 font-bold text-xs shadow-subtle">
                  <span>{selectedDest.flag}</span>
                  <span>{selectedDest.name}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold font-display text-white">
                  {selectedDest.tagline}
                </h3>
              </div>
            </div>

            {/* Right Information & Overview (7 cols) */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
                    Destination Overview
                  </span>
                  <h3 className="text-2xl font-bold text-navy-900 font-display mt-0.5">
                    Why Study in {selectedDest.name}?
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-navy-700 leading-relaxed">
                  {selectedDest.overview}
                </p>

                {/* Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {selectedDest.whyStudyHere.slice(0, 2).map((item) => (
                    <div
                      key={item.title}
                      className="p-3 rounded-xl bg-ivory-50 border border-ivory-200 space-y-1"
                    >
                      <h4 className="text-xs font-bold text-navy-900 flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                        <span>{item.title}</span>
                      </h4>
                      <p className="text-[11px] text-navy-600 leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Popular Courses Pills */}
                <div className="pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-navy-800 mb-2">
                    Popular Fields of Study:
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedDest.popularCourses.slice(0, 4).map((course) => (
                      <span
                        key={course}
                        className="px-2.5 py-1 rounded-lg bg-ivory-100 border border-ivory-200 text-xs font-semibold text-navy-800"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-ivory-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <Link
                  href={`/destinations/${selectedDest.slug}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-navy-800 hover:bg-navy-950 border border-gold-500/30 transition-all shadow-subtle group"
                >
                  <span>Explore {selectedDest.name} Guide</span>
                  <ArrowRight className="w-4 h-4 text-gold-400 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/#counselling-form"
                  className="inline-flex items-center justify-center px-4 py-3 rounded-xl text-xs font-bold text-navy-800 hover:text-navy-950 transition-colors"
                >
                  Request {selectedDest.name} Shortlist →
                </Link>
              </div>

            </div>

          </div>
        </div>

        {/* View all destinations directory CTA */}
        <div className="mt-10 text-center">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 text-sm font-bold text-navy-800 hover:text-gold-600 transition-colors"
          >
            <span>View all 8 destination guides and admission intakes</span>
            <ArrowRight className="w-4 h-4 text-gold-600" />
          </Link>
        </div>

      </div>
    </section>
  );
}
