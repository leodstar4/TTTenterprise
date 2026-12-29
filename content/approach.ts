// Pasos del proceso de trabajo. Etiquetas mono tipo "01 / DIAGNOSTICO".
// El paso de pruebas menciona EXPLICITAMENTE la autorizacion por escrito
// antes de tocar cualquier sistema (regla legal critica del plan).

export type Step = {
  index: string;
  label: string;
  title: string;
  body: string;
};

export const approach: Step[] = [
  {
    index: "01",
    label: "01 / DIAGNOSTICO",
    title: "Entendemos tu riesgo real",
    body: "Partimos de tu negocio y tus datos sensibles, no de un checklist generico. Acordamos el alcance por escrito: que sistemas entran, que queda fuera y que resultado esperas.",
  },
  {
    index: "02",
    label: "02 / AUTORIZACION",
    title: "Nada se prueba sin permiso firmado",
    body: "Antes de cualquier prueba sobre tus sistemas firmamos una autorizacion por escrito que define alcance, ventanas de tiempo y limites. Nunca tocamos un sistema sin ese documento: es la regla que nos protege a ambos.",
  },
  {
    index: "03",
    label: "03 / EJECUCION",
    title: "Trabajo tecnico documentado",
    body: "Ejecutamos la auditoria o el desarrollo dejando registro de cada hallazgo con evidencia. Priorizamos por impacto real sobre tu operacion, no por numero de alertas.",
  },
  {
    index: "04",
    label: "04 / ENTREGA",
    title: "Informe accionable y acompanamiento",
    body: "Entregamos un informe que cualquiera de tu equipo puede seguir, con pasos concretos de remediacion. Verificamos los arreglos y te dejamos claro que sigue.",
  },
];
