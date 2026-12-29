"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { fadeUp, staggerContainer } from "@/components/motion/motion";
import { approach } from "@/content/approach";

/**
 * Enfoque / proceso: pasos numerados con etiquetas mono y detalle de
 * ingenieria. Incluye de forma visible la regla legal critica del plan: ninguna
 * prueba sobre sistemas ajenos sin AUTORIZACION POR ESCRITO (paso 02).
 */
export function Approach() {
  const reduce = useReducedMotion();

  const listProps = reduce
    ? { initial: false as const }
    : {
        variants: staggerContainer,
        initial: "hidden" as const,
        whileInView: "show" as const,
        viewport: { once: true, margin: "0px 0px -10% 0px" },
      };

  const stepProps = reduce ? { initial: false as const } : { variants: fadeUp };

  return (
    <Section id="enfoque" className="bg-graphite text-paper">
      <header className="max-w-2xl">
        <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-paper/60">
          <span aria-hidden="true" className="text-accent">
            /
          </span>
          Enfoque
        </span>
        <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight tracking-tight">
          Como trabajamos, paso a paso
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-paper/70">
          Un proceso corto y ordenado, pensado para que sepas en todo momento
          que estamos haciendo sobre tus sistemas y por que.
        </p>
      </header>

      <motion.ol {...listProps} className="mt-14 flex flex-col">
        {approach.map((step) => (
          <motion.li
            key={step.index}
            {...stepProps}
            className="grid grid-cols-1 gap-4 border-t border-paper/15 py-8 md:grid-cols-[auto_1fr] md:gap-12"
          >
            <span className="font-mono text-sm font-medium uppercase tracking-[0.18em] text-paper/60">
              <span aria-hidden="true" className="text-accent">
                {step.index}
              </span>{" "}
              / {step.label.split("/ ")[1]}
            </span>
            <div className="max-w-2xl">
              <h3 className="font-display text-xl font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-3 leading-relaxed text-paper/70">{step.body}</p>
            </div>
          </motion.li>
        ))}
      </motion.ol>
    </Section>
  );
}

export default Approach;
