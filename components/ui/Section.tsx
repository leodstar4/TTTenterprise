import type { ElementType, ReactNode } from "react";

type SectionProps = {
  /** Ancla de la seccion (p. ej. "servicios"); se usa como `id`. */
  id: string;
  children: ReactNode;
  className?: string;
  /** Clases extra para el contenedor interno con ancho maximo. */
  containerClassName?: string;
  /**
   * Etiqueta semantica de region. Por defecto `section`; usar `footer` en el
   * pie o `header` donde corresponda.
   */
  as?: ElementType;
  /** Etiqueta accesible de la region (`aria-label`). */
  "aria-label"?: string;
};

/**
 * Envoltorio semantico de cada bloque de la pagina (design B.10): `<section>`
 * con `id` para anclas, padding vertical amplio y un contenedor de ancho
 * maximo centrado. El contenido interno define su propia retícula/asimetria;
 * `Section` solo garantiza el espaciado y el ancho de lectura.
 */
export function Section({
  id,
  children,
  className,
  containerClassName,
  as,
  ...rest
}: SectionProps) {
  const Tag = as ?? "section";

  return (
    <Tag
      id={id}
      className={["w-full py-20 sm:py-28 lg:py-36", className]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      <div
        className={[
          "mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10",
          containerClassName,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {children}
      </div>
    </Tag>
  );
}

export default Section;
