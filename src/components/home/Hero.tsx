import { Link } from "react-router-dom";
import ChapterStrip from "../chapters/ChapterStrip";

const Hero = () => (
  <section>
    <div className="marco pt-12 md:pt-20 pb-10 md:pb-16 grid gap-x-12 gap-y-6 lg:grid-cols-[1.45fr_1fr] items-end">
      <h1 className="lg:text-7xl">
        Sociedad Científica Estudiantil Norbert&nbsp;Wiener
      </h1>
      <div>
        <p className="text-xl">
          Somos estudiantes de Ingeniería de Sistemas de la UCB La Paz. Investigamos y desarrollamos tecnología en cuatro capítulos.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/membership" className="btn-primary">Ser miembro</Link>
          <Link to="/projects" className="btn-outline">Ver proyectos</Link>
        </div>
      </div>
    </div>
    <ChapterStrip />
  </section>
);

export default Hero;
