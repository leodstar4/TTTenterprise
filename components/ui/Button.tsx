"use client";

import type { ReactNode } from "react";
import { MagneticButton } from "@/components/motion/MagneticButton";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  /** Si se pasa `href`, se renderiza como `<a>` (enlace-CTA); si no, `<button>`. */
  href?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
};

// Base compartida: foco visible SIEMPRE (anillo en accent), nunca outline:none
// sin reemplazo. El anillo usa el token de acento (uso permitido: foco).
const base =
  "inline-flex items-center justify-center gap-2 rounded-xs px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:cursor-not-allowed disabled:opacity-50";

const byVariant: Record<ButtonVariant, string> = {
  primary: "bg-ink text-paper hover:bg-graphite",
  secondary: "border border-line text-ink hover:border-ink",
};

/**
 * CTA de la marca. Envuelve `MagneticButton` para el hover magnetico discreto
 * (que ya respeta `prefers-reduced-motion`). Dos variantes: `primary` (solido)
 * y `secondary` (contorno). Siempre con indicador de foco visible en `accent`.
 */
export function Button({
  children,
  variant = "primary",
  href,
  type = "button",
  onClick,
  disabled = false,
  className,
}: ButtonProps) {
  const classes = [base, byVariant[variant], className]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <MagneticButton as="a" href={href} className={classes} onClick={onClick}>
        {children}
      </MagneticButton>
    );
  }

  return (
    <MagneticButton
      as="button"
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </MagneticButton>
  );
}

export default Button;
