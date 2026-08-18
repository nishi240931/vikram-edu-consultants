import React from "react";
import type { Metadata } from "next";
import { Phone, Mail, MapPin, MessageCircle, Clock, CheckCircle2, ArrowRight } from "lucide-react";
import { HeroCounsellingForm } from "@/components/hero/HeroCounsellingForm";

export const metadata: Metadata = {
  title: "Contact Vikram Edu Consultants | Branch Office in Vijayawada",
  description:
    "Get in touch with Vikram Edu Consultants in Vijayawada. Call 98852 98821, WhatsApp us, or visit our office at Seetharama Residency, Yenamalakuduru.",
};

export default function ContactPage() {
  return (
    <div className="pt-32 sm:pt-36 pb-20 bg-ivory-100 min-h-screen">
      
      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-800 text-gold-400 text-xs font-bold uppercase tracking-wider mb-4 shadow-subtle">
          <MapPin className="w-3.5 h-3.5 text-gold-400" />
          <span>Vijayawada Branch Office</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-navy-900 font-display tracking-tight max-w-3xl mx-auto">
          Connect With Our Study-Abroad Counsellors
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-navy-600 mt-3.5 max-w-2xl mx-auto leading-relaxed">
          Whether you have questions about country selection, test requirements, or visa processes, our senior team is here to assist you.
        </p>
      </section>

      {/* Main Grid: Details on Left, Form on Right */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Office & Direct Contact Options (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Cards */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-ivory-300 shadow-card space-y-5">
              <h2 className="text-xl font-bold text-navy-800 font-display">
                Branch Office Information
              </h2>

              <div className="space-y-4">
                {/* Address */}
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-ivory-50 border border-ivory-200">
                  <div className="w-12 h-12 rounded-xl bg-navy-800 text-gold-400 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gold-700">
                      Office Address
                    </h3>
                    <address className="not-italic text-sm text-navy-800 font-medium leading-relaxed mt-0.5">
                      FF 1, Seetharama Residency,<br />
                      Yenamalakuduru,<br />
                      Vijayawada – 520007
                    </address>
                  </div>
                </div>

                {/* Phone */}
                <a
                  href="tel:9885298821"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-ivory-50 hover:bg-ivory-100 border border-ivory-200 hover:border-gold-400/60 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-navy-800 text-gold-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gold-700">
                      Direct Phone
                    </h3>
                    <div className="text-base font-bold text-navy-800 group-hover:text-navy-950 transition-colors">
                      98852 98821
                    </div>
                    <span className="text-[11px] text-navy-500">Tap to call</span>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/919885298821"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                      WhatsApp Chat
                    </h3>
                    <div className="text-base font-bold text-emerald-950">
                      98852 98821
                    </div>
                    <span className="text-[11px] text-emerald-700">Tap to open WhatsApp</span>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:info@vikrameduconsultants.com"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-ivory-50 hover:bg-ivory-100 border border-ivory-200 hover:border-gold-400/60 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-navy-800 text-gold-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gold-700">
                      Email Inquiry
                    </h3>
                    <div className="text-sm sm:text-base font-bold text-navy-800 group-hover:text-navy-950 transition-colors truncate">
                      info@vikrameduconsultants.com
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Directions / Map Helper */}
            <div className="bg-white rounded-3xl p-6 border border-ivory-300 shadow-subtle space-y-3">
              <h3 className="text-sm font-bold text-navy-800 font-display">
                Visiting Our Office in Yenamalakuduru
              </h3>
              <p className="text-xs text-navy-600 leading-relaxed">
                Our branch office is conveniently located at Seetharama Residency, Yenamalakuduru, Vijayawada. We recommend scheduling an appointment in advance for one-on-one document evaluations.
              </p>
              <a
                href="https://maps.google.com/?q=Yenamalakuduru+Vijayawada+520007"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-800 hover:text-gold-600 transition-colors"
              >
                <span>Open in Google Maps</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

          {/* Right Column: High-Conversion Form (7 cols) */}
          <div className="lg:col-span-7">
            <HeroCounsellingForm source="contact_page" />
          </div>

        </div>
      </section>

    </div>
  );
}
