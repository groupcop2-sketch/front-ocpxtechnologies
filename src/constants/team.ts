type TeamMember = {
  name: string;
  initials: string;
  role: string;
  specialties: readonly string[];
  /** Ruta local en public, por ejemplo: /team/andres-palencia.webp. */
  image?: string;
};

export const team: readonly TeamMember[] = [
  {
    name: "Andres Palencia",
    initials: "AP",
    role: "Co-founder",
    image: "/team/andres-palencia.webp",
    specialties: [
      "Desarrollador Fullstack",
      "Especialista en bases de datos",
      "Especialista en seguridad y administración de infraestructura AWS",
    ],
  },
  {
    name: "Anthony Ortiz",
    initials: "AO",
    role: "Co-founder",
    image: "/team/anthony-ortiz.webp",
    specialties: [
      "Desarrollador Fullstack",
      "Administración de infraestructura AWS",
    ],
  },
  {
    name: "Edwin Capdevilla",
    initials: "EC",
    role: "Co-founder",
    image: "/team/edwin-capdevilla.webp",
    specialties: [
      "Especialista en bases de datos",
      "Desarrollador Fullstack",
    ],
  },
  {
    name: "Valentina Plata",
    initials: "VP",
    role: "Gerente Comercial",
    image: "/team/valentina-plata.webp",
    specialties: ["Especialista en gerencia financiera"],
  },
  {
    name: "Estiben Capdevilla Pacheco",
    initials: "EC",
    role: "Desarrollador Fullstack",
    image: "/team/estiben-capdevilla.webp",
    specialties: [
      "Magíster en innovación educativa",
      "Especialista en pedagogía y docencia",
    ],
  },
];
