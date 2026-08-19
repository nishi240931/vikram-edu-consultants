"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RotateCcw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application Error:", error);
  }, [error]);

  return (
    <div className="pt-36 pb-24 bg-ivory-100 min-h-screen flex items-center justify-center">
      <div className="max-w-md mx-auto px-4 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center mx-auto shadow-subtle">
          <AlertCircle className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-rose-600">Application Notice</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-900 font-display">Something Went Wrong</h1>
          <p className="text-sm text-navy-600 leading-relaxed">
            An unexpected error occurred while loading this page. Please try refreshing or contact our team directly at 98852 98821.
          </p>
        </div>
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm bg-navy-800 text-white hover:bg-navy-950 border border-gold-500/40 shadow-subtle transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-gold-400" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-white text-navy-800 hover:bg-ivory-50 border border-ivory-300 shadow-subtle transition-all"
          >
            <span>Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
