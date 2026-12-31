import { Link } from "react-router-dom";
import { chapters } from "@/data/mockData";

// `full` muestra el enfoque completo (página de capítulos); sin él, el resumen (portada).
const ChapterCards = ({ full = false }: { full?: boolean }) => (
  <div className="divide-y border-y">
    {chapters.map((chapter) => (
      <article key={chapter.id} className="grid gap-x-10 gap-y-3 py-8 md:grid-cols-[17rem_1fr]">
        <div>
          <h3 className="flex items-start gap-3">
            <span aria-hidden="true" className={`mt-1 h-4 w-4 shrink-0 ${chapter.bgColorClass}`} />
            <Link to={`/chapter/${chapter.id}`} className="hover:underline decoration-2 underline-offset-4">
              {chapter.name}
            </Link>
          </h3>
          <p className="suave mt-2 md:pl-7">{chapter.leader}</p>
        </div>
        <div className="max-w-[65ch]">
          <p>{full ? chapter.focus : chapter.description}</p>
          <ul className="suave mt-3 list-disc pl-5 marker:text-border grid gap-x-8 sm:grid-cols-2">
            {chapter.researchLines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </article>
    ))}
  </div>
);

export default ChapterCards;
