"use client";

import React from "react";
import { Phone, Mail, MapPin, MessageCircle, ArrowRight, Clock, ShieldCheck } from "lucide-react";
import { HeroCounsellingForm } from "../hero/HeroCounsellingForm";

export function ContactSection() {
  return (
    <section id="contact-section" className="py-20 sm:py-24 bg-navy-800 text-white relative overflow-hidden">
      {/* Subtle Gold/Compass Background Linework */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10" aria-hidden="true">
        <svg className="absolute -right-20 -bottom-20 w-[600px] h-[600px]" viewBox="0 0 600 600" fill="none">
          <circle cx="300" cy="300" r="280" stroke="#D6A32A" strokeWidth="2" strokeDasharray="8 8" />
          <circle cx="300" cy="300" r="180" stroke="#FFFFFF" strokeWidth="1" />
          <path d="M300 40L320 280L300 320L280 280Z" fill="#D6A32A" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-900 border border-gold-500/40 text-gold-400 text-xs font-bold uppercase tracking-wider mb-3">
            <span>Direct Counselling Support</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-display tracking-tight">
            Let&apos;s Plan Your Study Abroad Journey
          </h2>
          <p className="text-sm sm:text-base text-navy-200 mt-3 leading-relaxed">
            Tell us about your goals and we&apos;ll help you understand your next steps.
          </p>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Official Contact Details & Direct Actions (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
                Visit or Reach Out to Our Branch Office
              </h3>
              <p className="text-xs sm:text-sm text-navy-200 leading-relaxed">
                Connect directly with our senior study-abroad advisors in Vijayawada for personalized one-on-one profile assessments and application guidance.
              </p>
            </div>

            <div className="space-y-3">
              {/* Phone Card */}
              <a
                href="tel:9885298821"
                className="flex items-center gap-4 p-4 rounded-2xl bg-navy-900/80 hover:bg-navy-900 border border-navy-700 hover:border-gold-500/60 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 text-gold-400 border border-gold-500/30 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-gold-400 uppercase tracking-wider">Phone Support</div>
                  <div className="text-base font-bold text-white group-hover:text-gold-300 transition-colors">
                    98852 98821
                  </div>
                </div>
              </a>

              {/* WhatsApp Card */}
              <a
                href="https://wa.me/919885298821"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-navy-900/80 hover:bg-navy-900 border border-navy-700 hover:border-emerald-500/60 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">WhatsApp Direct</div>
                  <div className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                    Chat on WhatsApp (98852 98821)
                  </div>
                </div>
              </a>

              {/* Email Card */}
              <a
                href="mailto:info@vikrameduconsultants.com"
                className="flex items-center gap-4 p-4 rounded-2xl bg-navy-900/80 hover:bg-navy-900 border border-navy-700 hover:border-gold-500/60 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 text-gold-400 border border-gold-500/30 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-gold-400 uppercase tracking-wider">Official Email</div>
                  <div className="text-sm sm:text-base font-bold text-white group-hover:text-gold-300 transition-colors truncate">
                    info@vikrameduconsultants.com
                  </div>
                </div>
              </a>

              {/* Address Card */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-navy-900/80 border border-navy-700">
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 text-gold-400 border border-gold-500/30 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-gold-400 uppercase tracking-wider">Branch Office</div>
                  <address className="not-italic text-xs sm:text-sm text-navy-200 leading-relaxed mt-0.5">
                    FF 1, Seetharama Residency,<br />
                    Yenamalakuduru,<br />
                    Vijayawada – 520007
                  </address>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Consultation Form (7 cols) */}
          <div className="lg:col-span-7">
            <HeroCounsellingForm
              id="footer-counselling-form"
              source="contact_section"
              className="border-navy-700"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
