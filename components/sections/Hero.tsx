"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Monogram } from "@/components/brand/Monogram";
import { Button } from "@/components/ui/Button";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { fadeUp, staggerContainer } from "@/components/motion/motion";
import { site } from "@/content/site";

/**
 * Hero: unica seccion que emite `<h1>` (invariante de un solo h1, design B.12).
 * El monograma grande actua como elemento grafico; el contenido entra con un
 * revelado escalonado AL CARGAR (no al entrar en viewport, ya esta a la vista).
 *
 * `prefers-reduced-motion`: el contenedor arranca en estado final sin variante
 * oculta, igual que la regla de `Reveal`, para no dejar contenido invisible.
 */
export function Hero() {
  const reduce = useReducedMotion();

  const containerProps = reduce
    ? { initial: false as const }
    : {
        variants: staggerContainer,
        initial: "hidden" as const,
        animate: "show" as const,
      };

  const itemProps = reduce ? { initial: false as const } : { variants: fadeUp };

  return (
    <section
      id="top"
      aria-label="Inicio"
      className="relative w-full overflow-hidden pt-[calc(var(--nav-h)+4rem)] pb-24 sm:pb-28 lg:pb-36"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:gap-8 lg:px-10">
        <motion.div {...containerProps} className="max-w-2xl">
          <motion.div {...itemProps}>
            <MonoLabel index="00">Ciberseguridad para PyMEs</MonoLabel>
          </motion.div>

          <motion.h1
            {...itemProps}
            className="mt-6 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.05] tracking-tight text-ink"
          >
            Que nadie se lleve los datos de tus clientes.
          </motion.h1>

          <motion.p
            {...itemProps}
            className="mt-6 max-w-xl text-lg leading-relaxed text-smoke"
          >
            {site.name} audita, endurece y construye la seguridad de tu negocio
            con trabajo tecnico y lenguaje claro. Empezamos por el riesgo que
            quieres evitar, no por la tecnologia.
          </motion.p>

          <motion.div
            {...itemProps}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Button href="#contacto" variant="primary">
              Solicita una auditoria
            </Button>
            <Button href="#servicios" variant="secondary">
              Ver servicios
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          {...(reduce
            ? { initial: false as const }
            : {
                variants: fadeUp,
                initial: "hidden" as const,
                animate: "show" as const,
              })}
          className="hidden justify-self-end text-ink lg:block"
          aria-hidden="true"
        >
          <Monogram decorative size={220} />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
