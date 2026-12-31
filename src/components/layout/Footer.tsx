import { Link } from "react-router-dom";

const pages = [
  { name: "Capítulos", href: "/chapters" },
  { name: "Proyectos", href: "/projects" },
  { name: "Membresía", href: "/membership" },
  { name: "Equipo", href: "/team" },
  { name: "Normas", href: "/ethics" },
];

const Footer = () => (
  <footer className="bg-negro text-white">
    <div className="marco py-12 grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
      <div className="flex gap-4 items-start">
        <img src="/images/sce-logo.webp" alt="" width={72} height={72} loading="lazy" className="h-[72px] w-[72px]" />
        <p className="max-w-xs">
          Sociedad Científica Estudiantil “Norbert Wiener”, Ingeniería de Sistemas, Universidad Católica Boliviana “San Pablo”.
        </p>
      </div>

      <ul className="columns-2 md:columns-1 space-y-1.5">
        {pages.map((page) => (
          <li key={page.href}>
            <Link to={page.href} className="hover:underline underline-offset-4">
              {page.name}
            </Link>
          </li>
        ))}
      </ul>

      <ul className="space-y-1.5">
        <li>
          <a href="mailto:sce.centro@gmail.com" className="hover:underline underline-offset-4">sce.centro@gmail.com</a>
        </li>
        <li>
          <a href="https://www.instagram.com/sce.ins/" target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
            Instagram: @sce.ins
          </a>
        </li>
        <li>
          <a href="https://github.com/SCE-IS-Codebase/SCE-INS-PAGE" target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
            Código de esta página en GitHub
          </a>
        </li>
        <li>Av. 14 de Septiembre, La Paz, Bolivia</li>
      </ul>
    </div>
  </footer>
);

export default Footer;
