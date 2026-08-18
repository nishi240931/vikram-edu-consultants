import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight, Compass } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { DESTINATIONS } from "@/lib/data/destinations";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-white border-t border-navy-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-navy-800">
          
          {/* Brand Col (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <Logo size="md" />
            
            <p className="text-xs sm:text-sm text-navy-300 leading-relaxed max-w-sm">
              Vikram Edu Consultants is an international education consultancy helping students pursue undergraduate and postgraduate degrees across the globe with structured, profile-based guidance.
            </p>

            <div className="pt-2">
              <a
                href="https://wa.me/919885298821"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 text-xs font-semibold hover:bg-emerald-900/60 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>Quick WhatsApp: 98852 98821</span>
              </a>
            </div>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-navy-300">
              <li>
                <Link href="/" className="hover:text-gold-300 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/process" className="hover:text-gold-300 transition-colors">
                  7-Step Process
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="hover:text-gold-300 transition-colors">
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="/success-stories" className="hover:text-gold-300 transition-colors">
                  Success Stories
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold-300 transition-colors">
                  Contact &amp; Location
                </Link>
              </li>
              <li>
                <Link href="/#counselling-form" className="text-gold-400 hover:text-gold-300 font-semibold transition-colors">
                  Book Free Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Destinations (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400">
              Study Destinations
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-xs sm:text-sm text-navy-300">
              {DESTINATIONS.map((d) => (
                <li key={d.slug}>
                  <Link
                    href={`/destinations/${d.slug}`}
                    className="hover:text-gold-300 transition-colors flex items-center gap-1.5"
                  >
                    <span>{d.flag}</span>
                    <span>{d.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gold-400">
              Branch Office
            </h4>
            
            <div className="space-y-3 text-xs sm:text-sm text-navy-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <address className="not-italic leading-relaxed">
                  FF 1, Seetharama Residency,<br />
                  Yenamalakuduru,<br />
                  Vijayawada – 520007
                </address>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <a href="tel:9885298821" className="hover:text-gold-300 font-semibold">
                  98852 98821
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <a href="mailto:info@vikrameduconsultants.com" className="hover:text-gold-300 truncate">
                  info@vikrameduconsultants.com
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-navy-400">
          <p>
            © {currentYear} Vikram Edu Consultants. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-navy-200 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-navy-200 transition-colors">
              Terms &amp; Conditions
            </Link>
            <a href="tel:9885298821" className="hover:text-gold-400 text-gold-500 font-semibold">
              Call 98852 98821
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
