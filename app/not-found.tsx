import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="pt-36 pb-24 bg-ivory-100 min-h-screen flex items-center justify-center">
      <div className="max-w-md mx-auto px-4 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-navy-800 text-gold-400 flex items-center justify-center mx-auto shadow-card">
          <Compass className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-gold-600">Error 404</span>
          <h1 className="text-3xl font-extrabold text-navy-900 font-display">Page Not Found</h1>
          <p className="text-sm text-navy-600 leading-relaxed">
            The page you are looking for might have been moved, removed, or is temporarily unavailable.
          </p>
        </div>
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm bg-navy-800 text-white hover:bg-navy-950 border border-gold-500/40 shadow-subtle transition-all"
          >
            <ArrowLeft className="w-4 h-4 text-gold-400" />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
