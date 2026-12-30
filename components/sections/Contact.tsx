"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { EASE_PREMIUM } from "@/components/motion/motion";
import { contactSchema, type ContactValues } from "@/lib/contact-schema";
import { site } from "@/content/site";

type Status = "idle" | "submitting" | "success";

// Que pasa despues de escribir: reformula el proceso de content/approach.ts.
const NEXT_STEPS = [
  "Leemos tu mensaje y te respondemos por correo.",
  "Acordamos por escrito el alcance y lo que queda fuera.",
  "Firmamos la autorizacion antes de tocar cualquier sistema.",
];

// Clases compartidas de los campos, sobre superficie oscura. El foco visible
// usa el anillo accent y el error pinta el borde con el acento (micro-detalle).
const fieldBase =
  "w-full rounded-xs border bg-ink/40 px-4 py-3 text-paper outline-none transition-colors placeholder:text-paper/30 hover:border-paper/40 focus-visible:border-paper/60 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-graphite";

const labelBase =
  "font-mono text-[11px] uppercase tracking-[0.16em] text-paper/60";

export function Contact() {
  const reduce = useReducedMotion();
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

  const errorText = (id: string, message?: string) =>
    message ? (
      <p id={id} className="flex items-center gap-2 font-mono text-xs text-accent">
        <span aria-hidden="true">!</span>
        {message}
      </p>
    ) : null;

  return (
    <Section
      id="contacto"
      className="relative overflow-hidden bg-ink text-paper"
    >
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-[0.06] [--grid-color:var(--color-paper)] [mask-image:radial-gradient(ellipse_60%_50%_at_20%_30%,black,transparent)]"
      />

      <div className="relative grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <header className="max-w-md">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-paper/60">
            <span className="text-paper">04</span>
            <span aria-hidden="true" className="text-accent">
              /
            </span>
            Contacto
          </span>
          <h2 className="mt-5 font-display text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            Cuentanos que quieres proteger
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-paper/70">
            Escribenos con una idea de tu negocio y tu preocupacion principal.
            Te respondemos con los siguientes pasos, sin compromiso.
          </p>

          <div className="mt-10 border-t border-paper/10 pt-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/50">
              Que pasa despues
            </p>
            <ol className="mt-5 flex flex-col gap-4">
              {NEXT_STEPS.map((step, i) => (
                <li key={step} className="flex gap-4 text-sm leading-relaxed text-paper/80">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-paper/20 font-mono text-[10px] text-paper/70">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <a
            href={`mailto:${site.email}`}
            className="group mt-10 inline-flex items-center gap-3 rounded-xs font-mono text-xs uppercase tracking-[0.14em] text-paper outline-none transition-colors hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            <span className="relative">
              {site.email}
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
              />
            </span>
          </a>
        </header>

        <div className="relative rounded-md border border-paper/10 bg-graphite p-6 shadow-[0_40px_100px_-40px_rgb(0_0_0/0.8)] sm:p-10">
          <AnimatePresence mode="wait" initial={false}>
            {status === "success" ? (
              <motion.div
                key="success"
                aria-live="polite"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE_PREMIUM }}
                className="flex min-h-[420px] flex-col justify-center"
              >
                <svg
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                  className="h-14 w-14 text-paper"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <motion.circle
                    cx="24"
                    cy="24"
                    r="22"
                    initial={reduce ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, ease: EASE_PREMIUM }}
                    className="opacity-30"
                  />
                  <motion.path
                    d="M15 24.5l6 6 12-13"
                    initial={reduce ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.6, delay: 0.5, ease: EASE_PREMIUM }}
                  />
                </svg>
                <span className="mt-8 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-paper/60">
                  <span aria-hidden="true" className="text-accent">
                    /
                  </span>
                  Mensaje recibido
                </span>
                <p
                  ref={successRef}
                  tabIndex={-1}
                  className="mt-4 font-display text-3xl font-semibold tracking-tight outline-none"
                >
                  Gracias, lo tenemos.
                </p>
                <p className="mt-3 max-w-sm leading-relaxed text-paper/70">
                  Te responderemos al correo que nos dejaste. Mientras tanto,
                  puedes escribirnos directamente a {site.email}.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                noValidate
                onSubmit={(event) => {
                  void handleSubmit(onValid, onInvalid)(event);
                }}
                className="flex flex-col gap-6"
              >
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-name" className={labelBase}>
                      Nombre
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Tu nombre"
                      className={`${fieldBase} ${
                        errors.name ? "border-accent" : "border-paper/15"
                      }`}
                      aria-invalid={errors.name ? true : undefined}
                      aria-describedby={
                        errors.name ? "contact-name-error" : undefined
                      }
                      {...register("name")}
                    />
                    {errorText("contact-name-error", errors.name?.message)}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-email" className={labelBase}>
                      Correo
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      placeholder="tu@empresa.com"
                      className={`${fieldBase} ${
                        errors.email ? "border-accent" : "border-paper/15"
                      }`}
                      aria-invalid={errors.email ? true : undefined}
                      aria-describedby={
                        errors.email ? "contact-email-error" : undefined
                      }
                      {...register("email")}
                    />
                    {errorText("contact-email-error", errors.email?.message)}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-company" className={labelBase}>
                    Empresa{" "}
                    <span className="normal-case tracking-normal text-paper/35">
                      (opcional)
                    </span>
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Nombre de tu negocio"
                    className={`${fieldBase} ${
                      errors.company ? "border-accent" : "border-paper/15"
                    }`}
                    aria-invalid={errors.company ? true : undefined}
                    aria-describedby={
                      errors.company ? "contact-company-error" : undefined
                    }
                    {...register("company")}
                  />
                  {errorText("contact-company-error", errors.company?.message)}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-message" className={labelBase}>
                    Mensaje
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Que hace tu negocio y que te preocupa proteger"
                    className={`${fieldBase} resize-y ${
                      errors.message ? "border-accent" : "border-paper/15"
                    }`}
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    {...register("message")}
                  />
                  {errorText("contact-message-error", errors.message?.message)}
                </div>

                <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <Button
                    type="submit"
                    variant="inverse"
                    arrow={!submitting}
                    disabled={submitting}
                    className="focus-visible:!ring-offset-graphite"
                  >
                    {submitting ? "Enviando…" : "Enviar mensaje"}
                  </Button>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/40">
                    Sin compromiso · Respuesta por correo
                  </p>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}

export default Contact;
