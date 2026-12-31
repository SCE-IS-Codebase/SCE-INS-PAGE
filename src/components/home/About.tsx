const About = () => (
  <section className="marco seccion grid gap-x-12 gap-y-8 md:grid-cols-[17rem_1fr]">
    <h2>Quiénes somos</h2>
    <dl className="max-w-[65ch] space-y-8">
      <div>
        <dt className="text-xl font-bold">Misión</dt>
        <dd className="mt-2">
          Promover y apoyar la investigación aplicada en cada área de especialización, fomentar la colaboración,
          impulsar la innovación y generar resultados para promover el rendimiento académico de los miembros y
          potenciar la calidad de los estudiantes de la carrera.
        </dd>
      </div>
      <div>
        <dt className="text-xl font-bold">Visión</dt>
        <dd className="mt-2">
          Ser un programa de excelencia que equipe a estudiantes tutores y tutelados con experiencia de primera mano
          de la nueva realidad colaborativa en nuestro rubro.
        </dd>
      </div>
      <div>
        <dt className="text-xl font-bold">Cómo funcionan los capítulos</dt>
        <dd className="mt-2">
          Si eres estudiante regular, puedes suscribirte a uno o más. Los docentes publican contenido y se organizan
          talleres y seminarios en los que puedes participar. Más adelante, si quieres, te incorporas como miembro completo.
        </dd>
      </div>
    </dl>
  </section>
);

export default About;
