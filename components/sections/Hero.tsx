"use client";

import type { PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { Button } from "@/components/ui/Button";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { EASE_PREMIUM, fadeUp, staggerContainer } from "@/components/motion/motion";
import { site } from "@/content/site";

// Titular partido en palabras para revelarlo con mascara, palabra a palabra.
// La ultima palabra lleva el subrayado de acento (micro-detalle < 5%).
const HEADLINE = ["Que", "nadie", "se", "lleve", "los", "datos", "de", "tus"];
const HEADLINE_LAST = "clientes.";

// Lineas de la consola de EJEMPLO. Ilustran el tipo de revision que hacemos;
// no son resultados de ningun cliente real (se rotula como "ejemplo").
type CheckState = "ok" | "warn" | "fail";
const CHECKS: { label: string; state: CheckState; note: string }[] = [
  { label: "TLS / HTTPS", state: "ok", note: "certificado valido" },
  { label: "Cabeceras de seguridad", state: "warn", note: "falta CSP" },
  { label: "SPF / DKIM / DMARC", state: "fail", note: "DMARC ausente" },
  { label: "Panel de administracion", state: "warn", note: "sin 2FA" },
  { label: "Dependencias", state: "ok", note: "sin CVE criticos" },
];

const STATE_LABEL: Record<CheckState, string> = {
  ok: "OK",
  warn: "REVISAR",
  fail: "RIESGO",
};

// Solo "fail" usa el acento; el resto se resuelve en escala de grises.
const STATE_CLASS: Record<CheckState, string> = {
  ok: "text-paper/50",
  warn: "text-paper",
  fail: "text-accent",
};

const TRUST = [
  "Autorizacion por escrito",
  "Informe en lenguaje claro",
  "Precios de entrada",
];

const wordVariants: Variants = {
  hidden: { y: "110%" },
  show: {
    y: "0%",
    transition: { duration: 0.9, ease: EASE_PREMIUM },
  },
};

const lineVariants: Variants = {
  hidden: { opacity: 0, x: -8 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: EASE_PREMIUM },
  },
};

function AuditConsole({ reduce }: { reduce: boolean }) {
  // Inclinacion 3D sutil siguiendo al cursor (maximo ~6 grados).
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 120, damping: 18 });
  const sy = useSpring(py, { stiffness: 120, damping: 18 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-6, 6]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [5, -5]);

  function onMove(event: PointerEvent<HTMLDivElement>) {
    if (reduce || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function onLeave() {
    px.set(0);
    py.set(0);
  }

  const listProps = reduce
    ? { initial: false as const }
    : {
        initial: "hidden" as const,
        animate: "show" as const,
        variants: {
          hidden: {},
          show: { transition: { staggerChildren: 0.35, delayChildren: 0.9 } },
        },
      };

  return (
    <div
      className="relative [perspective:1200px]"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {/* Marco desplazado detras: profundidad sin sombras pesadas */}
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-4 translate-y-4 rounded-md border border-ink/10"
      />

      <motion.figure
        style={reduce ? undefined : { rotateX, rotateY }}
        className="grain relative overflow-hidden rounded-md bg-graphite text-paper shadow-[0_30px_80px_-30px_rgb(10_10_10/0.55)] [transform-style:preserve-3d]"
      >
        {/* Barra de titulo */}
        <div className="flex items-center justify-between border-b border-paper/10 px-5 py-3">
          <div aria-hidden="true" className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-paper/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-paper/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-paper/15" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/40">
            revision.log — ejemplo
          </span>
        </div>

        <div className="relative px-5 pb-6 pt-5 font-mono text-[12px] leading-relaxed sm:text-[13px]">
          {/* Linea de escaneo */}
          {!reduce ? (
            <div
              aria-hidden="true"
              className="animate-scan pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-paper/[0.05] to-transparent"
            />
          ) : null}

          <p className="text-paper/40">
            <span className="text-paper/70">$</span> ts-audit --objetivo
            tu-negocio.mx
          </p>

          <motion.ul {...listProps} className="mt-4 flex flex-col gap-2.5">
            {CHECKS.map((check) => (
              <motion.li
                key={check.label}
                variants={reduce ? undefined : lineVariants}
                className="grid grid-cols-[1fr_auto] items-baseline gap-3 border-b border-dashed border-paper/10 pb-2.5"
              >
                <span className="flex min-w-0 flex-col">
                  <span className="truncate text-paper/85">{check.label}</span>
                  <span className="text-[11px] text-paper/35">{check.note}</span>
                </span>
                <span
                  className={`text-[11px] font-medium tracking-[0.14em] ${STATE_CLASS[check.state]}`}
                >
                  [{STATE_LABEL[check.state]}]
                </span>
              </motion.li>
            ))}

            <motion.li
              variants={reduce ? undefined : lineVariants}
              className="flex items-center gap-2 pt-2 text-paper/60"
            >
              <span>Informe listo: 3 acciones priorizadas</span>
              <span
                aria-hidden="true"
                className="animate-blink inline-block h-3.5 w-1.5 bg-paper/70"
              />
            </motion.li>
          </motion.ul>
        </div>

        <figcaption className="sr-only">
          Ejemplo ilustrativo de una revision de seguridad: no corresponde a
          ningun cliente real.
        </figcaption>
      </motion.figure>

      {/* Etiqueta flotante */}
      <motion.div
        aria-hidden="true"
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3.2, duration: 0.6, ease: EASE_PREMIUM }}
        className="absolute -bottom-5 -left-4 flex items-center gap-2 rounded-xs border border-line bg-paper px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink shadow-[0_10px_30px_-12px_rgb(10_10_10/0.35)] sm:-left-8"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        Prioridad por impacto real
      </motion.div>
    </div>
  );
}

