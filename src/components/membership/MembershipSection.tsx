import { Link } from "react-router-dom";

const FORM = "https://docs.google.com/forms/d/e/1FAIpQLSfFxMFetYzFZaDUpZgEx-yDXUdZ70ML-rGBMJDrWygfSy-FcQ/viewform?usp=dialog";
const AGREEMENT = "/documents/SCE_Acuerdo_Confidencialidad_2025_v2.pdf";

const benefits = [
  "Capacitación y actualización en las áreas de los capítulos.",
  "Grupos de trabajo con quienes quieren aprender e innovar.",
  "Contacto con empresas.",
  "Méritos por las actividades en las que participas.",
];

const responsibilities = [
  "Participar en los talleres y capacitaciones del capítulo.",
  "Participar activamente en la investigación aplicada.",
];

const Step = ({ number, children }: { number: number; children: React.ReactNode }) => (
  <li className="flex gap-5 py-6">
    <span aria-hidden="true" className="w-8 shrink-0 text-5xl font-bold leading-none [font-stretch:80%]">{number}</span>
    <div className="pt-1.5">{children}</div>
  </li>
);

const MembershipSection = ({ standalone = false }: { standalone?: boolean }) => (
  <section className={standalone ? "pb-14 md:pb-20" : "seccion bg-muted"}>
    <div className="marco">
      {!standalone && <h2 className="mb-6">Cómo ser miembro</h2>}

      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
        <ol className="divide-y border-y self-start">
          <Step number={1}>
            <h3>Ser estudiante regular de la carrera</h3>
          </Step>
          <Step number={2}>
            <h3>Llenar el formulario</h3>
            <a href={FORM} target="_blank" rel="noopener noreferrer" className="btn-primary mt-3">
              Abrir el formulario de inscripción
            </a>
          </Step>
          <Step number={3}>
            <h3>Firmar el compromiso de cumplimiento</h3>
            <a href={AGREEMENT} target="_blank" rel="noopener noreferrer" className="btn-outline mt-3">
              Descargar el compromiso (PDF)
            </a>
          </Step>
        </ol>

        <div className="space-y-9">
          <div>
            <h3>Qué ganas</h3>
            <ul className="mt-3 space-y-2 list-disc pl-5 marker:text-chapter-data-science">
              {benefits.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div>
            <h3>A qué te comprometes</h3>
            <ul className="mt-3 space-y-2 list-disc pl-5 marker:text-chapter-security">
              {responsibilities.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          {!standalone && <Link to="/membership" className="enlace inline-block">Más sobre la membresía</Link>}
        </div>
      </div>

      {standalone && (
        <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h2>Miembros completos</h2>
            <p className="mt-4">
              Proponen, planifican, organizan y desarrollan proyectos y actividades de investigación. También participan
              en los eventos a los que la SCE va como representante oficial y pueden ser coautores en la edición
              semestral de la revista de la carrera.
            </p>
          </div>
          <div>
            <h2>Actividades y eventos</h2>
            <p className="mt-4">
              Los coordinadores de cada capítulo planifican conferencias, talleres, publicaciones y proyectos. Un catálogo
              de líneas de investigación ayuda a elegir los temas según los problemas y necesidades identificados.
            </p>
          </div>
        </div>
      )}
    </div>
  </section>
);

export default MembershipSection;
