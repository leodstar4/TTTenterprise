"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Monogram } from "@/components/brand/Monogram";
import { Button } from "@/components/ui/Button";
import { EASE_PREMIUM } from "@/components/motion/motion";
import { site } from "@/content/site";

// Enlaces de navegacion. El `href` apunta al ancla de cada seccion para que la
// URL refleje la seccion activa al navegar (design B.10).
const NAV_LINKS = [
  { href: "#servicios", label: "Servicios" },
  { href: "#enfoque", label: "Enfoque" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
] as const;

// Scroll a partir del cual la navbar pasa a su estado compacto.
const COMPACT_AFTER = 80;

export function Navbar() {
  const reduce = useReducedMotion();
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState<string | null>(null);

  // Barra de progreso de lectura (escala horizontal con spring).
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  // Seccion activa: la que cruza la franja central del viewport.
  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.href.slice(1))
    ).filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    const top = document.getElementById("top");
    const topObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setActive(null);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    if (top) topObserver.observe(top);
    return () => {
      observer.disconnect();
      topObserver.disconnect();
    };
  }, []);

  // Estado compacto tras pasar el umbral de scroll.
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > COMPACT_AFTER);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Scroll suave a la seccion y actualizacion del ancla en la URL. Dejamos que
  // el navegador aplique `scroll-behavior` (smooth, o auto con reduced-motion).
  const handleNavClick = useCallback(
    (event: ReactMouseEvent<HTMLAnchorElement>, href: string) => {
      const id = href.slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      closeMenu();
      target.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
      // Refleja el ancla en la URL sin provocar un salto adicional.
      history.replaceState(null, "", href);
    },
    [closeMenu, reduce]
  );

  // Menu movil: cierre con Esc, clic fuera y foco atrapado mientras esta abierto.
  useEffect(() => {
    if (!menuOpen) return;

    const panel = panelRef.current;
    const focusables = panel
      ? panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'
        )
      : null;
    focusables?.[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      const node = event.target as Node;
      if (
        panel &&
        !panel.contains(node) &&
        toggleRef.current &&
        !toggleRef.current.contains(node)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        compact || menuOpen
          ? "border-line bg-paper/80 backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-transparent"
      }`}
    >
      <motion.div
        aria-hidden="true"
        style={reduce ? { scaleX: 0 } : { scaleX: progress }}
        className={`absolute inset-x-0 bottom-[-1px] h-px origin-left bg-ink transition-opacity duration-500 ${
          compact ? "opacity-100" : "opacity-0"
        }`}
      />
      <motion.div
        className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 sm:px-8 lg:px-10"
        initial={false}
        animate={{ height: compact ? "var(--nav-h-compact)" : "var(--nav-h)" }}
        transition={{ duration: 0.4, ease: EASE_PREMIUM }}
      >
        <a
          href="#top"
          onClick={(event) => handleNavClick(event, "#top")}
          className="flex items-center gap-2.5 rounded-xs text-ink outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
          aria-label={`${site.name} — inicio`}
        >
          <Monogram decorative size={compact ? 26 : 30} className="shrink-0" />
          <span className="font-display text-sm font-semibold tracking-tight">
            {site.name}
          </span>
        </a>

        <nav
          aria-label="Principal"
          className="hidden items-center gap-1 rounded-full border border-line/80 bg-paper/60 p-1 backdrop-blur-sm md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => handleNavClick(event, link.href)}
                aria-current={isActive ? "location" : undefined}
                className={`relative isolate rounded-full px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper ${
                  isActive ? "text-paper" : "text-smoke hover:text-ink"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active"
                    aria-hidden="true"
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 32 }
                    }
                    className="absolute inset-0 -z-10 rounded-full bg-ink"
                  />
                ) : null}
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Button href="#contacto" variant="primary" arrow>
            Hablemos
          </Button>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xs text-ink outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Cerrar menu" : "Abrir menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true" className="relative block h-4 w-5">
            <span
              className={`absolute left-0 block h-0.5 w-5 bg-ink transition-transform duration-300 ${
                menuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 block h-0.5 w-5 -translate-y-1/2 bg-ink transition-opacity duration-300 ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 block h-0.5 w-5 bg-ink transition-transform duration-300 ${
                menuOpen ? "bottom-1/2 translate-y-1/2 -rotate-45" : "bottom-0"
              }`}
            />
          </span>
        </button>
      </motion.div>

      {menuOpen ? (
        <div
          ref={panelRef}
          id="mobile-menu"
          className="border-t border-line bg-paper px-6 pb-8 pt-4 md:hidden"
        >
          <nav aria-label="Principal movil" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => handleNavClick(event, link.href)}
                className="rounded-xs border-b border-line py-4 font-mono text-sm uppercase tracking-[0.14em] text-ink outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-6">
            <Button href="#contacto" variant="primary">
              Hablemos
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}

export default Navbar;
