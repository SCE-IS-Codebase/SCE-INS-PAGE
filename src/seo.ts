import { chapters } from "./data/mockData";

export interface PageMeta {
  title: string;
  description: string;
}

const SUFFIX = "SCE Norbert Wiener, UCB La Paz";

export const DEFAULT_META: PageMeta = {
  title: "SCE Norbert Wiener | Sociedad Científica de Ingeniería de Sistemas, UCB La Paz",
  description:
    "Sociedad Científica Estudiantil Norbert Wiener, de Ingeniería de Sistemas de la Universidad Católica Boliviana en La Paz: investigación, proyectos y cómo ser parte.",
};

// Las rutas de esta lista son las que se generan como páginas y aparecen en el mapa del sitio.
export const PAGES: Record<string, PageMeta> = {
  "/": DEFAULT_META,
  "/chapters": {
    title: `Capítulos de investigación | ${SUFFIX}`,
    description:
      "Ciencia de Datos, Seguridad de Información, Tecnología Empresarial y Hardware y Software: los capítulos de investigación de la SCE de Ingeniería de Sistemas.",
  },
  "/membership": {
    title: `Cómo ser miembro | ${SUFFIX}`,
    description: "Requisitos, beneficios y responsabilidades para unirte a la Sociedad Científica Estudiantil de Ingeniería de Sistemas de la UCB La Paz.",
  },
  "/team": {
    title: `Directiva y miembros | ${SUFFIX}`,
    description: "Conoce a la directiva y a los miembros de la Sociedad Científica Estudiantil Norbert Wiener de la UCB La Paz.",
  },
  "/projects": {
    title: `Proyectos | ${SUFFIX}`,
    description: "Proyectos de la SCE de Ingeniería de Sistemas de la UCB La Paz. Postula a uno o propón el tuyo.",
  },
  "/ethics": {
    title: `Valores y contacto | ${SUFFIX}`,
    description: "Misión, visión, valores y contactos de la Sociedad Científica Estudiantil Norbert Wiener.",
  },
  ...Object.fromEntries(
    chapters.map((chapter) => [
      `/chapter/${chapter.id}`,
      { title: `${chapter.name} | ${SUFFIX}`, description: `${chapter.description} Capítulo de la SCE de la UCB La Paz.` },
    ]),
  ),
};
