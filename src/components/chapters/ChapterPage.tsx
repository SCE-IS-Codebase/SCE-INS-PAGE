import { Link, useParams } from "react-router-dom";
import { chapters } from "@/data/mockData";

const ChapterPage = () => {
  const { id } = useParams<{ id: string }>();
  // Se busca al dibujar, no después: así la página ya generada lleva el texto del capítulo.
  const chapter = chapters.find((c) => c.id === id);

  if (!chapter) {
    return (
      <div className="marco py-24">
        <h1>Este capítulo no existe</h1>
        <p className="mt-6">
          <Link to="/chapters" className="enlace">Ver los cuatro capítulos</Link>
        </p>
      </div>
    );
  }

  return (
    <article>
      <header>
        <div className={chapter.bgColorClass}>
          <div className="marco pt-8 md:pt-12">
            <img
              src={chapter.logo}
              alt={`Parche del capítulo ${chapter.name}`}
              width={218}
              height={240}
              className="relative z-10 h-44 md:h-60 w-auto -mb-8"
            />
          </div>
        </div>
        <div className="bg-negro text-white">
          <h1 className="marco pt-14 pb-8">{chapter.name}</h1>
        </div>
      </header>

      <div className="marco seccion grid gap-12 md:grid-cols-[1fr_17rem]">
        <div className="max-w-[65ch]">
          <p className="text-xl">{chapter.longDescription}</p>
          <p className="mt-5">{chapter.focus}</p>

          <h2 className="mt-12 mb-5">Líneas de investigación</h2>
          <ul className="space-y-3">
            {chapter.researchLines.map((line) => (
              <li key={line} className="flex gap-3">
                <span aria-hidden="true" className={`mt-2 h-3 w-3 shrink-0 ${chapter.bgColorClass}`} />
                {line}
              </li>
            ))}
          </ul>
        </div>

        <aside className="space-y-8">
          <div>
            <h2 className="text-xl md:text-xl">Responsable</h2>
            <p className="mt-1">{chapter.leader}</p>
          </div>
          <div>
            <h2 className="text-xl md:text-xl">Participa</h2>
            <p className="mt-1 mb-4">Puedes suscribirte a uno o más capítulos.</p>
            <Link to="/membership" className="btn-primary">Cómo ser miembro</Link>
          </div>
        </aside>
      </div>

      <nav aria-label="Otros capítulos" className="marco pb-16">
        <h2 className="text-xl md:text-xl mb-3">Otros capítulos</h2>
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          {chapters
            .filter((other) => other.id !== chapter.id)
            .map((other) => (
              <li key={other.id} className="flex items-center gap-2.5">
                <span aria-hidden="true" className={`h-3 w-3 ${other.bgColorClass}`} />
                <Link to={`/chapter/${other.id}`} className="underline underline-offset-4 decoration-border hover:decoration-current">
                  {other.name}
                </Link>
              </li>
            ))}
        </ul>
      </nav>
    </article>
  );
};

export default ChapterPage;
