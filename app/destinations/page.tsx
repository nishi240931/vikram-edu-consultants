import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Globe, ArrowRight, CheckCircle, Sparkles } from "lucide-react";
import { DESTINATIONS } from "@/lib/data/destinations";

export const metadata: Metadata = {
  title: "Study Abroad Destinations | Explore 8 Global Countries",
  description:
    "Explore higher education opportunities across USA, UK, Europe, Australia, Ireland, South Korea, Japan, and New Zealand with Vikram Edu Consultants in Vijayawada.",
};

export default function DestinationsDirectoryPage() {
  return (
    <div className="pt-32 sm:pt-36 pb-20 bg-ivory-100 min-h-screen">
      
      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-800 text-gold-400 text-xs font-bold uppercase tracking-wider mb-4 shadow-subtle">
          <Globe className="w-3.5 h-3.5 text-gold-400" />
          <span>Global Higher Education Guide</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-navy-900 font-display tracking-tight max-w-3xl mx-auto">
          Explore International Study Destinations
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-navy-600 mt-3.5 max-w-2xl mx-auto leading-relaxed">
          Compare leading study destinations, admission intakes, popular degrees, and visa highlights to find the country that fits your goals.
        </p>
      </section>

      {/* Destinations Grid (8 Cards with consistent aspect ratio & heights) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {DESTINATIONS.map((dest) => (
            <div
              key={dest.slug}
              className="bg-white rounded-3xl overflow-hidden border border-ivory-300 shadow-card hover:shadow-elevated hover:border-gold-400/60 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Image with strict aspect ratio */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900">
                  <Image
                    src={dest.cardImage}
                    alt={`Study abroad in ${dest.name}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                  
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-navy-950 font-bold text-xs shadow-subtle">
                    <span>{dest.flag}</span>
                    <span>{dest.name}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3.5">
                  <h2 className="text-xl font-bold text-navy-900 font-display">
                    Study in {dest.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-navy-600 leading-relaxed line-clamp-3">
                    {dest.overview}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-ivory-200">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-navy-500 block">
                      Popular Study Areas:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {dest.popularCourses.slice(0, 3).map((course) => (
                        <span
                          key={course}
                          className="px-2.5 py-0.5 rounded-md bg-ivory-50 border border-ivory-200 text-[11px] font-medium text-navy-700 truncate max-w-full"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <Link
                  href={`/destinations/${dest.slug}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold text-white bg-navy-800 hover:bg-navy-950 border border-gold-500/30 transition-all shadow-subtle group-hover:shadow-gold"
                >
                  <span>Explore {dest.name} Guide</span>
                  <ArrowRight className="w-4 h-4 text-gold-400 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-navy-800 text-white rounded-3xl p-8 sm:p-12 shadow-card border border-gold-500/40 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold font-display">
            Need Help Deciding Between Multiple Countries?
          </h2>
          <p className="text-sm sm:text-base text-navy-200 max-w-xl mx-auto">
            Book a one-on-one session with our counsellors to evaluate country-specific post-study work rights, fee structures, and career horizons based on your profile.
          </p>
          <div>
            <Link
              href="/#counselling-form"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm bg-navy-950 hover:bg-navy-900 text-white border border-gold-500/40 transition-all shadow-subtle group"
            >
              <span>Get Free Comparison Counselling</span>
              <ArrowRight className="w-4 h-4 text-gold-400 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
