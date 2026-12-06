import type { ImageMetadata } from 'astro';
import cinecom from '../assets/projects/cinecom.jpg';
import raizVerde from '../assets/projects/raiz-verde.png';
import misxv from '../assets/projects/misxv.png';
import papeleria from '../assets/projects/papeleria.png';

export const profile = {
  name: 'David Geovani',
  lastName: 'Olvera Lobato',
  role: 'Ingeniería en Sistemas Computacionales',
  tagline: 'Desarrollo Full Stack · Programación competitiva · Ciberseguridad',
  location: 'Morelia, Michoacán, México',
  email: 'geovanilobato475@gmail.com',
  cvPdf: '/CV-David-Geovani-Olvera-Lobato.pdf',
  github: 'https://github.com/Geovani-ol',
  linkedin: 'https://www.linkedin.com/in/david-geovani-olvera-lobato-084459397',
  summary:
    'Estudiante de Ingeniería en Sistemas con experiencia práctica en aplicaciones web modernas y sólida lógica algorítmica. Busco incorporarme a un equipo donde pueda aplicar mis conocimientos, aportando autoaprendizaje y buenas prácticas.',
};

export const stats = [
  { value: '2×', label: 'Instructor de cursos intensivos de Python' },
  { value: '7+', label: 'Proyectos web publicados en GitHub' },
  { value: 'Nacional', label: 'Representante en Prototipos Tecnológicos' },
  { value: 'C++', label: 'Torneos de programación competitiva' },
];

export const experience = [
  {
    title: 'Instructor Técnico de Python',
    period: '2025 — 2026',
    tag: 'Docencia',
    points: [
      'Co-autor e instructor, en dos ediciones, de cursos intensivos de Python para estudiantes de Ingeniería.',
      'Diseñé el plan de estudios: sintaxis, estructuras de control y resolución algorítmica de problemas.',
    ],
  },
  {
    title: 'Programador Competitivo',
    period: '2024 — Presente',
    tag: 'Algoritmia',
    points: [
      'Participación activa en torneos de programación competitiva.',
      'Especializado en C++ para resolver problemas bajo alta presión y tiempo limitado.',
    ],
  },
  {
    title: 'Representante en Prototipos Tecnológicos',
    period: '2022 — 2023',
    tag: 'Logro nacional',
    points: [
      'Seleccionado para representar al plantel a nivel nacional en la categoría de Desarrollo de Software y Aprendizaje.',
      'Exención de prácticas profesionales por mérito académico y excelencia técnica en el proyecto.',
    ],
  },
];

export const education = [
  {
    period: '2023 — En curso',
    school: 'Instituto Tecnológico de Morelia',
    degree: 'Ingeniería en Sistemas Computacionales',
    current: true,
  },
  {
    period: '2026 — En curso',
    school: 'Cisco Networking Academy',
    degree: 'Analista Junior en Ciberseguridad',
    current: true,
  },
  {
    period: '2020 — 2023',
    school: 'CETIS N° 120',
    degree: 'Técnico en Programación',
    current: false,
  },
];

export const skills = [
  { group: 'Lenguajes', items: ['Java', 'C++', 'Python', 'JavaScript', 'TypeScript', 'SQL'] },
  { group: 'Frontend', items: ['Astro', 'React', 'Tailwind CSS', 'HTML', 'CSS'] },
  { group: 'Backend y datos', items: ['Node.js', 'Express', 'FastAPI', 'PostgreSQL', 'Supabase', 'JWT'] },
  { group: 'Herramientas', items: ['Git / GitHub', 'Linux', 'Vercel', 'Vite'] },
];

export const languages = [
  { name: 'Español', level: 'Nativo', value: 100 },
  { name: 'Inglés', level: 'Básico', value: 30 },
];

export type Project = {
  name: string;
  year: string;
  kind: string;
  description: string;
  highlights: string[];
  stack: string[];
  repo?: string;
  demo?: string;
  image?: ImageMetadata;
  accent?: 'mint' | 'sky' | 'amber' | 'rose';
};

