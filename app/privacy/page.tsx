import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Shield, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Vikram Edu Consultants.",
};

export default function PrivacyPage() {
  return (
    <div className="pt-32 sm:pt-36 pb-20 bg-ivory-100 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-navy-800 hover:text-gold-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-12 border border-ivory-300 shadow-card space-y-8 text-navy-800">
          
          <div className="border-b border-ivory-200 pb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ivory-100 text-navy-800 text-xs font-bold uppercase tracking-wider mb-3">
              <Shield className="w-3.5 h-3.5 text-gold-600" />
              <span>Legal Documentation</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-display">
              Privacy Policy
            </h1>
            <p className="text-xs text-navy-500 mt-2">
              Last updated: August 2024
            </p>
          </div>

          <div className="space-y-6 text-sm text-navy-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-navy-800 font-display">1. Information We Collect</h2>
              <p>
                At Vikram Edu Consultants, we collect personal information provided voluntarily by students and parents seeking study-abroad guidance. This includes your name, WhatsApp number, phone number, email address, academic background, course interests, and destination preferences.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-navy-800 font-display">2. How We Use Your Information</h2>
              <p>
                Your information is used strictly to:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Provide personalized educational counselling and university shortlists.</li>
                <li>Communicate with you regarding application deadlines, test requirements, and admission milestones.</li>
                <li>Process student enquiries submitted via our website forms or direct messaging.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-navy-800 font-display">3. Data Protection &amp; Confidentiality</h2>
              <p>
                We do not sell, rent, or trade your personal information with third parties for commercial marketing purposes. Data is accessed only by authorized counsellors and administrative staff to deliver our consultancy services.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-navy-800 font-display">4. Contact Us</h2>
              <p>
                If you have questions regarding this Privacy Policy or your personal information, please contact us at:
              </p>
              <div className="p-4 rounded-xl bg-ivory-50 border border-ivory-200 text-xs text-navy-800 space-y-1">
                <p><strong>Vikram Edu Consultants</strong></p>
                <p>FF 1, Seetharama Residency, Yenamalakuduru, Vijayawada – 520007</p>
                <p>Phone: 98852 98821 | Email: info@vikrameduconsultants.com</p>
              </div>
            </section>
          </div>

        </div>

      </div>
    </div>
  );
}
