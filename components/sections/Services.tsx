"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { fadeUp, staggerContainer } from "@/components/motion/motion";
import { services } from "@/content/services";

/**
 * Servicios: 4 tarjetas mapeadas desde content/services.ts (nunca carrusel).
 * Rejilla 1 col en movil -> 2 col en `md` (2x2 natural en lg+). Cada tarjeta
 * entra con revelado escalonado al cruzar el viewport una sola vez.
 */
export function Services() {
  const reduce = useReducedMotion();

  const gridProps = reduce
    ? { initial: false as const }
    : {
        variants: staggerContainer,
        initial: "hidden" as const,
        whileInView: "show" as const,
        viewport: { once: true, margin: "0px 0px -10% 0px" },
      };

  const cardProps = reduce ? { initial: false as const } : { variants: fadeUp };

  return (
    <Section id="servicios">
      <header className="max-w-2xl">
        <MonoLabel index="01">Servicios</MonoLabel>
        <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight tracking-tight text-ink">
          Lo que hacemos y el riesgo que evita
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-smoke">
          Cuatro servicios concretos para negocios con datos que proteger. Sin
          humo: cada uno nombra que incluye y de que te protege.
        </p>
      </header>

      <motion.ul
        {...gridProps}
        className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-2"
      >
        {services.map((service) => (
          <motion.li
            key={service.id}
            {...cardProps}
            className="flex flex-col bg-paper p-8 transition-colors hover:bg-paper/60 lg:p-10"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                {service.title}
              </h3>
              <span
                aria-hidden="true"
                className="font-mono text-sm font-medium text-accent"
              >
                {service.index}
              </span>
            </div>

            <p className="mt-4 leading-relaxed text-smoke">{service.summary}</p>

            <ul className="mt-6 flex flex-col gap-3 border-t border-line pt-6">
              {service.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex gap-3 text-sm leading-relaxed text-ink"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-px w-4 shrink-0 bg-accent"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}

export default Services;
