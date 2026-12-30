// Catalogo de servicios. Los 4 titulos son EXACTOS los de
// docs/plan-negocio.md; el copy nombra que se hace y el riesgo que evita
// (sin relleno tipo "soluciones innovadoras de vanguardia").

export type Service = {
  id: string;
  index: string;
  title: string;
  summary: string;
  /** Riesgo concreto que evita, en una frase corta. */
  risk: string;
  bullets: string[];
};

export const services: Service[] = [
  {
    id: "auditoria",
    index: "01",
    title: "Auditoria de seguridad web",
    summary:
      "Revisamos tu sitio o aplicacion en busca de vulnerabilidades y te entregamos un informe con los hallazgos priorizados y un plan de remediacion claro. El objetivo es que nadie robe la base de datos de tus clientes antes de que lo sepas.",
    risk: "Que roben la base de datos de tus clientes sin que lo sepas.",
    bullets: [
      "Pruebas sobre fallos comunes: inyeccion, autenticacion debil y fugas de datos.",
      "Informe con severidad, evidencia y pasos concretos de correccion.",
      "Repaso de verificacion tras aplicar los arreglos.",
    ],
  },
  {
    id: "hardening",
    index: "02",
    title: "Hardening y configuracion segura",
    summary:
      "Reducimos la superficie de ataque de tu operacion diaria: correo, backups, 2FA, VPN y accesos configurados como deben estar. Asi un correo filtrado o una contrasena robada dejan de abrir la puerta a todo lo demas.",
    risk: "Que una contrasena filtrada abra la puerta a todo lo demas.",
    bullets: [
      "Correo y dominios con SPF, DKIM y DMARC bien puestos.",
      "Backups con prueba de restauracion, no solo de respaldo.",
      "2FA, VPN y principio de minimo privilegio en los accesos.",
    ],
  },
  {
    id: "desarrollo",
    index: "03",
    title: "Desarrollo web seguro",
    summary:
      "Construimos sitios y aplicaciones con seguridad desde el diseno, no como un parche al final. Evitas rehacer el proyecto cuando aparece la primera brecha y arrancas sobre una base que resiste.",
    risk: "Rehacer el proyecto cuando aparece la primera brecha.",
    bullets: [
      "Validacion de entrada, manejo de sesiones y control de accesos desde el inicio.",
      "Dependencias revisadas y secretos fuera del codigo.",
      "Entrega con la configuracion de produccion endurecida.",
    ],
  },
  {
    id: "retainer",
    index: "04",
    title: "Seguridad gestionada (retainer)",
    summary:
      "Monitoreo y mantenimiento mensual para que la seguridad no se quede en un informe guardado en un cajon. Revisamos, parchamos y respondemos para que tu negocio no dependa de una sola auditoria del ano pasado.",
    risk: "Que tu seguridad dependa de una sola revision antigua.",
    bullets: [
      "Revision periodica de parches, accesos y configuraciones.",
      "Alertas y respuesta cuando algo se sale de lo normal.",
      "Un punto de contacto fijo para dudas de seguridad.",
    ],
  },
];
