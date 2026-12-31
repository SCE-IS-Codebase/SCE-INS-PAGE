import { Link } from "react-router-dom";
import { chapters } from "@/data/mockData";

// Los cuatro parches de la SCE, cada uno sobre el color de su capítulo.
const ChapterStrip = () => (
  <nav aria-label="Capítulos" className="grid grid-cols-2 lg:grid-cols-4">
    {chapters.map((chapter) => (
      <Link key={chapter.id} to={`/chapter/${chapter.id}`} className={`parche ${chapter.bgColorClass}`}>
        <span className="parche-fondo">
          <img src={chapter.logo} alt="" width={191} height={210} />
        </span>
        <span className="parche-nombre">{chapter.name}</span>
      </Link>
    ))}
  </nav>
);

export default ChapterStrip;
