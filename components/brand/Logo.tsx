import React from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  withLink?: boolean;
  priority?: boolean;
}

const SIZE_MAP = {
  sm: { width: 150, height: 48, imgWidth: 150, imgHeight: 48 },
  md: { width: 190, height: 58, imgWidth: 185, imgHeight: 56 },
  lg: { width: 230, height: 72, imgWidth: 220, imgHeight: 68 },
  xl: { width: 280, height: 86, imgWidth: 265, imgHeight: 80 },
};

/**
 * Official Vikram Edu Consultants Logo Component
 * Renders the official client-provided logo asset preserving exact proportions,
 * colors, and clear space.
 */
export function Logo({
  className,
  size = "md",
  withLink = true,
  priority = false,
}: LogoProps) {
  const config = SIZE_MAP[size];

  const logoContent = (
    <div className={cn("inline-flex items-center select-none group", className)}>
      <div className="relative overflow-hidden py-0.5 transition-transform duration-300 group-hover:scale-[1.02]">
        <Image
          src="/images/logo.png"
          alt="Vikram Edu Consultants"
          width={config.imgWidth}
          height={config.imgHeight}
          priority={priority}
          className="object-contain max-h-14 sm:max-h-14 w-auto drop-shadow-sm"
        />
      </div>
    </div>
  );

  if (withLink) {
    return (
      <Link
        href="/"
        aria-label="Vikram Edu Consultants Home"
        className="focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-lg inline-flex items-center"
      >
        {logoContent}
      </Link>
    );
  }

  return logoContent;
}

