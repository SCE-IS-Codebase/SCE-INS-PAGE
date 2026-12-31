import { team } from "@/data/mockData";

const TeamSection = ({ standalone = false }: { standalone?: boolean }) => (
  <section className={`marco ${standalone ? "pb-14 md:pb-20" : "seccion"}`}>
    <h2 className="mb-8">Directiva</h2>
    <ul className="grid gap-x-10 gap-y-10 md:grid-cols-3">
      {team.map((member) => (
        <li key={member.id}>
          {member.image && (
            <img src={member.image} alt="" loading="lazy" className="mb-4 w-full aspect-[4/5] object-cover rounded-md" />
          )}
          <p className="suave">{member.position}</p>
          <h3 className="mt-1 text-2xl [font-stretch:88%]">{member.name}</h3>
          {member.email && <p className="mt-2"><a href={`mailto:${member.email}`} className="enlace">{member.email}</a></p>}
          {member.whatsapp && (
            <p className="mt-2">
              <a href={`https://wa.me/${member.whatsapp}`} target="_blank" rel="noopener noreferrer" className="enlace">
                WhatsApp: {member.whatsapp}
              </a>
            </p>
          )}
          {member.calendarLink && (
            <p className="mt-2">
              <a href={member.calendarLink} target="_blank" rel="noopener noreferrer" className="enlace">Agendar reunión</a>
            </p>
          )}
        </li>
      ))}
    </ul>
  </section>
);

export default TeamSection;
