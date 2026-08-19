"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2, Sparkles } from "lucide-react";
import {
  enquirySchema,
  type EnquiryFormData,
  STUDY_INTEREST_OPTIONS,
  DESTINATION_OPTIONS,
} from "@/lib/validations/enquirySchema";
import { cn } from "@/lib/utils";

interface HeroCounsellingFormProps {
  id?: string;
  source?: string;
  className?: string;
}

export function HeroCounsellingForm({
  id = "counselling-form",
  source = "hero_counselling",
  className,
}: HeroCounsellingFormProps) {
  const [submissionState, setSubmissionState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [submittedInfo, setSubmittedInfo] = useState<{ name: string; email: string } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      studyInterest: "Master's",
      country: "Not Sure",
      message: "",
      source: source,
    },
  });

  const onSubmit = async (data: EnquiryFormData) => {
    setSubmissionState("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...data, source }),
      });

      let result;
      try {
        result = await response.json();
      } catch (parseErr) {
        result = {
          success: false,
          error: "Unable to process request right now. Please call or WhatsApp us directly at 98852 98821.",
        };
      }

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Something went wrong. Please try again or contact us directly at 98852 98821.");
      }

      setSubmittedInfo({ name: data.name, email: data.email });
      setSubmissionState("success");
      reset();
    } catch (err: any) {
      console.error("Form submission error:", err);
      setSubmissionState("error");
      setErrorMessage(err.message || "Something went wrong. Please try again or contact us directly.");
    }
  };

  return (
    <div
      id={id}
      className={cn(
        "relative w-full bg-white rounded-2xl p-6 sm:p-8 shadow-card border border-ivory-300 scroll-mt-28 transition-all",
        className
      )}
    >
      {/* Decorative top accent */}
      <div className="absolute top-0 left-8 right-8 h-1 bg-gradient-to-r from-navy-800 via-gold-500 to-navy-800 rounded-t-full" />

      {/* Header */}
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-50 border border-gold-200/70 text-gold-700 text-xs font-semibold mb-2.5">
          <Sparkles className="w-3.5 h-3.5 text-gold-600" />
          <span>100% Free 1-on-1 Guidance</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-navy-800 font-display tracking-tight">
          Let&apos;s Find Your Best Study-Abroad Path
        </h2>
        <p className="text-xs sm:text-sm text-navy-600 mt-1.5 leading-relaxed">
          Tell us a little about your goals and we&apos;ll help you identify the right direction.
        </p>
      </div>

      {/* Success State */}
      {submissionState === "success" ? (
        <div className="py-8 px-4 text-center space-y-4 animate-in fade-in zoom-in-95 duration-300">
          <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-600 border border-emerald-200">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-navy-800">
              Thank You{submittedInfo?.name ? `, ${submittedInfo.name}` : ""}!
            </h3>
            <p className="text-sm text-navy-600 leading-relaxed max-w-sm mx-auto">
              Your enquiry has been received. We&apos;ve sent a confirmation email to{" "}
              <span className="font-semibold text-navy-900">{submittedInfo?.email}</span>. Our counselling team will review your details and contact you shortly.
            </p>
          </div>
          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                setSubmittedInfo(null);
                setSubmissionState("idle");
              }}
              className="text-xs font-semibold text-navy-700 hover:text-gold-600 underline underline-offset-4 cursor-pointer"
            >
              Submit another query
            </button>
          </div>
        </div>
      ) : (
        /* Form */
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          {/* Error Banner */}
          {submissionState === "error" && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-semibold">Submission Note</p>
                <p className="text-rose-700 mt-0.5">{errorMessage}</p>
              </div>
            </div>
          )}

          {/* Field 1: Name */}
          <div>
            <label htmlFor="hero-name" className="block text-xs font-bold text-navy-900 uppercase tracking-wider mb-1.5">
              Name <span className="text-gold-600">*</span>
            </label>
            <input
              id="hero-name"
              type="text"
              placeholder="Enter your name"
              {...register("name")}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className={cn(
                "w-full px-4 py-3 rounded-xl text-sm bg-ivory-50/70 border text-navy-950 placeholder:text-navy-400 transition-all focus:outline-none focus:bg-white focus:border-navy-800 focus:ring-2 focus:ring-gold-500/40",
                errors.name ? "border-rose-400 bg-rose-50/20" : "border-ivory-300 hover:border-navy-400"
              )}
            />
            {errors.name && (
              <p id="name-error" className="text-rose-600 text-xs mt-1 flex items-center gap-1 font-medium">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Field 2: Email Address */}
          <div>
            <label htmlFor="hero-email" className="block text-xs font-bold text-navy-900 uppercase tracking-wider mb-1.5">
              Email Address <span className="text-gold-600">*</span>
            </label>
            <input
              id="hero-email"
              type="email"
              placeholder="Enter your email address"
              {...register("email")}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={cn(
                "w-full px-4 py-3 rounded-xl text-sm bg-ivory-50/70 border text-navy-950 placeholder:text-navy-400 transition-all focus:outline-none focus:bg-white focus:border-navy-800 focus:ring-2 focus:ring-gold-500/40",
                errors.email ? "border-rose-400 bg-rose-50/20" : "border-ivory-300 hover:border-navy-400"
              )}
            />
            {errors.email && (
              <p id="email-error" className="text-rose-600 text-xs mt-1 flex items-center gap-1 font-medium">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Field 3: WhatsApp Number */}
          <div>
            <label htmlFor="hero-phone" className="block text-xs font-bold text-navy-900 uppercase tracking-wider mb-1.5">
              WhatsApp Number <span className="text-gold-600">*</span>
            </label>
            <input
              id="hero-phone"
              type="tel"
              placeholder="Enter your WhatsApp number"
              {...register("phone")}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              className={cn(
                "w-full px-4 py-3 rounded-xl text-sm bg-ivory-50/70 border text-navy-950 placeholder:text-navy-400 transition-all focus:outline-none focus:bg-white focus:border-navy-800 focus:ring-2 focus:ring-gold-500/40",
                errors.phone ? "border-rose-400 bg-rose-50/20" : "border-ivory-300 hover:border-navy-400"
              )}
            />
            {errors.phone && (
              <p id="phone-error" className="text-rose-600 text-xs mt-1 flex items-center gap-1 font-medium">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Field 3: What do you want to study? */}
          <div>
            <label htmlFor="hero-study" className="block text-xs font-bold text-navy-900 uppercase tracking-wider mb-1.5">
              What do you want to study? <span className="text-gold-600">*</span>
            </label>
            <select
              id="hero-study"
              {...register("studyInterest")}
              aria-invalid={Boolean(errors.studyInterest)}
              className="w-full px-4 py-3 rounded-xl text-sm bg-ivory-50/70 border border-ivory-300 text-navy-950 transition-all focus:outline-none focus:bg-white focus:border-navy-800 focus:ring-2 focus:ring-gold-500/40 hover:border-navy-400 cursor-pointer"
            >
              {STUDY_INTEREST_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {errors.studyInterest && (
              <p className="text-rose-600 text-xs mt-1 font-medium">{errors.studyInterest.message}</p>
            )}
          </div>

          {/* Field 4: Which country are you considering? */}
          <div>
            <label htmlFor="hero-country" className="block text-xs font-bold text-navy-900 uppercase tracking-wider mb-1.5">
              Which country are you considering? <span className="text-gold-600">*</span>
            </label>
            <select
              id="hero-country"
              {...register("country")}
              aria-invalid={Boolean(errors.country)}
              className="w-full px-4 py-3 rounded-xl text-sm bg-ivory-50/70 border border-ivory-300 text-navy-950 transition-all focus:outline-none focus:bg-white focus:border-navy-800 focus:ring-2 focus:ring-gold-500/40 hover:border-navy-400 cursor-pointer"
            >
              {DESTINATION_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === "Not Sure" ? "Not Sure (Help Me Choose)" : opt}
                </option>
              ))}
            </select>
            {errors.country && (
              <p className="text-rose-600 text-xs mt-1 font-medium">{errors.country.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting || submissionState === "loading"}
              className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-bold text-sm text-white bg-navy-800 hover:bg-navy-950 active:scale-[0.99] border border-gold-500/40 shadow-card hover:shadow-gold transition-all duration-300 group disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting || submissionState === "loading" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-gold-400" />
                  <span>Submitting Details...</span>
                </>
              ) : (
                <>
                  <span>Get My Personalized Guidance</span>
                  <ArrowRight className="w-4 h-4 text-gold-400 transition-transform duration-200 group-hover:translate-x-1" />
                </>
              )}
            </button>
          </div>

          <p className="text-[11px] text-center text-navy-500/80 pt-1">
            🔒 Your contact information is safe with us. No spam guarantee.
          </p>
        </form>
      )}
    </div>
  );
}
