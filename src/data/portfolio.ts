import type { ImageMetadata } from "astro";
import wcartImage from "@/assets/projects/wcart-desktop.png";
import csvExplorerImage from "@/assets/projects/csv-explorer_desktop.png";
import microTpvImage from "@/assets/projects/micro-tpv-tablet.png";

export type ProjectCardData = {
  label: string;
  title: string;
  description: string[];
  image: {
    src: ImageMetadata;
    alt: string;
    fit?: "contain" | "cover";
  };
  tags: string[];
  links: {
    blog?: string;
    web?: string;
    source?: string;
  };
};

export type TimelineEntry = {
  start: string;
  dates: string;
  phase?: string;
  tag?: string;
};

export type Project = {
  title: string;
  timeline?: TimelineEntry[];
} & (
  | { finished: true; card: Omit<ProjectCardData, "title"> }
  | { finished: false; card: Pick<ProjectCardData, "label" | "description"> }
  | { card?: undefined; finished?: undefined }
);

export const projects: Project[] = [
  {
    title: "Microblog",
    timeline: [{ start: "2025-02", dates: "Feb 2025 – May 2025", tag: "Tutorial" }],
  },
  {
    title: "Wcart",
    finished: true,
    card: {
      label: "Cartas digitales para restaurantes",
      description: [
        "Wcart permite descubrir restaurantes y consultar sus cartas digitales desde una aplicación web. Los usuarios pueden buscar y filtrar restaurantes, crear una cuenta y guardar sus favoritos para encontrarlos fácilmente.",
        "Para la administración, desarrollé un panel desde el que se pueden crear y configurar restaurantes, organizar sus cartas por secciones y gestionar platos, imágenes, descripciones y precios. Así, la información de cada restaurante se puede mantener desde un mismo lugar.",
      ],
      image: {
        src: wcartImage,
        alt: "Vista de escritorio de Wcart con búsqueda, filtros y listado de restaurantes",
      },
      tags: [
        "Python",
        "Flask",
        "Jinja2",
        "JavaScript",
        "Bootstrap",
        "PostgreSQL",
        "SQLAlchemy",
        "Docker",
      ],
      links: {
        web: "https://wcart.onrender.com",
      },
    },
    timeline: [{ start: "2025-06", dates: "Jun 2025 – Nov 2025", tag: "Proyecto personal" }],
  },
  {
    title: "VisuTask",
    finished: false,
    card: {
      label: "Gestión de tareas con tableros kanban",
      description: [
        "Una aplicación para organizar tareas mediante tableros kanban. La parte de servidor está completa, mientras que la interfaz quedó pausada durante una refactorización.",
      ],
    },
    timeline: [
      {
        start: "2025-11",
        dates: "Nov 2025 – Dic 2025",
        phase: "Backend API",
      },
      { start: "2026-01", dates: "Ene 2026 – Abr 2026", phase: "Frontend" },
      {
        start: "2026-07",
        dates: "Jul 2026 – Oct 2026",
        phase: "Refactor frontend",
        tag: "Pausado",
      },
    ],
  },
  {
    title: "Micro TPV",
    finished: true,
    card: {
      label: "Terminal de punto de venta para restaurantes",
      description: [
        "Aplicación de punto de venta para gestionar pedidos de comida y bebida en un restaurante. Permite añadir productos, calcular el importe y la vuelta, imprimir tickets y exportar el historial de ventas a Excel.",
        "Desarrollé la aplicación por encargo y me ocupé también de preparar el equipo, configurar los servicios y ponerla en marcha en el entorno del restaurante. Después de la entrega, continué manteniéndola e incorporando cambios.",
      ],
      image: {
        src: microTpvImage,
        alt: "Vista de Micro TPV en una tableta con el catálogo de productos y un pedido",
      },
      tags: ["TypeScript", "Vite", "Python", "FastAPI", "Vitest", "PWA", "ESC/POS"],
      links: {},
    },
    timeline: [{ start: "2026-04", dates: "Abr 2026 – May 2026", tag: "Encargo" }],
  },
  {
    title: "CSV Explorer",
    finished: true,
    card: {
      label: "Exploración de archivos CSV",
      description: [
        "CSV Explorer permite cargar y explorar archivos CSV desde el navegador mediante una tabla accesible y adaptable. Incluye búsqueda, paginación y resúmenes de columnas numéricas para facilitar la consulta de los datos.",
        "El procesamiento se realiza localmente, sin enviar los archivos a un servidor, de modo que los datos permanecen en el dispositivo del usuario.",
      ],
      image: {
        src: csvExplorerImage,
        alt: "Vista de CSV Explorer con una tabla de datos CSV",
        fit: "cover",
      },
      tags: ["TypeScript", "React", "Vite", "Tailwind CSS"],
      links: {
        web: "https://minvdev.github.io/csv-explorer",
        source: "https://github.com/minvdev/csv-explorer",
      },
    },
    timeline: [{ start: "2026-11", dates: "Nov 2026 – Dic 2026", tag: "Proyecto personal" }],
  },
  {
    title: "Portfolio",
    timeline: [{ start: "2026-12", dates: "Dic 2026" }],
  },
];

export const timeline = projects
  .flatMap((project) =>
    (project.timeline ?? []).map((entry) => ({
      ...entry,
      title: entry.phase ? `${project.title} (${entry.phase})` : project.title,
    })),
  )
  .sort((a, b) => a.start.localeCompare(b.start))
  .map((p) => ({ title: p.title, dates: p.dates, tag: p.tag }));

export const siteLinks = {
  home: "https://minvdev.github.io/portfolio",
  github: "https://github.com/minvdev",
  linkedin: "https://www.linkedin.com/in/minvdev",
};

export const contactEmail = "minvdev@gmail.com";
