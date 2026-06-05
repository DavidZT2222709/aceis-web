export const projects = [
  {
    id: 1,
    title: "Portal ACEIS",
    description:
      "Sitio web oficial de la asociación, construido con tecnologías web modernas para servir como punto central de información y comunidad.",
    fullDescription:
      "El Portal ACEIS es el proyecto insignia de nuestra asociación. Construido con React, Vite y Tailwind CSS, este sitio web estático moderno sirve como el principal canal de información para estudiantes, docentes y aliados. El proyecto es open source y está abierto a contribuciones de cualquier miembro de la comunidad.",
    tech: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    category: "desarrollo",
    status: "activo",
    image: null,
    github: "https://github.com/aceis-uis/aceis-web",
    members: ["Equipo de Desarrollo ACEIS"],
  },
  {
    id: 2,
    title: "Bot de Discord ACEIS",
    description:
      "Asistente virtual para el servidor de Discord de ACEIS con funcionalidades de gestión, recordatorios y recursos académicos.",
    fullDescription:
      "Un bot multifuncional para Discord diseñado para facilitar la gestión de la comunidad virtual de ACEIS. Incluye sistemas de roles, recordatorios de eventos, comandos de recursos académicos, y herramientas de moderación. Desarrollado con Node.js y Discord.js.",
    tech: ["Node.js", "Discord.js", "MongoDB"],
    category: "desarrollo",
    status: "activo",
    image: null,
    github: null,
    members: ["Equipo de Desarrollo ACEIS"],
  },
  {
    id: 3,
    title: "Mentorías entre Pares",
    description:
      "Programa de mentorías donde estudiantes de semestres avanzados guían a los nuevos en su adaptación y desarrollo académico.",
    fullDescription:
      "El programa de Mentorías entre Pares conecta a estudiantes de semestres superiores con estudiantes de primeros semestres. Los mentores brindan orientación académica, comparten experiencias y ayudan a los nuevos estudiantes a navegar su vida universitaria. El programa incluye sesiones semanales, talleres de habilidades blandas y seguimiento personalizado.",
    tech: [],
    category: "academico",
    status: "activo",
    image: null,
    github: null,
    members: ["Equipo Academico"],
  },
  {
    id: 4,
    title: "ACEIS Academy",
    description:
      "Plataforma de cursos y talleres gratuitos para estudiantes, cubriendo desde fundamentos hasta tecnologías avanzadas.",
    fullDescription:
      "ACEIS Academy es nuestra iniciativa de formación continua. Ofrecemos cursos gratuitos en tecnologías como Python, JavaScript, Git, bases de datos, y más. Los cursos son dictados por estudiantes avanzados y profesionales invitados, con un enfoque práctico y orientado a proyectos reales.",
    tech: ["Python", "JavaScript", "Git"],
    category: "academico",
    status: "planeacion",
    image: null,
    github: null,
    members: ["Equipo Academico"],
  },
  {
    id: 5,
    title: "Hackathones UIS",
    description:
      "Organización de competencias de programación que desafían a los estudiantes a resolver problemas reales en equipos.",
    fullDescription:
      "Los Hackathones UIS son eventos intensivos de programación donde equipos multidisciplinarios compiten para desarrollar soluciones tecnológicas a desafíos reales. ACEIS organiza estos eventos semestralmente, gestionando desde la logística hasta la definición de retos y la consecución de premios para los ganadores.",
    tech: [],
    category: "eventos",
    status: "activo",
    image: null,
    github: null,
    members: ["Equipo Academico"],
  },
]

export const projectCategories = [
  { value: "all", label: "Todos" },
  { value: "desarrollo", label: "Desarrollo" },
  { value: "academico", label: "Académicos" },
  { value: "eventos", label: "Eventos" },
  { value: "investigacion", label: "Investigación" },
]
