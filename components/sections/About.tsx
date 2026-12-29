"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { fadeUp, staggerContainer } from "@/components/motion/motion";
import { team } from "@/content/team";

/**
 * Sobre nosotros: equipo de dos estudiantes por terminar la carrera, con tono
 * honesto y confiado. SIN clientes, logos, cifras ni testimonios inventados
 * (design B.8 / CA-7). Declara la etapa con franqueza.
 */
export function About() {
  const reduce = useReducedMotion();

  const gridProps = reduce
    ? { initial: false as const }
    : {
        variants: staggerContainer,
        initial: "hidden" as const,
        whileInView: "show" as const,
        viewport: { once: true, margin: "0px 0px -10% 0px" },
      };

  const itemProps = reduce ? { initial: false as const } : { variants: fadeUp };

  return (
    <Section id="nosotros">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <header className="max-w-xl">
          <MonoLabel index="03">Nosotros</MonoLabel>
          <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight tracking-tight text-ink">
            Dos socios tecnicos, empezando en serio
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-smoke">
            Somos un equipo de dos estudiantes por terminar la carrera que une
            auditoria de seguridad y desarrollo web seguro. Estamos en nuestros
            primeros proyectos: ofrecemos precios de entrada a cambio de casos de
            estudio y trabajamos con el mismo rigor con el que querriamos que
            trataran nuestros propios sistemas.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-smoke">
            No inventamos clientes ni cifras que no tenemos. Lo que ofrecemos es
            trabajo tecnico honesto, documentado y con reglas claras.
          </p>
        </header>

        <motion.ul {...gridProps} className="flex flex-col gap-px">
          {team.map((member) => (
            <motion.li
              key={member.role}
              {...itemProps}
              className="border-t border-line py-8 first:border-t-0 first:pt-0"
            >
              <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                {member.name}
              </h3>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-accent">
                {member.role}
              </p>
              <p className="mt-4 leading-relaxed text-smoke">{member.focus}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </Section>
  );
}

export default About;
