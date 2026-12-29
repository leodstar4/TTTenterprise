import type { Variants } from "framer-motion";

/**
 * Tokens de movimiento de Tiger Security (fuente de verdad del sistema de
 * animacion). Todos los componentes animados importan desde aqui para que el
 * easing, las duraciones y los variants sean consistentes en todo el sitio.
 *
 * Imports de animacion siempre desde "framer-motion".
 */

/**
 * Easing de marca: cubic-bezier(0.16, 1, 0.3, 1). Entrada rapida que desacelera
 * con suavidad (sensacion "premium", nada mecanico). Se usa en toda transicion
 * de entrada y en los cambios de estado de la navegacion.
 */
export const EASE_PREMIUM = [0.16, 1, 0.3, 1] as const;

/** Duraciones estandar en segundos. */
export const DURATION = {
  /** Entrada de bloques al viewport. */
  enter: 0.6,
  /** Micro-interacciones de hover (p. ej. el retorno magnetico). */
  hover: 0.3,
} as const;

/** Retraso entre hijos en un contenedor con revelado escalonado. */
export const STAGGER = 0.08;

/** Desplazamiento vertical inicial del revelado, en px. */
const REVEAL_Y = 16;

/**
 * Revelado base: aparece desde abajo con fundido. Estados "hidden" y "show"
 * para encadenar con un contenedor que haga stagger de sus hijos.
 */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: REVEAL_Y },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.enter, ease: EASE_PREMIUM },
  },
};

/**
 * Contenedor que escalona la aparicion de sus hijos. Combinar con `fadeUp`
 * (o cualquier variant con estados "hidden"/"show") en los elementos hijos.
 */
export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: STAGGER },
  },
};
