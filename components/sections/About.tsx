"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { fadeUp, staggerContainer } from "@/components/motion/motion";
import { team } from "@/content/team";

// Compromisos: reformulan lo ya dicho en el sitio (sin cifras ni promesas
// nuevas): trabajo documentado, autorizacion escrita, lenguaje claro.
const COMMITMENTS = [
  {
    title: "Todo por escrito",
    body: "Alcance, autorizacion y entregables acordados antes de empezar.",
  },
  {
    title: "Evidencia en cada hallazgo",
    body: "Nada de alertas sueltas: cada punto trae prueba y como corregirlo.",
  },
  {
    title: "Lenguaje claro",
    body: "Un informe que cualquiera de tu equipo puede seguir.",
  },
  {
    title: "Precio de entrada",
    body: "Primeros proyectos a precio reducido a cambio de caso de estudio.",
  },
];

/** Iniciales para el avatar: primeras letras de cada palabra (max 2). */
function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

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
    <Section id="nosotros" className="relative">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <header className="max-w-xl">
          <MonoLabel index="03">Nosotros</MonoLabel>
          <h2 className="mt-5 font-display text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
            Dos socios tecnicos, empezando en serio
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-smoke">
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

        <motion.ul {...gridProps} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {team.map((member, i) => (
            <motion.li
              key={member.role}
              {...itemProps}
              className="group relative flex flex-col overflow-hidden rounded-md border border-line bg-paper p-6 transition-[border-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-ink/25 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span
                  aria-hidden="true"
                  className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-sm bg-ink font-display text-lg font-semibold tracking-tight text-paper"
                >
                  <span className="bg-dots absolute inset-0 opacity-60" />
                  <span className="relative">{initials(member.name)}</span>
                </span>
                <span className="font-mono text-[11px] text-smoke">
                  <span className="text-accent">0{i + 1}</span> / 0{team.length}
                </span>
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-ink">
                {member.name}
              </h3>
              <p className="mt-2 font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-ink/70">
                {member.role}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-smoke">
                {member.focus}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>

      <motion.ul
        {...gridProps}
        className="mt-20 grid grid-cols-1 border-t border-line sm:grid-cols-2 lg:grid-cols-4"
      >
        {COMMITMENTS.map((item, i) => (
          <motion.li
            key={item.title}
            {...itemProps}
            className="border-b border-line py-8 sm:pr-8 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0"
          >
            <span className="font-mono text-[11px] text-smoke">
              <span className="text-ink">{String(i + 1).padStart(2, "0")}</span>
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-ink">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-smoke">{item.body}</p>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}

export default About;
