import type { CSSProperties } from "react";

type MonogramProps = {
  /**
   * Esquema de color:
   * - `normal`   trazo en `ink` (negro) sobre fondo claro/transparente.
   * - `negative` trazo en `paper` (hueso) sobre fondo oscuro.
   * El color se hereda via `currentColor`; `color` permite anularlo.
   */
  variant?: "normal" | "negative";
  /**
   * Tamano del monograma:
   * - omitido  -> `1em` x `1em` (hereda el `font-size` del contenedor).
   * - number   -> lado en px.
   * - string   -> se usa literal como `width`/`height` (p. ej. "3rem").
   */
  size?: number | string;
  /**
   * Texto accesible. Si se pasa, el SVG es `role="img"` con un `<title>`
   * referenciado por `aria-labelledby`. Si se omite y `decorative` no es
   * `true`, el valor por defecto es "Tiger Security".
   */
  title?: string;
  /**
   * Si es `true`, el monograma es decorativo (`aria-hidden="true"`, sin
   * `<title>`): usar cuando acompana a texto "Tiger Security" visible.
   */
  decorative?: boolean;
  className?: string;
  /** Color de trazo explicito (anula el derivado de `variant`). */
  color?: string;
};

// Color de trazo por variante (tokens de marca). `normal` usa currentColor para
// heredar del contenedor; `negative` fija el hueso sobre superficies oscuras.
const STROKE_BY_VARIANT: Record<NonNullable<MonogramProps["variant"]>, string> =
  {
    normal: "currentColor",
    negative: "var(--color-paper)",
  };

/**
 * Monograma "TS" de Tiger Security como SVG vectorial geometrico y
 * determinista (design B.6). No se traza desde ninguna imagen rasterizada.
 *
 * Construccion sobre `viewBox="0 0 48 48"`, retícula base de 6 unidades (u=6):
 * - Todas las coordenadas y grosores son multiplos de 6.
 * - Grosor uniforme de 6u en todos los segmentos.
 * - T (mitad izquierda): travesano 18x6 anclado arriba + asta 6x30 centrada.
 * - S (mitad derecha): tres barras horizontales 18x6 unidas por dos tramos
 *   verticales 6x6 en esquinas opuestas (S angular, sin curvas).
 * - Filas 0 y 7 libres como margen de respiracion.
 */
export function Monogram({
  variant = "normal",
  size,
  title,
  decorative = false,
  className,
  color,
}: MonogramProps) {
  const dimension: CSSProperties["width"] =
    size === undefined ? "1em" : typeof size === "number" ? `${size}px` : size;

  const fill = color ?? STROKE_BY_VARIANT[variant];

  // Accesibilidad: decorativo oculta; si no, usa title (o el valor por defecto).
  const accessibleTitle = decorative ? undefined : title ?? "Tiger Security";
  const titleId = accessibleTitle ? "ts-monogram-title" : undefined;

  // T (mitad izquierda, columnas 0-3). Travesano superior + asta vertical.
  // Travesano: x 0-18, y 6-12 (18x6). Asta: x 6-12, y 6-36 (6x30).
  const tPath = "M0 6 H18 V12 H12 V36 H6 V12 H0 Z";

  // S angular (mitad derecha, columnas 4-7), con 2u de aire tras la T.
  // Barra superior: x 24-42, y 6-12.  Conector izq: x 24-30, y 12-18.
  // Barra media:    x 24-42, y 18-24. Conector der: x 36-42, y 24-30.
  // Barra inferior: x 24-42, y 30-36.
  const sPath =
    "M24 6 H42 V12 H30 V18 H42 V36 H24 V30 H36 V24 H24 V6 Z";

  return (
    <svg
      viewBox="0 0 48 48"
      width={dimension}
      height={dimension}
      className={className}
      fill={fill}
      role={accessibleTitle ? "img" : undefined}
      aria-hidden={decorative ? true : undefined}
      aria-labelledby={titleId}
      focusable="false"
    >
      {accessibleTitle ? <title id={titleId}>{accessibleTitle}</title> : null}
      <path d={tPath} />
      <path d={sPath} />
    </svg>
  );
}

export default Monogram;
