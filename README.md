# Tiger Security

Sitio web corporativo _one-page_ de Tiger Security: ciberseguridad y desarrollo
web seguro para PyMEs. Construido con Next.js (App Router) y TypeScript en modo
estricto, renderizado en servidor por defecto y con una estética minimalista y
premium. El contenido está en español.

La página reúne seis secciones en orden: Hero, Servicios, Enfoque, Nosotros,
Contacto y pie de página.

## Requisitos

- **Node.js** LTS (probado con Node 24).
- **npm** (se incluye `package-lock.json`).

## Puesta en marcha

```bash
# 1. Instalar dependencias
npm install

# 2. Entorno de desarrollo (http://localhost:3000)
npm run dev

# 3. Build de producción
npm run build

# 4. Lint
npm run lint
```

`npm start` sirve el build de producción tras ejecutar `npm run build`.

## Dónde vive el sistema de diseño

Todo color y tipografía proviene de una única capa de _design tokens_; no hay
colores sueltos (hex) en el JSX.

- **Design tokens (color, tipografía, radios, alturas de navbar):**
  [`app/globals.css`](app/globals.css), dentro del bloque `@theme` de Tailwind
  CSS v4. Ahí están los seis colores de marca (`--color-ink`, `--color-paper`,
  `--color-graphite`, `--color-smoke`, `--color-line`, `--color-accent`), las
  variables de fuente y `--nav-h` / `--nav-h-compact`. Las familias tipográficas
  se cargan con `next/font/google` en [`app/layout.tsx`](app/layout.tsx) y se
  exponen como variables CSS (`--font-display`, `--font-body`, `--font-mono`).
- **Tokens de movimiento:** [`components/motion/motion.ts`](components/motion/motion.ts)
  (`EASE_PREMIUM = [0.16, 1, 0.3, 1]`, duraciones, stagger y los _variants_
  `fadeUp` / `staggerContainer`). Las primitivas que los consumen son
  [`components/motion/Reveal.tsx`](components/motion/Reveal.tsx) y
  [`components/motion/MagneticButton.tsx`](components/motion/MagneticButton.tsx).
- **Monograma de marca:** [`components/brand/Monogram.tsx`](components/brand/Monogram.tsx)
  (SVG vectorial determinista, variantes `normal` / `negative`).
- **Primitivas de UI:** [`components/ui/`](components/ui) (`Section`, `MonoLabel`,
  `Button`), que usan solo utilidades Tailwind derivadas de los tokens.
- **Contenido editable:** [`content/`](content) (`site.ts`, `services.ts`,
  `approach.ts`, `team.ts`). El texto del sitio se edita aquí, no en el JSX.

## Dónde conectar el backend del formulario

En esta fase el formulario de contacto **no hace ninguna llamada de red**:
valida en cliente y simula el éxito con un `setTimeout`.

- **Esquema de validación (fuente única del contrato):**
  [`lib/contact-schema.ts`](lib/contact-schema.ts). Es un esquema `zod` que
  normaliza (`trim`, email a minúsculas) y trae los mensajes en español. Cuando
  exista backend, **debe revalidar idéntico en el servidor**.
- **Punto de integración:** en [`components/sections/Contact.tsx`](components/sections/Contact.tsx),
  busca el comentario `// INTEGRACION BACKEND`. Ahí se reemplaza la simulación
  (`setTimeout`) por un `POST` real (por ejemplo a `/api/contact` o a un servicio
  de email como Resend/Formspree), reutilizando el esquema de
  `lib/contact-schema.ts` para revalidar la petición en el servidor.

## Mejora opcional: fuente display General Sans

El sitio funciona sin pasos extra usando Space Grotesk (vía `next/font/google`)
como familia _display_. Para activar General Sans de forma opcional:

1. Consigue los archivos `.woff2` de General Sans (los pesos que uses, p. ej.
   500/600/700) y colócalos en [`public/fonts/`](public/fonts).
2. En [`app/layout.tsx`](app/layout.tsx), cambia la carga de la familia
   _display_ de `next/font/google` a `next/font/local`, apuntando a esos
   `.woff2` y conservando la misma variable CSS `--font-display` (y
   `display: "swap"`). Como el resto del sistema consume la variable, no hace
   falta tocar los componentes.

Los `.woff2` no se versionan en el repositorio; `public/fonts/` va vacía por
defecto.

## Notas técnicas

- **Tailwind CSS v4**: sin `tailwind.config.ts`; los tokens viven en el bloque
  `@theme` de `app/globals.css` (se importa con `@import "tailwindcss"`).
- **Fuentes autoalojadas**: `next/font/google` las descarga y autoaloja en el
  build; no se versionan `.woff2`.
- **Accesibilidad y movimiento**: con `prefers-reduced-motion: reduce` el
  contenido aparece en su estado final (sin animación de entrada ni hover
  magnético) y todo elemento interactivo muestra foco visible por teclado.
- **Sin suite de tests** en esta fase: la verificación es `npm run lint` +
  `npm run build` + revisión visual manual (375 / 768 / ≥1280 px).
