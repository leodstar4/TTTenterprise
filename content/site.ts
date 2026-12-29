// Configuracion central del sitio. Un unico lugar para nombre, correo y
// redes, para no esparcir datos por los componentes (RNF-4, A.6).

export type Social = {
  label: string;
  href: string;
};

export type Site = {
  name: string;
  email: string;
  socials: Social[];
};

export const site: Site = {
  name: "Tiger Security",
  // TODO: reemplazar por el correo profesional real de la empresa.
  email: "contacto@tigersecurity.mx",
  // TODO: reemplazar por los perfiles reales cuando existan. Lista vacia
  // significa que el footer no pinta enlaces falsos a redes inexistentes.
  socials: [
    // { label: "LinkedIn", href: "https://www.linkedin.com/company/TODO" },
  ],
};
