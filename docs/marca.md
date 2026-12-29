# Tiger Security — Sistema de marca

Estética objetivo: **minimalista, premium, hecho a mano**. Que no parezca plantilla ni generado por IA. Menos elementos, más precisión: espacio en blanco amplio, tipografía fuerte, movimiento sutil y con intención.

## Color (monocromo + 1 acento sutil)

| Token        | Hex       | Uso |
|--------------|-----------|-----|
| `ink`        | `#0A0A0A` | Negro base (texto, logo) |
| `paper`      | `#F4F2EC` | Hueso / fondo claro (del logo) |
| `graphite`   | `#1A1A1A` | Superficies oscuras |
| `smoke`      | `#6B6B6B` | Texto secundario |
| `line`       | `#E3E0D8` | Bordes y divisores sutiles |
| `accent`     | `#C8A24B` | Acento premium (oro apagado), uso mínimo: foco, detalles, subrayados |

Regla de acento: aparece en < 5% de la superficie. Nunca como relleno grande; solo detalles (línea de foco, punto, hover, micro-indicadores).

## Tipografía

- **Display / títulos:** una grotesca de carácter (ej. *Satoshi*, *General Sans* o *Neue Montreal*) — geométrica, confiada.
- **Texto:** *Inter* o la misma grotesca en peso regular.
- **Mono (acento técnico):** una monoespaciada para etiquetas, números y detalles de "ingeniería" (ej. *JetBrains Mono*). Refuerza el ángulo ciberseguridad sin caer en el cliché hacker.

Escala tipográfica amplia y contrastada (títulos grandes, cuerpo tranquilo). Tracking ajustado en display.

## Logo

Monograma **TS** geométrico, negro sobre hueso. Debe rehacerse como **SVG vectorial limpio** (el PNG actual tiene un artefacto que delata IA). Versiones: completa, monograma solo, en negativo (hueso sobre negro).

## Movimiento e interacción (clave del "premium, no usual")

- Transiciones con easing personalizado (no el `ease` por defecto). Curvas tipo `cubic-bezier(0.16, 1, 0.3, 1)`.
- Revelado de texto/elementos al entrar en viewport, escalonado (stagger), nunca todo de golpe.
- Cursor y hovers con respuesta sutil (magnético en CTAs, no exagerado).
- Respetar `prefers-reduced-motion`.
- Nada de carruseles genéricos, nada de iconos de stock obvios, nada de gradientes saturados.

## Principios anti-"hecho con IA"

1. Contenido específico y real, no relleno tipo "lorem"/"soluciones innovadoras de vanguardia".
2. Detalles de ingeniería visibles (grid, números, etiquetas mono) que cuenten que sois técnicos.
3. Imperfección intencional y asimetría controlada en el layout, no todo centrado y simétrico.
4. Micro-interacciones propias, no librerías de efectos por defecto.
