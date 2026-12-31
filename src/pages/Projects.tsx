import { useState } from "react";
import { Link } from "react-router-dom";
import Layout, { PageHeader } from "../components/layout/Layout";
import ProjectProposalSection from "../components/home/ProjectProposalSection";
import { chapters, projects, Project } from "../data/mockData";

const APPLY = "https://docs.google.com/forms/d/e/1FAIpQLSc5Ty1cZkFdtuFwLpT6RfmkU3f1ONH2Fax01u89IuDMV7KqRQ/viewform?usp=dialog";

const statusNames: Record<Project["status"], { one: string; many: string }> = {
  active: { one: "En marcha", many: "En marcha" },
  planned: { one: "Planificado", many: "Planificados" },
  completed: { one: "Completado", many: "Completados" },
};

// El filtro aparece solo cuando hay proyectos en más de un estado.
const statuses = [...new Set(projects.map((project) => project.status))];

const Projects = () => {
  const [filter, setFilter] = useState<Project["status"] | null>(null);
  const shown = projects.filter((project) => !filter || project.status === filter);

  return (
    <Layout>
      <PageHeader title="Proyectos">Postula a uno de estos proyectos o propón el tuyo.</PageHeader>

      <section className="marco pb-14 md:pb-20">
        {statuses.length > 1 && (
          <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filtrar por estado">
            {[null, ...statuses].map((status) => (
              <button
                key={status ?? "todos"}
                onClick={() => setFilter(status)}
                aria-pressed={filter === status}
                className="rounded-md border-2 border-border px-3.5 py-2 font-semibold hover:border-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
              >
                {status ? statusNames[status].many : "Todos"}
              </button>
            ))}
          </div>
        )}

        <div className="divide-y border-y">
          {shown.map((project) => {
            const chapter = chapters.find((c) => c.id === project.chapterId);
            return (
              <article key={project.id} id={project.id} className="grid gap-x-10 gap-y-4 py-8 md:grid-cols-[17rem_1fr] lg:grid-cols-[17rem_1fr_auto]">
                <div>
                  <h2 className="text-2xl md:text-3xl">{project.title}</h2>
                  {chapter && (
                    <p className="mt-2 flex items-center gap-2.5">
                      <span aria-hidden="true" className={`h-3.5 w-3.5 ${chapter.bgColorClass}`} />
                      <Link to={`/chapter/${chapter.id}`} className="hover:underline underline-offset-4">{chapter.name}</Link>
                    </p>
                  )}
                </div>
                <div className="max-w-[60ch]">
                  <p>{project.description}</p>
                  <p className="suave mt-3">
                    {statusNames[project.status].one}, equipo de {project.teamSize} personas.{" "}
                    {project.needsMembers ? "Buscamos colaboradores." : "Equipo completo."}
                  </p>
                </div>
                {project.needsMembers && (
                  <a href={APPLY} target="_blank" rel="noopener noreferrer" className="btn-outline self-start justify-self-start md:col-start-2 lg:col-start-3" aria-label={`Postular a ${project.title}`}>
                    Postular
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <ProjectProposalSection />
    </Layout>
  );
};

export default Projects;
