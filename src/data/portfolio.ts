import type { ImageMetadata } from "astro";
import wcartImage from "@/assets/projects/wcart_mobile(search).png";
import csvExplorerImage from "@/assets/projects/csv-explorer_desktop.png";

export type ProjectCardData = {
  label: string;
  title: string;
  description: string;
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
    title: "Wcart",
    finished: true,
    card: {
      label: "App de cartas para restaurantes",
      description:
        "Aplicación web de cartas digitales con búsqueda, filtros y un panel de administración para restaurantes. Aplicación web de cartas digitales con búsqueda, filtros y un panel de administración para restaurantes. Aplicación web de cartas digitales con búsqueda, filtros y un panel de administración para restaurantes. Aplicación web de cartas digitales con búsqueda, filtros y un panel de administración para restaurantes.",
      image: {
        src: wcartImage,
        alt: "Vista móvil de Wcart con búsqueda y listado de restaurantes",
      },
      tags: ["Flask", "Python", "JavaScript", "Postgres"],
      links: {
        web: "https://wcart.onrender.com",
        source: "https://github.com/minvdev/wcart",
      },
    },
    timeline: [{ start: "2025-06", dates: "Jun 2025 – Nov 2025" }],
  },
  {
    title: "CSV Explorer",
    finished: true,
    card: {
      label: "App para visualizar archivos CSV",
      description:
        "Aplicación web para trabajar con archivos CSV. Ofrece visualización, filtrado y cálculo sencillo para trabajar con datos privados en local sin enviar nada a la nube.",
      image: {
        src: csvExplorerImage,
        alt: "Vista de CSV Explorer que visualiza una tabla de datos CSV",
        fit: "cover",
      },
      tags: ["JavaScript", "React", "Tailwindcss"],
      links: {
        web: "https://minvdev.github.io/csv-explorer",
        source: "https://github.com/minvdev/csv-explorer",
      },
    },
    timeline: [{ start: "2026-11", dates: "Nov 2026 – Dic 2026", tag: "Desplegado" }],
  },
  {
    title: "VisuTask",
    finished: false,
    card: {
      label: "Aplicación de gestión de tareas",
      description:
        "Aplicación de gestión de tareas con tableros de estilo kanban, actualmente pausada.",
    },
    timeline: [
      {
        start: "2025-11",
        dates: "Nov 2025 – Dic 2025",
        phase: "Backend API",
        tag: "En desarrollo",
      },
      { start: "2026-01", dates: "Ene 2026 – Abr 2026", phase: "Frontend", tag: "En desarrollo" },
      {
        start: "2026-07",
        dates: "Jul 2026 – Oct 2026",
        phase: "Refactor frontend",
        tag: "En desarrollo",
      },
    ],
  },
  {
    title: "Microblog",
    timeline: [{ start: "2025-02", dates: "Feb 2025 – May 2025", tag: "Tutorial" }],
  },
  {
    title: "Micro TPV",
    timeline: [{ start: "2026-04", dates: "Abr 2026 – May 2026", tag: "Proyecto entregado" }],
  },
];

export const timeline = projects
  .flatMap((project) =>
    (project.timeline ?? []).map((entry) => ({
      ...entry,
      title: entry.phase ? `${project.title} · ${entry.phase}` : project.title,
    })),
  )
  .sort((a, b) => a.start.localeCompare(b.start))
  .map((p) => ({ title: p.title, dates: p.dates, tag: p.tag }));

export const siteLinks = {
  home: "https://minvdev.github.io/portfolio",
  github: "https://github.com/minvdev",
  linkedin: "https://www.linkedin.com/in/minvdev",
};

export const contactEmail = "mi-email@example.com";
