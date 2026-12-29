"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, staggerContainer } from "./motion";

// Componentes motion estaticos (creados fuera de render para no resetear estado).
const MOTION_TAGS = {
  div: motion.div,
  section: motion.section,
  ul: motion.ul,
  li: motion.li,
} as const;

type RevealTag = keyof typeof MOTION_TAGS;

type RevealProps = {
  children: ReactNode;
  /** Etiqueta HTML a renderizar (por defecto `div`). */
  as?: RevealTag;
  className?: string;
  /**
   * Si es `true`, el bloque actua como contenedor y escalona la aparicion de
   * sus hijos (que deben ser `Reveal` u otros `motion` con variants
   * "hidden"/"show"). Si es `false` (por defecto), revela el bloque completo.
   */
  stagger?: boolean;
  /**
   * Margen del viewport para adelantar/retrasar el disparo (sintaxis de
   * `IntersectionObserver` rootMargin). Por defecto adelanta un poco la entrada.
   */
  margin?: string;
};

/**
 * Revela su contenido al entrar en el viewport con el fundido ascendente de la
 * marca (`fadeUp`) una sola vez.
 *
 * Regla `prefers-reduced-motion` (design B.7): si el usuario pide movimiento
 * reducido, el contenido se renderiza directamente en su estado final, SIN
 * aplicar jamas `initial={{ opacity: 0 }}`. Asi nunca queda contenido invisible
 * si el `IntersectionObserver` no dispara. Solo con movimiento normal se aplica
 * el estado oculto inicial y la animacion `whileInView`.
 */
export function Reveal({
  children,
  as,
  className,
  stagger = false,
  margin = "0px 0px -10% 0px",
}: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = MOTION_TAGS[as ?? "div"];
  const variants = stagger ? staggerContainer : fadeUp;

  if (reduce) {
    // Estado final directo: sin variante oculta, sin opacity:0 permanente.
    return (
      <MotionTag className={className} initial={false}>
        {children}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin }}
    >
      {children}
    </MotionTag>
  );
}

export default Reveal;
