import { Monogram } from "@/components/brand/Monogram";
import { Section } from "@/components/ui/Section";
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

export function Footer() {
  return (
    <Section
      as="footer"
      id="footer"
      aria-label="Pie de pagina"
      className="border-t border-line !py-16"
    >
      <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-3 text-ink">
          <Monogram decorative size={40} />
          <span className="font-display text-base font-semibold tracking-tight">
            {site.name}
          </span>
        </div>

        <nav
          aria-label="Navegacion del pie"
          className="flex flex-col gap-3 sm:flex-row sm:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-xs font-mono text-xs uppercase tracking-[0.14em] text-smoke outline-none transition-colors hover:text-ink focus-visible:text-ink focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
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
                  <a
                    href={social.href}
                    className="rounded-xs font-mono text-xs uppercase tracking-[0.14em] text-smoke outline-none transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>

      <p className="mt-12 border-t border-line pt-8 font-mono text-xs uppercase tracking-[0.14em] text-smoke">
        © {COPYRIGHT_YEAR} {site.name}. Todos los derechos reservados.
      </p>
    </Section>
  );
}

export default Footer;
