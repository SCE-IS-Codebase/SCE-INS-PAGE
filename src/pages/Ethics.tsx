import Layout, { PageHeader } from "../components/layout/Layout";
import { team } from "../data/mockData";

const ethicalValues = [
  { title: "Integridad", description: "Actuamos con honestidad y ética en todas nuestras actividades de investigación." },
  { title: "Confidencialidad", description: "Respetamos la privacidad y protegemos la información sensible en nuestros proyectos." },
  { title: "Responsabilidad", description: "Asumimos la responsabilidad de nuestras acciones y decisiones en el ámbito científico." },
  { title: "Respeto y equidad", description: "Promovemos un ambiente inclusivo y equitativo para todos los miembros." },
  { title: "Transparencia", description: "Comunicamos de manera clara y abierta nuestros procesos y resultados." },
];

const Ethics = () => (
  <Layout>
    <PageHeader title="Normas y contacto">Los valores que guían nuestras actividades e investigaciones.</PageHeader>

    <section className="marco pb-14 md:pb-20">
      <h2 className="sr-only">Valores</h2>
      <dl className="divide-y border-y">
        {ethicalValues.map((value) => (
          <div key={value.title} className="grid gap-x-10 gap-y-1 py-5 md:grid-cols-[17rem_1fr]">
            <dt className="text-xl font-bold">{value.title}</dt>
            <dd className="max-w-[65ch]">{value.description}</dd>
          </div>
        ))}
      </dl>
    </section>

    <section className="bg-muted seccion">
      <div className="marco grid gap-x-10 gap-y-8 md:grid-cols-[17rem_1fr_1fr]">
        <h2>Contacto</h2>
        <div>
          <h3>Ing. Lourdes Peredo</h3>
          <p className="suave mt-1 mb-3">Docente coordinadora de la SCE</p>
          <a href="mailto:lperedo.q@ucb.edu.bo" className="enlace">lperedo.q@ucb.edu.bo</a>
        </div>
        <div>
          <h3>Directiva de la SCE</h3>
          <p className="suave mt-1 mb-3">{team.map((member) => member.name.split(" ")[0]).join(", ")}</p>
          <p><a href="mailto:sce.centro@gmail.com" className="enlace">sce.centro@gmail.com</a></p>
          <p className="mt-2">
            <a href="https://www.instagram.com/sce.ins/" target="_blank" rel="noopener noreferrer" className="enlace">@sce.ins en Instagram</a>
          </p>
        </div>
      </div>
    </section>
  </Layout>
);

export default Ethics;
