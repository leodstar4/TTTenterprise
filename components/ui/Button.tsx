"use client";

import type { ReactNode } from "react";
import { MagneticButton } from "@/components/motion/MagneticButton";

type ButtonVariant = "primary" | "secondary" | "inverse" | "ghost-dark";

type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  /** Si se pasa `href`, se renderiza como `<a>` (enlace-CTA); si no, `<button>`. */
  href?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  /** Muestra una flecha que se desliza al hacer hover. */
  arrow?: boolean;
  className?: string;
};

// Base compartida: foco visible SIEMPRE (anillo en accent), nunca outline:none
// sin reemplazo. El anillo usa el token de acento (uso permitido: foco).
const base =
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-xs px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.14em] transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

const byVariant: Record<ButtonVariant, string> = {
  primary:
    "bg-ink text-paper hover:bg-graphite focus-visible:ring-offset-paper",
  secondary:
    "border border-ink/15 bg-paper/60 text-ink backdrop-blur-sm hover:border-ink focus-visible:ring-offset-paper",
  // Para fondos oscuros: superficie hueso con texto tinta.
  inverse: "bg-paper text-ink hover:bg-line focus-visible:ring-offset-ink",
  "ghost-dark":
    "border border-paper/20 text-paper hover:border-paper/60 focus-visible:ring-offset-ink",
};

/** Flecha que sale por la derecha y entra una copia desde la izquierda. */
function Arrow() {
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex h-3.5 w-3.5 overflow-hidden"
    >
      {[0, 1].map((copy) => (
        <svg
          key={copy}
          viewBox="0 0 14 14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className={`absolute inset-0 h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            copy === 0
              ? "group-hover:translate-x-full"
              : "-translate-x-full group-hover:translate-x-0"
          }`}
        >
          <path d="M1 7h11M8 3l4 4-4 4" />
        </svg>
      ))}
    </span>
  );
}

/**
 * CTA de la marca. Envuelve `MagneticButton` para el hover magnetico discreto
 * (que ya respeta `prefers-reduced-motion`). Variantes `primary` (solido),
 * `secondary` (contorno), `inverse` y `ghost-dark` para fondos oscuros.
 */
export function Button({
  children,
  variant = "primary",
  href,
  type = "button",
  onClick,
  disabled = false,
  arrow = false,
  className,
}: ButtonProps) {
  const classes = [base, byVariant[variant], className]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span>{children}</span>
      {arrow ? <Arrow /> : null}
    </>
  );

  if (href) {
    return (
      <MagneticButton as="a" href={href} className={classes} onClick={onClick}>
        {content}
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
      {content}
    </MagneticButton>
  );
}

export default Button;
