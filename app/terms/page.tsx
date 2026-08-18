import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { FileText, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms & Conditions for Vikram Edu Consultants.",
};

export default function TermsPage() {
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
              <FileText className="w-3.5 h-3.5 text-gold-600" />
              <span>Legal Terms</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-display">
              Terms &amp; Conditions
            </h1>
            <p className="text-xs text-navy-500 mt-2">
              Last updated: August 2024
            </p>
          </div>

          <div className="space-y-6 text-sm text-navy-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-navy-800 font-display">1. Educational Advisory Scope</h2>
              <p>
                Vikram Edu Consultants provides overseas higher education advisory services, including profile assessments, university application support, document preparation advice, and visa guidance. Admission offers and visa grants remain at the sole discretion of the respective university admission committees and government immigration authorities.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-navy-800 font-display">2. Accuracy of Student Information</h2>
              <p>
                Students and parents are responsible for providing truthful, accurate, and complete academic, financial, and personal documentation. Vikram Edu Consultants assumes no liability for application rejections or visa refusals resulting from inaccurate or forged documentation provided by an applicant.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-navy-800 font-display">3. Third-Party University &amp; Embassy Policies</h2>
              <p>
                Tuition fees, entry requirements, visa regulations, and intake dates are subject to periodic changes by individual universities and embassy bodies. We strive to provide the most updated information, but students should verify official announcements during their application cycle.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-navy-800 font-display">4. Contact Information</h2>
              <p>
                For any inquiries regarding these terms, please contact:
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