/**
 * Hero: unica seccion que emite `<h1>` (invariante de un solo h1, design B.12).
 * Titular revelado palabra a palabra con mascara, reticula tecnica de fondo y
 * una consola de revision de ejemplo como elemento grafico principal.
 *
 * `prefers-reduced-motion`: todo arranca en estado final (`initial={false}`).
 */
export function Hero() {
  const reduce = useReducedMotion() ?? false;

  const containerProps = reduce
    ? { initial: false as const }
    : {
        variants: staggerContainer,
        initial: "hidden" as const,
        animate: "show" as const,
      };

  const itemProps = reduce ? { initial: false as const } : { variants: fadeUp };

  const headlineProps = reduce
    ? { initial: false as const }
    : {
        variants: {
          hidden: {},
          show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
        },
      };

  return (
    <section
      id="top"
      aria-label="Inicio"
      className="relative w-full overflow-hidden pt-[calc(var(--nav-h)+3.5rem)] pb-24 sm:pb-28 lg:pt-[calc(var(--nav-h)+5rem)] lg:pb-36"
    >
      {/* Fondo: reticula de ingenieria desvanecida y marcas de registro */}
      <div
        aria-hidden="true"
        className="bg-grid bg-grid-fade pointer-events-none absolute inset-0 opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-line"
      />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-6 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12 lg:px-10">
        <motion.div {...containerProps} className="max-w-2xl">
          <motion.div {...itemProps} className="flex flex-wrap items-center gap-4">
            <MonoLabel index="00">Ciberseguridad para PyMEs</MonoLabel>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-smoke backdrop-blur-sm">
              <span className="relative flex h-1.5 w-1.5">
                {!reduce ? (
                  <span className="animate-ping-soft absolute inset-0 rounded-full bg-ink" />
                ) : null}
                <span className="relative h-1.5 w-1.5 rounded-full bg-ink" />
              </span>
              Aceptando proyectos
            </span>
          </motion.div>

          <motion.h1
            {...headlineProps}
            className="mt-7 font-display text-[clamp(2.6rem,6.4vw,5rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink"
          >
            {HEADLINE.map((word, i) => (
              <span
                key={`${word}-${i}`}
                className="inline-block overflow-hidden pb-[0.08em] align-bottom"
              >
                <motion.span
                  variants={reduce ? undefined : wordVariants}
                  className="inline-block"
                >
                  {word}
                  {"\u00a0"}
                </motion.span>
              </span>
            ))}
            <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <motion.span
                variants={reduce ? undefined : wordVariants}
                className="relative inline-block"
              >
                {HEADLINE_LAST}
                <motion.span
                  aria-hidden="true"
                  initial={reduce ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 1.1, duration: 0.9, ease: EASE_PREMIUM }}
                  className="absolute -bottom-0.5 left-0 h-[3px] w-[calc(100%-0.35em)] origin-left bg-accent"
                />
              </motion.span>
            </span>
          </motion.h1>

          <motion.p
            {...itemProps}
            className="mt-7 max-w-xl text-lg leading-relaxed text-smoke"
          >
            {site.name} audita, endurece y construye la seguridad de tu negocio
            con trabajo tecnico y lenguaje claro. Empezamos por el riesgo que
            quieres evitar, no por la tecnologia.
          </motion.p>

          <motion.div
            {...itemProps}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <Button href="#contacto" variant="primary" arrow>
              Solicita una auditoria
            </Button>
            <Button href="#servicios" variant="secondary">
              Ver servicios
            </Button>
          </motion.div>

          <motion.ul
            {...itemProps}
            className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-6"
          >
            {TRUST.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-smoke"
              >
                <svg
                  viewBox="0 0 12 12"
                  aria-hidden="true"
                  className="h-3 w-3 text-ink"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M2 6.5l2.5 2.5L10 3" />
                </svg>
                {item}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.35, duration: 1, ease: EASE_PREMIUM }}
          className="mx-auto w-full max-w-md lg:max-w-none"
        >
          <AuditConsole reduce={reduce} />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
