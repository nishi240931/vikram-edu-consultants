import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Globe,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Calendar,
  FileCheck2,
  ShieldCheck,
  Building,
  GraduationCap,
  Plane,
} from "lucide-react";
import { DESTINATIONS } from "@/lib/data/destinations";
import { UNIVERSITIES_BY_DESTINATION } from "@/lib/data/universities";
import { LeadingUniversities } from "@/components/destinations/LeadingUniversities";
import { HeroCounsellingForm } from "@/components/hero/HeroCounsellingForm";
import { cn } from "@/lib/utils";

interface Props {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return DESTINATIONS.map((dest) => ({
    slug: dest.slug,
  }));
}

export function generateMetadata({ params }: Props): Metadata {
  const dest = DESTINATIONS.find((d) => d.slug === params.slug);
  if (!dest) {
    return {
      title: "Destination Not Found",
    };
  }

  return {
    title: `Study in ${dest.name} | Complete Higher Education Guide`,
    description: `Comprehensive guide to studying in ${dest.name}. Explore universities, intakes, admission requirements, and visa guidance with Vikram Edu Consultants.`,
  };
}

export default function DestinationDetailPage({ params }: Props) {
  const dest = DESTINATIONS.find((d) => d.slug === params.slug);

  if (!dest) {
    notFound();
  }

  const universities = UNIVERSITIES_BY_DESTINATION[dest.slug] || [];

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-ivory-100 min-h-screen">
      
      {/* Top Destination Selector Bar with mobile horizontal scroll */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6">
        <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {DESTINATIONS.map((d) => {
            const isCurrent = d.slug === dest.slug;
            return (
              <Link
                key={d.slug}
                href={`/destinations/${d.slug}`}
                className={cn(
                  "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border shrink-0",
                  isCurrent
                    ? "bg-navy-900 text-white border-gold-500 shadow-subtle"
                    : "bg-white text-navy-800 border-ivory-300 hover:border-gold-400 hover:bg-ivory-50"
                )}
              >
                <span>{d.flag}</span>
                <span>{d.name}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 1. Destination Hero */}
      <section className="relative bg-navy-900 text-white py-16 lg:py-24 overflow-hidden border-y border-navy-800">
        <Image
          src={dest.heroImage}
          alt={`Study abroad in ${dest.name}`}
          fill
          priority
          className="object-cover opacity-25"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900/90 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-800/90 border border-gold-500/50 text-gold-400 text-xs font-bold uppercase tracking-wider">
              <span>{dest.flag}</span>
              <span>Study Destination Guide</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-display tracking-tight text-white">
              Study in <span className="text-gold-400">{dest.name}</span>
            </h1>

            <p className="text-base sm:text-xl text-navy-200 leading-relaxed font-light">
              {dest.tagline}
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href="#destination-enquiry"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm bg-navy-950 hover:bg-navy-900 text-white border border-gold-500/50 transition-all shadow-subtle group"
              >
                <span>Request {dest.name} Shortlist</span>
                <ArrowRight className="w-4 h-4 text-gold-400 transition-transform group-hover:translate-x-1" />
              </a>

              <Link
                href="/destinations"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors"
              >
                <span>View All Destinations</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        
        {/* 2. Overview & Why Study Here Grid */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-ivory-300 shadow-card space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
              Why Choose {dest.name}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-800 font-display mt-1">
              Higher Education in {dest.name}
            </h2>
            <p className="text-sm sm:text-base text-navy-600 mt-3 leading-relaxed max-w-4xl">
              {dest.overview}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {dest.whyStudyHere.map((point) => (
              <div
                key={point.title}
                className="p-5 rounded-2xl bg-ivory-50 border border-ivory-200 space-y-2 hover:border-gold-400/50 transition-colors"
              >
                <h3 className="text-base font-bold text-navy-800 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-gold-600 shrink-0" />
                  <span>{point.title}</span>
                </h3>
                <p className="text-xs sm:text-sm text-navy-600 leading-relaxed pl-7">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Intakes & Popular Courses Two-Column */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Popular Courses (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-card space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
                Academic Specializations
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-navy-800 font-display mt-0.5">
                Popular Courses in {dest.name}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {dest.popularCourses.map((course) => (
                <div
                  key={course}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-ivory-50 border border-ivory-200 text-xs sm:text-sm font-semibold text-navy-800"
                >
                  <GraduationCap className="w-4 h-4 text-gold-600 shrink-0" />
                  <span>{course}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Intakes & Key Timeline (5 cols) */}
          <div className="lg:col-span-5 bg-navy-800 text-white rounded-3xl p-6 sm:p-8 border border-navy-700 shadow-card space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Calendar className="w-6 h-6 text-gold-400" />
                <h3 className="text-xl font-bold font-display text-white">
                  Admission Intakes
                </h3>
              </div>
              
              <ul className="space-y-3 text-xs sm:text-sm text-navy-200">
                {dest.intakes.map((intake) => (
                  <li key={intake} className="flex items-start gap-2.5 bg-navy-900/60 p-3 rounded-xl border border-navy-700">
                    <span className="w-2 h-2 rounded-full bg-gold-400 mt-1.5 shrink-0" />
                    <span>{intake}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-[11px] text-navy-300 pt-2 border-t border-navy-700">
              💡 <em>Recommendation:</em> Apply 6 to 9 months before your preferred intake to secure university shortlists and early housing.
            </p>
          </div>

        </section>

        {/* 4. NEW: Leading Universities Section */}
        <LeadingUniversities
          universities={universities}
          destinationName={dest.name}
          isEurope={dest.slug === "europe"}
        />

        {/* 4. Application Journey & General Requirements */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-ivory-300 shadow-card space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gold-600">
              Admission Framework
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-800 font-display mt-1">
              Application &amp; Admission Journey
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Steps */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-navy-800">
                Application Sequence:
              </h3>
              <div className="space-y-2.5">
                {dest.applicationJourney.map((step, idx) => (
                  <div
                    key={step}
                    className="flex items-start gap-3 p-3 rounded-xl bg-ivory-50 border border-ivory-200 text-xs sm:text-sm text-navy-700"
                  >
                    <span className="w-5 h-5 rounded-full bg-navy-800 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* General Requirements */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-navy-800">
                General Documentation Checklist:
              </h3>
              <div className="space-y-2.5">
                {dest.generalRequirements.map((req) => (
                  <div
                    key={req}
                    className="flex items-start gap-3 p-3 rounded-xl bg-ivory-50 border border-ivory-200 text-xs sm:text-sm text-navy-700"
                  >
                    <FileCheck2 className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. How Vikram Edu Consultants Helps */}
        <section className="bg-gradient-to-br from-navy-800 to-navy-900 text-white rounded-3xl p-6 sm:p-10 border border-gold-500/40 shadow-elevated space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gold-400">
              Counselling Services
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-display mt-1">
              How Vikram Edu Consultants Assists Your {dest.name} Admission
            </h2>
            <p className="text-xs sm:text-sm text-navy-200 mt-2 max-w-3xl">
              We provide end-to-end guidance tailored specifically to {dest.name}&apos;s academic standards and visa regulations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {dest.consultancySupport.map((support) => (
              <div
                key={support}
                className="p-4 rounded-2xl bg-navy-950/70 border border-navy-700 text-xs sm:text-sm text-navy-100 flex items-start gap-3"
              >
                <Sparkles className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>{support}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Form Section */}
        <section id="destination-enquiry" className="max-w-4xl mx-auto pt-6 scroll-mt-28">
          <HeroCounsellingForm
            source={`destination_${dest.slug}`}
          />
        </section>

      </div>
    </div>
  );
}
