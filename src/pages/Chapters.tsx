import Layout, { PageHeader } from "../components/layout/Layout";
import ChapterStrip from "../components/chapters/ChapterStrip";
import ChapterCards from "../components/chapters/ChapterCards";

const Chapters = () => (
  <Layout>
    <PageHeader title="Capítulos de investigación">
      Cada capítulo reúne a estudiantes y docentes en un área. Puedes suscribirte a uno o más.
    </PageHeader>
    <ChapterStrip />
    <section className="marco seccion">
      <h2 className="sr-only">Qué investiga cada capítulo</h2>
      <ChapterCards full />
    </section>
  </Layout>
);

export default Chapters;
