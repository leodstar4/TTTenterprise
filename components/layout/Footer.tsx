import { Monogram } from "@/components/brand/Monogram";
import { site } from "@/content/site";

// Enlaces de navegacion repetidos en el pie (mismas anclas que la navbar).
const NAV_LINKS = [
  { href: "#servicios", label: "Servicios" },
  { href: "#enfoque", label: "Enfoque" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
] as const;

// Ano base del aviso de copyright. Se fija como constante (no `new Date()` en
// render) porque bajo Cache Components de Next 16 leer la hora actual durante
// el prerender rompe el build; actualizar aqui al cambiar de ano.
const COPYRIGHT_YEAR = 2025;

const linkClass =
  "rounded-xs font-mono text-xs uppercase tracking-[0.14em] text-smoke outline-none transition-colors hover:text-ink focus-visible:text-ink focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper";

export function Footer() {
  return (
    <footer
      id="footer"
      aria-label="Pie de pagina"
      className="relative w-full overflow-hidden border-t border-line"
    >
      <div className="mx-auto w-full max-w-6xl px-6 pt-16 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="max-w-xs">
            <div className="flex items-center gap-3 text-ink">
              <Monogram decorative size={40} />
              <span className="font-display text-base font-semibold tracking-tight">
                {site.name}
              </span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-smoke">
              Ciberseguridad y desarrollo web seguro para PyMEs. Trabajo tecnico
              documentado y en lenguaje claro.
            </p>
          </div>

          <nav aria-label="Navegacion del pie">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
              Secciones
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
              Contacto
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <a
                href={`mailto:${site.email}`}
                className="rounded-xs font-mono text-xs uppercase tracking-[0.14em] text-ink outline-none transition-colors hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              >
                {site.email}
              </a>
              {/* Solo se pintan redes reales definidas en content/site.ts (sin
                  enlaces falsos). Hoy la lista esta vacia, asi que no aparece nada. */}
              {site.socials.length > 0 ? (
                <ul className="flex gap-6">
                  {site.socials.map((social) => (
                    <li key={social.href}>
                      <a href={social.href} className={linkClass}>
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
              <a href="#top" className={`${linkClass} group inline-flex items-center gap-2`}>
                Volver arriba
                <svg
                  viewBox="0 0 12 12"
                  aria-hidden="true"
                  className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M6 10V2M2.5 5.5L6 2l3.5 3.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Wordmark gigante en contorno, recortado por el borde inferior */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto mt-16 w-full max-w-6xl select-none px-4 sm:px-6 lg:px-8"
      >
        <p className="text-outline whitespace-nowrap text-center font-display text-[clamp(3.5rem,15.5vw,12.5rem)] font-semibold leading-[0.8] tracking-[-0.05em] opacity-25 [--outline-color:var(--color-ink)] translate-y-[18%]">
          {site.name}
        </p>
      </div>

      <div className="relative border-t border-line bg-paper">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 py-6 font-mono text-[11px] uppercase tracking-[0.14em] text-smoke sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <p>
            © {COPYRIGHT_YEAR} {site.name}. Todos los derechos reservados.
          </p>
          <p className="flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
            Hecho con seguridad desde el diseno
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
