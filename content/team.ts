// Equipo: dos socios, estudiantes tecnicos por terminar la carrera.
// Tono honesto y confiado, SIN inventar experiencia, clientes ni cifras.
// Los nombres y roles reales se rellenan aqui; hoy son placeholders.

export type Member = {
  name: string;
  role: string;
  focus: string;
};

export const team: Member[] = [
  {
    // TODO: reemplazar con datos reales
    name: "Socio 1",
    role: "Co-fundador — Seguridad ofensiva y auditoria",
    focus:
      "Estudiante por terminar la carrera. Se enfoca en auditoria de seguridad web y hardening, trabajando siempre con autorizacion por escrito.",
  },
  {
    // TODO: reemplazar con datos reales
    name: "Socio 2",
    role: "Co-fundador — Desarrollo web seguro",
    focus:
      "Estudiante por terminar la carrera. Construye sitios y aplicaciones con seguridad desde el diseno y acompana la remediacion de hallazgos.",
  },
];
