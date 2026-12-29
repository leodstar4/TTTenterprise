"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { contactSchema, type ContactValues } from "@/lib/contact-schema";
import { site } from "@/content/site";

type Status = "idle" | "submitting" | "success";

// Clases compartidas de los campos. El foco visible usa el anillo accent y el
// estado de error pinta el borde con el acento (uso permitido: micro-detalle).
const fieldBase =
  "w-full rounded-xs border bg-paper px-4 py-3 text-ink outline-none transition-colors placeholder:text-smoke/60 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const successRef = useRef<HTMLParagraphElement>(null);

  const {
    register,
    handleSubmit,
    setFocus,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "onSubmit",
  });

  const onValid = () => {
    setStatus("submitting");

    // INTEGRACION BACKEND: reemplazar esta simulacion por un POST real
    // (p. ej. a /api/contact o a un servicio de email como Resend/Formspree).
    // El esquema zod de lib/contact-schema.ts debe revalidar en el servidor.
    window.setTimeout(() => {
      setStatus("success");
      // Mueve el foco al mensaje de exito para que lo anuncie el lector.
      window.requestAnimationFrame(() => successRef.current?.focus());
    }, 700);
  };

  // En submit invalido, mueve el foco al primer campo con error.
  const onInvalid = () => {
    const order: (keyof ContactValues)[] = [
      "name",
      "email",
      "company",
      "message",
    ];
    const first = order.find((field) => errors[field]);
    if (first) setFocus(first);
  };

  const submitting = status === "submitting";

  return (
    <Section id="contacto" className="bg-ink text-paper">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <header className="max-w-md">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-paper/60">
            <span aria-hidden="true" className="text-accent">
              /
            </span>
            Contacto
          </span>
          <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight tracking-tight">
            Cuentanos que quieres proteger
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-paper/70">
            Escribenos con una idea de tu negocio y tu preocupacion principal.
            Te respondemos con los siguientes pasos, sin compromiso.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-6 inline-block rounded-xs font-mono text-xs uppercase tracking-[0.14em] text-paper outline-none transition-colors hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            {site.email}
          </a>
        </header>

        <div>
          {status === "success" ? (
            <div
              aria-live="polite"
              className="rounded-sm border border-paper/20 p-8"
            >
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-paper/60">
                <span aria-hidden="true" className="text-accent">
                  /
                </span>
                Mensaje recibido
              </span>
              <p
                ref={successRef}
                tabIndex={-1}
                className="mt-4 font-display text-xl font-semibold tracking-tight outline-none"
              >
                Gracias, lo tenemos.
              </p>
              <p className="mt-2 leading-relaxed text-paper/70">
                Te responderemos al correo que nos dejaste. Mientras tanto,
                puedes escribirnos directamente a {site.email}.
              </p>
            </div>
          ) : (
            <form
              noValidate
              onSubmit={(event) => {
                void handleSubmit(onValid, onInvalid)(event);
              }}
              className="flex flex-col gap-6"
            >
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-name"
                  className="font-mono text-xs uppercase tracking-[0.14em] text-paper/70"
                >
                  Nombre
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  className={`${fieldBase} ${
                    errors.name ? "border-accent" : "border-paper/25"
                  }`}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  {...register("name")}
                />
                {errors.name ? (
                  <p
                    id="contact-name-error"
                    className="font-mono text-xs text-accent"
                  >
                    {errors.name.message}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-email"
                  className="font-mono text-xs uppercase tracking-[0.14em] text-paper/70"
                >
                  Correo
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  className={`${fieldBase} ${
                    errors.email ? "border-accent" : "border-paper/25"
                  }`}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={
                    errors.email ? "contact-email-error" : undefined
                  }
                  {...register("email")}
                />
                {errors.email ? (
                  <p
                    id="contact-email-error"
                    className="font-mono text-xs text-accent"
                  >
                    {errors.email.message}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-company"
                  className="font-mono text-xs uppercase tracking-[0.14em] text-paper/70"
                >
                  Empresa{" "}
                  <span className="normal-case tracking-normal text-paper/40">
                    (opcional)
                  </span>
                </label>
                <input
                  id="contact-company"
                  type="text"
                  autoComplete="organization"
                  className={`${fieldBase} ${
                    errors.company ? "border-accent" : "border-paper/25"
                  }`}
                  aria-invalid={errors.company ? true : undefined}
                  aria-describedby={
                    errors.company ? "contact-company-error" : undefined
                  }
                  {...register("company")}
                />
                {errors.company ? (
                  <p
                    id="contact-company-error"
                    className="font-mono text-xs text-accent"
                  >
                    {errors.company.message}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-message"
                  className="font-mono text-xs uppercase tracking-[0.14em] text-paper/70"
                >
                  Mensaje
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  className={`${fieldBase} resize-y ${
                    errors.message ? "border-accent" : "border-paper/25"
                  }`}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  {...register("message")}
                />
                {errors.message ? (
                  <p
                    id="contact-message-error"
                    className="font-mono text-xs text-accent"
                  >
                    {errors.message.message}
                  </p>
                ) : null}
              </div>

              <div className="mt-2">
                {/* Sobre el fondo oscuro invertimos el CTA: superficie paper
                    con texto ink, para que contraste (los tokens siguen siendo
                    los de la marca, no hay hex suelto). */}
                <Button
                  type="submit"
                  variant="primary"
                  disabled={submitting}
                  className="!bg-paper !text-ink hover:!bg-line focus-visible:!ring-offset-ink"
                >
                  {submitting ? "Enviando…" : "Enviar mensaje"}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}

export default Contact;
