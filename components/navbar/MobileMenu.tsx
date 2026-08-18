"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, Phone, Mail, MessageCircle, ArrowRight, Globe } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: { href: string; label: string }[];
}

export function MobileMenu({ isOpen, onClose, navLinks }: MobileMenuProps) {
  const pathname = usePathname();

  // Close on route change
  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  // Lock body scroll and handle Escape key
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "unset";
        window.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-navy-950/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over panel */}
      <div
        className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-elevated flex flex-col z-50 animate-in slide-in-from-right duration-300 border-l border-ivory-300"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation Menu"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-ivory-200">
          <Logo size="sm" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="p-2 rounded-lg text-navy-800 hover:bg-ivory-100 hover:text-gold-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 overflow-y-auto px-6 py-6 space-y-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center justify-between py-3 px-4 rounded-xl text-base font-semibold transition-all",
                  isActive
                    ? "bg-navy-800 text-gold-400 shadow-subtle"
                    : "text-navy-800 hover:bg-ivory-100 hover:text-navy-900"
                )}
              >
                <span>{link.label}</span>
                <ArrowRight
                  className={cn(
                    "w-4 h-4 transition-transform",
                    isActive ? "text-gold-400 translate-x-1" : "text-navy-400"
                  )}
                />
              </Link>
            );
          })}

          <div className="pt-4 pb-2">
            <div className="h-px bg-ivory-200" />
          </div>

          {/* Quick Consultation CTA */}
          <Link
            href="/#counselling-form"
            onClick={onClose}
            className="w-full mt-4 flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl font-bold bg-navy-800 text-white hover:bg-navy-900 shadow-card hover:shadow-gold transition-all border border-gold-500/30"
          >
            <span>Book Free Consultation</span>
            <ArrowRight className="w-4 h-4 text-gold-400" />
          </Link>

          {/* WhatsApp Direct Link */}
          <a
            href="https://wa.me/919885298821"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 transition-colors text-sm"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600" />
            <span>Chat on WhatsApp (98852 98821)</span>
          </a>
        </nav>

        {/* Footer info */}
        <div className="p-6 border-t border-ivory-200 bg-ivory-50 space-y-3">
          <div className="flex items-center gap-3 text-xs text-navy-700">
            <Phone className="w-4 h-4 text-gold-600 shrink-0" />
            <a href="tel:9885298821" className="hover:text-navy-900 font-medium">
              98852 98821
            </a>
          </div>
          <div className="flex items-center gap-3 text-xs text-navy-700">
            <Mail className="w-4 h-4 text-gold-600 shrink-0" />
            <a href="mailto:info@vikrameduconsultants.com" className="hover:text-navy-900 font-medium truncate">
              info@vikrameduconsultants.com
            </a>
          </div>
          <p className="text-[11px] text-navy-500 pt-2 border-t border-ivory-200">
            FF 1, Seetharama Residency, Yenamalakuduru, Vijayawada – 520007
          </p>
        </div>
      </div>
    </div>
  );
}
