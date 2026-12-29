// Esquema de validacion del formulario de contacto (zod 4).
//
// Fuente unica de verdad del contrato del formulario: se usa en cliente hoy y
// debe revalidar identico en el servidor cuando exista backend. Por eso la
// normalizacion (trim, email a minusculas) y los mensajes en espanol viven
// aqui, como segundo argumento de cada validador, y no en el resolver.
//
// Notas de diseno (design B.9):
// - La longitud se mide DESPUES de `trim`: un valor de solo espacios colapsa
//   a "" y falla el `min`. No hay doble medicion.
// - `email` se valida con `z.email()` (no el deprecado `z.string().email()`) y
//   se normaliza a minusculas, para que el valor validado coincida con el que
//   se enviaria al backend.
// - `company` es opcional: puede no venir (`undefined`) o venir vacia (`""`),
//   ambos validos; si trae texto se le aplica `trim` y el tope de 120.

import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Escribe tu nombre (minimo 2 caracteres).")
    .max(80, "El nombre es demasiado largo (maximo 80 caracteres)."),
  // Se normaliza (trim + minusculas) ANTES de validar el formato, de modo que
  // "  ABC@Example.COM  " pase y se guarde como "abc@example.com". El formato
  // se valida con `z.email()` (no el deprecado `z.string().email()`).
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(
      z
        .email("Escribe un correo valido.")
        .max(120, "El correo es demasiado largo (maximo 120 caracteres).")
    ),
  company: z
    .string()
    .trim()
    .max(120, "El nombre de la empresa es demasiado largo (maximo 120 caracteres).")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Cuentanos un poco mas (minimo 10 caracteres).")
    .max(2000, "El mensaje es demasiado largo (maximo 2000 caracteres)."),
});

export type ContactValues = z.infer<typeof contactSchema>;
