import React, { forwardRef } from "react";
import type { LucideProps } from "lucide-react";

/**
 * Símbolo oficial de KICK, tomado del recurso publicado en su página de marca:
 * https://static.kick.com/kick-logo.svg
 *
 * Se conserva como SVG inline para que el icono no dependa de un dominio
 * externo y funcione de forma consistente en todos los botones del sitio.
 */
export const KickIcon = forwardRef<SVGSVGElement, LucideProps>(({ className = "w-4 h-4", fill = "#53FC18", ...props }, ref) => {
  return (
    <svg
      ref={ref}
      viewBox="0 0 20.52 24"
      fill={fill}
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        fillRule="evenodd"
        d="M0 .028h7.7v5.32h2.561v-2.66h2.562V.028h7.7v7.996H17.96v2.66h-2.562v2.66h2.562v2.66h2.562V24h-7.699v-2.66h-2.562v-2.66H7.7V24H0V.028Z"
        clipRule="evenodd"
      />
    </svg>
  );
});

KickIcon.displayName = "KickIcon";
