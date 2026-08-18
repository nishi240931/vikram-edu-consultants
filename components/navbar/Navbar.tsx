"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ArrowRight, Phone, MessageCircle } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { MobileMenu } from "./MobileMenu";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/process", label: "Process" },
  { href: "/destinations", label: "Destinations" },
  { href: "/success-stories", label: "Success Stories" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-200",
          isScrolled
            ? "bg-white/98 backdrop-blur-md shadow-card border-b border-ivory-300 py-2.5"
            : "bg-ivory-100/98 backdrop-blur-md border-b border-ivory-200 py-3.5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo with clean presence */}
            <Logo size="md" priority />

            {/* Desktop Navigation with improved spacing and active states */}
            <nav className="hidden md:flex items-center gap-1.5 lg:gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "px-3.5 py-2 rounded-lg text-sm font-semibold tracking-tight transition-all duration-200 relative group",
                      isActive
                        ? "text-navy-900 font-bold bg-navy-900/5"
                        : "text-navy-700 hover:text-navy-950 hover:bg-navy-900/5"
                    )}
                  >
                    <span>{link.label}</span>
                    {isActive ? (
                      <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gold-500 rounded-full" />
                    ) : (
                      <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gold-500 rounded-full opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100 transition-all duration-200" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Phone quick link */}
              <a
                href="tel:9885298821"
                className="inline-flex items-center gap-2 text-xs font-bold text-navy-800 hover:text-navy-950 px-3 py-2 rounded-lg hover:bg-navy-800/5 transition-colors tracking-tight"
                title="Call 98852 98821"
              >
                <Phone className="w-3.5 h-3.5 text-gold-600" />
                <span>98852 98821</span>
              </a>

              {/* Consultation CTA */}
              <Link
                href="/#counselling-form"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-navy-800 hover:bg-navy-900 border border-gold-500/30 shadow-subtle hover:shadow-gold transition-all duration-300 group"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-400 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex items-center gap-2 md:hidden">
              <Link
                href="/#counselling-form"
                className="inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-navy-800 border border-gold-500/30"
              >
                Consult Free
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open main menu"
                className="p-2 rounded-lg text-navy-800 hover:bg-ivory-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navLinks={NAV_LINKS}
      />
    </>
  );
}
