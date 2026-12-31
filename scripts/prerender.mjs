// Escribe un HTML por página, con su contenido, título y descripción, y el mapa del sitio.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { PAGES, render } from "../dist-ssr/entry-server.js";

const host = process.env.SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "sce-ins.vercel.app";
const site = (host.startsWith("http") ? host : `https://${host}`).replace(/\/$/, "");
const template = await readFile("dist/index.html", "utf8");
const escape = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Sociedad Científica Estudiantil Norbert Wiener",
  alternateName: ["SCE-INS", "SCE Ingeniería de Sistemas UCB La Paz"],
  url: `${site}/`,
  logo: `${site}/images/SCE-LOGO-V4.png`,
  email: "sce.centro@gmail.com",
  sameAs: ["https://www.instagram.com/sce.ins/"],
  parentOrganization: { "@type": "CollegeOrUniversity", name: 'Universidad Católica Boliviana "San Pablo"', url: "https://lpz.ucb.edu.bo" },
  address: { "@type": "PostalAddress", addressLocality: "La Paz", addressCountry: "BO" },
};

// Nombre del sitio en los resultados de Google y ruta de cada página («Inicio > Capítulos > …»).
const website = { "@context": "https://schema.org", "@type": "WebSite", name: "SCE Norbert Wiener", alternateName: organization.name, url: `${site}/`, inLanguage: "es-BO" };
const breadcrumbs = (route) => {
  const steps = route.startsWith("/chapter/") ? ["/", "/chapters", route] : ["/", route];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: steps.map((step, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: step === "/" ? "Inicio" : PAGES[step].title.split(" | ")[0],
      item: `${site}${step}`,
    })),
  };
};
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;

const page = (route, meta, { index = true } = {}) => {
  const url = `${site}${route}`;
  const head = [
    `<title>${escape(meta.title)}</title>`,
    `<meta name="description" content="${escape(meta.description)}" />`,
    ...(index
      ? [
          `<link rel="canonical" href="${url}" />`,
          `<meta property="og:type" content="website" />`,
          `<meta property="og:locale" content="es_BO" />`,
          `<meta property="og:site_name" content="SCE Norbert Wiener" />`,
          `<meta property="og:title" content="${escape(meta.title)}" />`,
          `<meta property="og:description" content="${escape(meta.description)}" />`,
          `<meta property="og:url" content="${url}" />`,
          `<meta property="og:image" content="${site}/images/compartir.jpg" />`,
          `<meta property="og:image:width" content="1200" />`,
          `<meta property="og:image:height" content="630" />`,
          `<meta property="og:image:alt" content="Sociedad Científica Estudiantil Norbert Wiener, Ingeniería de Sistemas, UCB La Paz" />`,
          `<meta name="twitter:card" content="summary_large_image" />`,
        ]
      : [`<meta name="robots" content="noindex" />`]),
    ...(route === "/" ? [jsonLd(website), jsonLd(organization)] : index ? [jsonLd(breadcrumbs(route))] : []),
  ].join("\n    ");
  return template
    .replace(/<title>.*<\/title>\s*<meta name="description"[^>]*>/s, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${render(route)}</div>`);
};

for (const [route, meta] of Object.entries(PAGES)) {
  const file = path.join("dist", route === "/" ? "index.html" : `${route}.html`);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, page(route, meta));
}
await writeFile("dist/404.html", page("/404", { title: "Página no encontrada | SCE Norbert Wiener", description: "Esta página no existe." }, { index: false }));

const urls = Object.keys(PAGES).map((route) => `  <url><loc>${site}${route}</loc></url>`).join("\n");
await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
await rm("dist-ssr", { recursive: true });
console.log(`${Object.keys(PAGES).length} páginas generadas para ${site}`);
