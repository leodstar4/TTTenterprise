import type { ReactNode } from "react";

/**
 * Iconos de linea propios para cada servicio (no stock). Construidos sobre una
 * reticula de 24 unidades con trazo uniforme de 1.5, coherentes con el
 * monograma geometrico. Decorativos: siempre acompanan a un titulo visible.
 */
const ICONS: Record<string, ReactNode> = {
  // Lupa sobre ventana de navegador: auditoria web.
  auditoria: (
    <>
      <rect x="2.5" y="4" width="15" height="12" rx="1" />
      <path d="M2.5 7.5h15" />
      <circle cx="15.5" cy="15.5" r="3.5" />
      <path d="M18 18l3.5 3.5" />
    </>
  ),
  // Escudo con capas: hardening.
  hardening: (
    <>
      <path d="M12 2.5l8 3v6c0 4.6-3.3 8.4-8 10-4.7-1.6-8-5.4-8-10v-6l8-3z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </>
  ),
  // Corchetes de codigo con candado: desarrollo seguro.
  desarrollo: (
    <>
      <path d="M7 6l-4.5 6L7 18M17 6l4.5 6L17 18" />
      <rect x="9" y="11" width="6" height="5" rx="0.5" />
      <path d="M10.5 11V9.5a1.5 1.5 0 013 0V11" />
    </>
  ),
  // Ciclo con pulso: seguridad gestionada.
  retainer: (
    <>
      <path d="M20 12a8 8 0 11-2.3-5.7" />
      <path d="M20 3.5v3.5h-3.5" />
      <path d="M7 12h2.5l1.5-3 2 6 1.5-3H17" />
    </>
  ),
};

type ServiceIconProps = {
  id: string;
  className?: string;
};

export function ServiceIcon({ id, className }: ServiceIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {ICONS[id] ?? null}
    </svg>
  );
}

export default ServiceIcon;
