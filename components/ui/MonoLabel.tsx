import type { ReactNode } from "react";

type MonoLabelProps = {
  /** Numero/indice de la etiqueta (p. ej. "01"). Opcional. */
  index?: string;
  children: ReactNode;
  className?: string;
};

/**
 * Etiqueta mono de "ingenieria" (design B.5): numero + texto en mayusculas con
 * tracking abierto, tipo `01 / SERVICIOS`. El guion separador va en `accent`
 * (oro apagado), uno de los pocos usos permitidos del acento (< 5% superficie).
 */
export function MonoLabel({ index, children, className }: MonoLabelProps) {
  return (
    <span
      className={[
        "inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-smoke",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {index ? <span className="text-ink">{index}</span> : null}
      <span aria-hidden="true" className="text-accent">
        /
      </span>
      <span>{children}</span>
    </span>
  );
}

export default MonoLabel;
