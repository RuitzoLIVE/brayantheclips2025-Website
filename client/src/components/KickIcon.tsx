import React, { forwardRef } from "react";
import type { LucideProps } from "lucide-react";

export const KickIcon = forwardRef<SVGSVGElement, LucideProps>(({ className = "w-4 h-4", ...props }, ref) => {
  return (
    <svg
      ref={ref}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M3 4h4v4h4v4h2V8h4V4h4v16h-4v-4h-4v-4h-2v4H7v4H3V4z" />
    </svg>
  );
});

KickIcon.displayName = "KickIcon";
