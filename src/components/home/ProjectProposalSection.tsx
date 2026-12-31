const FORM = "https://docs.google.com/forms/d/e/1FAIpQLSc9a8pbHMaSny4hHzvSk6i_Oha9ItIbY4gIMKoaJOZ6QABolQ/viewform?usp=dialog";

const ProjectProposalSection = () => (
  <section className="bg-muted seccion">
    <div className="marco grid gap-x-12 gap-y-6 lg:grid-cols-2">
      <h2>¿Tienes una idea? Propón tu proyecto</h2>
      <div className="max-w-[60ch]">
        <p>
          Si eres miembro de la SCE, te orientamos para convertir tu idea en un proyecto y te ayudamos a encontrar
          compañeros con las habilidades que necesitas. Si tiene potencial comercial, te acompañamos a crear una startup
          y a buscar financiamiento.
        </p>
        <a href={FORM} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">Proponer un proyecto</a>
      </div>
    </div>
  </section>
);

export default ProjectProposalSection;
