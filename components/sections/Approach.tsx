"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Section } from "@/components/ui/Section";
import { EASE_PREMIUM } from "@/components/motion/motion";
import { approach } from "@/content/approach";

/**
 * Enfoque / proceso: linea de tiempo vertical cuyo trazo se rellena con el
 * scroll. Incluye de forma visible la regla legal critica del plan: ninguna
 * prueba sobre sistemas ajenos sin AUTORIZACION POR ESCRITO (paso 02), que se
 * destaca con un sello.
 */
export function Approach() {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 70%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <Section
      id="enfoque"
      className="relative overflow-hidden bg-graphite text-paper"
    >
      <div
        aria-hidden="true"
        className="bg-dots pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
      />

      <div className="relative grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <header className="max-w-md lg:sticky lg:top-[calc(var(--nav-h)+3rem)] lg:self-start">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-paper/60">
            <span className="text-paper">02</span>
            <span aria-hidden="true" className="text-accent">
              /
            </span>
            Enfoque
          </span>
          <h2 className="mt-5 font-display text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            Como trabajamos, paso a paso
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-paper/70">
            Un proceso corto y ordenado, pensado para que sepas en todo momento
            que estamos haciendo sobre tus sistemas y por que.
          </p>

          <div className="mt-10 hidden rounded-sm border border-paper/15 p-5 lg:block">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/50">
              Regla fija
            </p>
            <p className="mt-2 text-sm leading-relaxed text-paper/80">
              Ninguna prueba sobre tus sistemas sin una autorizacion firmada que
              defina alcance, ventanas de tiempo y limites.
            </p>
          </div>
        </header>

        <ol ref={listRef} className="relative flex flex-col gap-4">
          {/* Riel de la linea de tiempo y su relleno con el scroll */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-[19px] top-6 w-px bg-paper/15"
          />
          <motion.div
            aria-hidden="true"
            style={reduce ? undefined : { scaleY: progress }}
            className="absolute bottom-6 left-[19px] top-6 w-px origin-top bg-paper"
          />

          {approach.map((step) => {
            const isAuth = step.index === "02";
            const name = step.label.split("/ ")[1];
            return (
              <motion.li
                key={step.index}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                transition={{ duration: 0.7, ease: EASE_PREMIUM }}
                className="group relative grid grid-cols-[40px_1fr] gap-6"
              >
                <motion.span
                  aria-hidden="true"
                  initial={reduce ? false : { scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "0px 0px -25% 0px" }}
                  transition={{ duration: 0.5, ease: EASE_PREMIUM, delay: 0.1 }}
                  className="relative z-10 mt-6 flex h-10 w-10 items-center justify-center rounded-full border border-paper/25 bg-graphite font-mono text-xs text-paper"
                >
                  {step.index}
                </motion.span>

                <div
                  className={`rounded-md border p-6 transition-colors duration-500 sm:p-8 ${
                    isAuth
                      ? "border-paper/30 bg-paper/[0.06]"
                      : "border-paper/10 bg-paper/[0.02] hover:border-paper/25"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-paper/50">
                      <span className="text-accent">{step.index}</span> / {name}
                    </span>
                    {isAuth ? (
                      <span className="inline-flex items-center gap-2 rounded-full border border-accent/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                        <svg
                          viewBox="0 0 12 12"
                          aria-hidden="true"
                          className="h-3 w-3"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.3"
                        >
                          <rect x="2.5" y="5.5" width="7" height="5" rx="0.5" />
                          <path d="M4 5.5V4a2 2 0 014 0v1.5" />
                        </svg>
                        Obligatorio
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold tracking-tight sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-paper/70">
                    {step.body}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}

export default Approach;
