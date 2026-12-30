"use client";

import { useReducedMotion } from "framer-motion";

// Lo que revisamos: sale literalmente de los bullets de content/services.ts.
const ITEMS = [
  "Inyeccion SQL",
  "Autenticacion debil",
  "Fugas de datos",
  "SPF / DKIM / DMARC",
  "Backups con restauracion",
  "2FA",
  "VPN",
  "Minimo privilegio",
  "Dependencias",
  "Secretos fuera del codigo",
  "Parches",
];

/**
 * Franja en movimiento continuo con los puntos que revisamos. Decorativa para
 * lectores de pantalla (aria-hidden en la copia duplicada); el contenido real
 * se anuncia una vez en una lista accesible. Con reduced-motion queda estatica
 * y con scroll horizontal.
 */
export function Marquee() {
  const reduce = useReducedMotion();

  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
    >
      {ITEMS.map((item) => (
        <li
          key={item}
          className="flex items-center gap-10 pr-10 font-mono text-xs uppercase tracking-[0.18em] text-paper/70"
        >
          <span className="whitespace-nowrap">{item}</span>
          <span aria-hidden="true" className="text-accent">
            /
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      role="region"
      aria-label="Lo que revisamos"
      className="relative overflow-hidden bg-ink py-5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent"
      />
      {reduce ? (
        <div className="overflow-x-auto px-6">{row(false)}</div>
      ) : (
        <div className="animate-marquee flex w-max hover:[animation-play-state:paused]">
          {row(false)}
          {row(true)}
        </div>
      )}
    </div>
  );
}

export default Marquee;