export const featured: Project = {
  name: 'Cinecom',
  year: '2026',
  kind: 'Full Stack · App web',
  description:
    'Catálogo interactivo de películas y series con búsqueda, filtros, favoritos, compras y membresía VIP simulada. El frontend consume una API REST propia que persiste todo en PostgreSQL.',
  highlights: [
    'API REST con Express 5 y base de datos PostgreSQL (esquema + seed)',
    'Autenticación con hash bcrypt y sesiones JWT',
    'Componentes tipados con React 19 + TypeScript',
  ],
  stack: ['React', 'TypeScript', 'Vite', 'Express', 'PostgreSQL', 'JWT'],
  repo: 'https://github.com/Geovani-ol/Cinecom',
  demo: 'https://cinecom-six.vercel.app/',
  image: cinecom,
};

export const projects: Project[] = [
  {
    name: 'Raíz Verde',
    year: '2025',
    kind: 'Full Stack · Plataforma educativa',
    description:
      'Plataforma para agricultura urbana: curso en video para construir invernaderos caseros, guías de más de 10 cultivos, foro comunitario y donaciones.',
    highlights: [],
    stack: ['Astro', 'React', 'Tailwind', 'Supabase'],
    repo: 'https://github.com/Geovani-ol/raiz-verde',
    demo: 'https://raiz-verde.vercel.app',
    image: raizVerde,
    accent: 'mint',
  },
  {
    name: 'TaskFlow',
    year: '2026',
    kind: 'Full Stack · Colaboración en tiempo real',
    description:
      'Tablero Kanban colaborativo estilo Trello: proyectos, columnas, drag & drop, comentarios por tarea y cambios en tiempo real.',
    highlights: [],
    stack: ['Astro', 'React', 'Supabase Realtime', 'FastAPI'],
    repo: 'https://github.com/Geovani-ol/TaskFlow',
    accent: 'sky',
  },
  {
    name: 'Librería',
    year: '2026',
    kind: 'Full Stack · E-commerce',
    description:
      'Tienda de libros con catálogo, detalle de producto, carrito de compras y panel de administración, sobre una API propia.',
    highlights: [],
    stack: ['Astro', 'React', 'Tailwind', 'FastAPI', 'Python'],
    repo: 'https://github.com/Geovani-ol/Libreria',
    accent: 'amber',
  },
  {
    name: 'Mis XV · Guadalupe',
    year: '2026',
    kind: 'Cliente real · Invitación digital',
    description:
      'Invitación web para un evento: detalles, galería, confirmación de asistencia (individual, acompañada o familiar) y panel de administración con conteo de invitados.',
    highlights: [],
    stack: ['Astro', 'Tailwind', 'JavaScript'],
    repo: 'https://github.com/Geovani-ol/misxv-guadalupe',
    demo: 'https://misxv-guadalupe.vercel.app',
    image: misxv,
    accent: 'rose',
  },
  {
    name: 'Papelería Lobato',
    year: '2026',
    kind: 'Cliente real · Catálogo de negocio',
    description:
      'Sitio para un negocio de rosas eternas artesanales: catálogo visual, lista de precios y contacto para pedidos, optimizado para móvil.',
    highlights: [],
    stack: ['Astro', 'Tailwind', 'JavaScript'],
    repo: 'https://github.com/Geovani-ol/Papeleria-Lobato',
    demo: 'https://papeleria-lobato.vercel.app',
    image: papeleria,
    accent: 'rose',
  },
  {
    name: 'Conoce México',
    year: '2025',
    kind: 'Escritorio · Patrimonio cultural',
    description:
      'Aplicación de escritorio para gestionar y visualizar patrimonio cultural, con arquitectura modular MVC preparada para integrarse con una API REST.',
    highlights: [],
    stack: ['Java', 'Swing', 'SQL', 'MVC'],
    accent: 'amber',
  },
];
