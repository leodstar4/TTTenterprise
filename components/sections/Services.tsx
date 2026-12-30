"use client";

import type { PointerEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { fadeUp, staggerContainer } from "@/components/motion/motion";
import { services } from "@/content/services";

// Actualiza la posicion del foco de luz via variables CSS (sin re-render).
function trackPointer(event: PointerEvent<HTMLElement>) {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  el.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

/**
 * Servicios: 4 tarjetas mapeadas desde content/services.ts (nunca carrusel).
 * Rejilla 1 col en movil -> 2 col en `md`. Cada tarjeta tiene icono propio,
 * foco de luz que sigue al cursor y el riesgo concreto que evita.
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
    <Section id="servicios" className="relative">
      <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1.2fr_1fr]">
        <header className="max-w-2xl">
          <MonoLabel index="01">Servicios</MonoLabel>
          <h2 className="mt-5 font-display text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
            Lo que hacemos y el riesgo que evita
          </h2>
        </header>
        <p className="max-w-md text-lg leading-relaxed text-smoke lg:justify-self-end">
          Cuatro servicios concretos para negocios con datos que proteger. Sin
          humo: cada uno nombra que incluye y de que te protege.
        </p>
      </div>

      <motion.ul
        {...gridProps}
        className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        {services.map((service) => (
          <motion.li
            key={service.id}
            {...cardProps}
            onPointerMove={reduce ? undefined : trackPointer}
            className="group relative flex flex-col overflow-hidden rounded-md border border-line bg-paper p-8 transition-[border-color,transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_24px_60px_-30px_rgb(10_10_10/0.35)] lg:p-10"
          >
            {/* Foco de luz que sigue al cursor */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--color-ink) 5%, transparent), transparent 60%)",
              }}
            />
            {/* Numero grande de fondo */}
            <span
              aria-hidden="true"
              className="text-outline pointer-events-none absolute -right-2 -top-6 font-display text-[8rem] font-semibold leading-none opacity-[0.12] transition-opacity duration-500 [--outline-color:var(--color-ink)] group-hover:opacity-25"
            >
              {service.index}
            </span>

            <div className="relative flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-sm border border-line bg-paper text-ink transition-colors duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                <ServiceIcon id={service.id} className="h-6 w-6" />
              </span>
              <span className="font-mono text-xs font-medium text-smoke">
                <span className="text-accent">{service.index}</span> / 04
              </span>
            </div>

            <h3 className="relative mt-8 font-display text-2xl font-semibold tracking-tight text-ink">
              {service.title}
            </h3>

            <p className="relative mt-4 leading-relaxed text-smoke">
              {service.summary}
            </p>

            <ul className="relative mt-6 flex flex-col gap-3 border-t border-line pt-6">
              {service.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex gap-3 text-sm leading-relaxed text-ink"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-px w-4 shrink-0 bg-ink/40 transition-all duration-500 group-hover:w-6 group-hover:bg-accent"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <p className="relative mt-auto pt-8">
              <span className="flex items-start gap-3 rounded-sm bg-ink/[0.04] px-4 py-3 text-sm text-ink">
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] leading-5 text-smoke">
                  Evita
                </span>
                <span className="leading-5">{service.risk}</span>
              </span>
            </p>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}

export default Services;
