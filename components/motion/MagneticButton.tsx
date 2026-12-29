"use client";

import {
  useRef,
  type ComponentType,
  type PointerEvent,
  type ReactNode,
} from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { EASE_PREMIUM } from "./motion";

/** Desplazamiento maximo del contenido hacia el cursor, en px (sutil). */
const MAX_OFFSET = 7;

// Componentes motion estaticos (creados fuera de render para no resetear estado).
const MOTION_TAGS = {
  button: motion.button,
  a: motion.a,
} as const;

type MagneticTag = keyof typeof MOTION_TAGS;

type MagneticButtonProps = {
  children: ReactNode;
  /** Etiqueta a renderizar; por defecto `button`. */
  as?: MagneticTag;
  className?: string;
} & Record<string, unknown>;

/**
 * Hover magnetico discreto: traslada ligeramente el contenido hacia el cursor
 * y lo devuelve al centro al salir, con un spring suave. El desplazamiento es
 * pequeno (<= 7px) para que resulte elegante, no llamativo.
 *
 * `prefers-reduced-motion` (design B.7): si el usuario pide movimiento
 * reducido, no se registran listeners de puntero y el elemento se renderiza
 * estatico.
 */
export function MagneticButton({
  children,
  as = "button",
  className,
  ...rest
}: MagneticButtonProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 200, damping: 15, mass: 0.5 });

  // El tag concreto varia (button|a); sus firmas de ref difieren. Como solo
  // usamos APIs comunes de HTMLElement (getBoundingClientRect), lo tratamos
  // como un componente de props laxas para unificar el ref.
  const MotionTag = MOTION_TAGS[as] as ComponentType<Record<string, unknown>>;

  if (reduce) {
    return (
      <MotionTag ref={ref} className={className} {...rest}>
        {children}
      </MotionTag>
    );
  }

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const relX = event.clientX - (rect.left + rect.width / 2);
    const relY = event.clientY - (rect.top + rect.height / 2);
    // Normaliza por la mitad del tamano y limita al desplazamiento maximo.
    const offsetX = (relX / (rect.width / 2)) * MAX_OFFSET;
    const offsetY = (relY / (rect.height / 2)) * MAX_OFFSET;
    x.set(Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, offsetX)));
    y.set(Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, offsetY)));
  }

  function handlePointerLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <MotionTag
      ref={ref}
      className={className}
      style={{ x: springX, y: springY }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      transition={{ duration: 0.3, ease: EASE_PREMIUM }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

export default MagneticButton;
