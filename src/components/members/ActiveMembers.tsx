import { useState } from "react";
import { chapters } from "@/data/mockData";

// Solo nombre e inicial del apellido, por privacidad.
const members = [
  { id: 5600, name: "Rachel N.", chapters: ["data-science"], joinedYear: 2025 },
  { id: 5601, name: "Scarlet L.", chapters: ["data-science", "security"], joinedYear: 2025 },
  { id: 5602, name: "Wara B.", chapters: ["data-science", "business"], joinedYear: 2025 },
  { id: 5603, name: "Yorck L.", chapters: ["data-science", "business"], joinedYear: 2025 },
  { id: 5604, name: "Axl K.", chapters: ["data-science", "security"], joinedYear: 2025 },
  { id: 5605, name: "Adrián F.", chapters: ["data-science", "business"], joinedYear: 2025 },
  { id: 5606, name: "Manuel F.", chapters: ["data-science", "security"], joinedYear: 2025 },
  { id: 5607, name: "Alvaro A.", chapters: ["business", "systems"], joinedYear: 2025 },
  { id: 5608, name: "Jesus A.", chapters: ["security", "systems"], joinedYear: 2025 },
  { id: 5609, name: "Kayro C.", chapters: ["security", "business", "systems"], joinedYear: 2025 },
  { id: 5610, name: "Adrian A.", chapters: ["business"], joinedYear: 2025 },
  { id: 5611, name: "Valeria C.", chapters: ["security", "systems"], joinedYear: 2025 },
  { id: 5612, name: "Andres C.", chapters: ["data-science", "security", "business", "systems"], joinedYear: 2025 },
  { id: 1331, name: "Abel I.", chapters: ["data-science"], joinedYear: 2024 },
  { id: 1337, name: "Carlos A.", chapters: ["security"], joinedYear: 2024 },
  { id: 1417, name: "Alvaro G.", chapters: ["data-science", "security"], joinedYear: 2024 },
  { id: 1418, name: "Jhulianna V.", chapters: ["data-science"], joinedYear: 2024 },
  { id: 1419, name: "Josue A.", chapters: ["security"], joinedYear: 2024 },
  { id: 1420, name: "Luciana V.", chapters: ["security"], joinedYear: 2024 },
  { id: 1910, name: "Andy F.", chapters: ["data-science"], joinedYear: 2024 },
  { id: 2625, name: "Gino C.", chapters: ["data-science"], joinedYear: 2024 },
  { id: 2671, name: "Alejandro A.", chapters: ["data-science", "security"], joinedYear: 2024 },
  { id: 3969, name: "Christian M.", chapters: ["data-science"], joinedYear: 2024 },
  { id: 4203, name: "Max A.", chapters: ["data-science", "security"], joinedYear: 2024 },
  { id: 4321, name: "Oscar C.", chapters: ["data-science"], joinedYear: 2023 },
  { id: 5571, name: "Ignacio R.", chapters: ["security"], joinedYear: 2024 },
  { id: 6808, name: "Cesar M.", chapters: ["data-science"], joinedYear: 2024 },
  { id: 6973, name: "Ariel O.", chapters: ["security"], joinedYear: 2024 },
  { id: 7209, name: "Luis D.", chapters: ["security"], joinedYear: 2024 },
  { id: 7746, name: "Andrea L.", chapters: ["data-science"], joinedYear: 2024 },
  { id: 8080, name: "Miguel A.", chapters: ["data-science"], joinedYear: 2023 },
  { id: 8540, name: "Jaime I.", chapters: ["security"], joinedYear: 2024 },
  { id: 8984, name: "Jaicel J.", chapters: ["data-science"], joinedYear: 2024 },
];

const years = [...new Set(members.map((member) => member.joinedYear))].sort((a, b) => b - a);
const chapterById = Object.fromEntries(chapters.map((chapter) => [chapter.id, chapter]));

const ActiveMembers = () => {
  const [filter, setFilter] = useState<string | null>(null);
  const shown = members.filter((member) => !filter || member.chapters.includes(filter));

  const filterButton = (id: string | null, name: string) => (
    <button
      key={name}
      onClick={() => setFilter(id)}
      aria-pressed={filter === id}
      className="inline-flex items-center gap-2.5 rounded-md border-2 border-border px-3.5 py-2 font-semibold leading-tight text-left hover:border-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
    >
      {id && <span aria-hidden="true" className={`h-3.5 w-3.5 shrink-0 ${chapterById[id].bgColorClass}`} />}
      {name}
    </button>
  );

  return (
    <section className="marco pb-16 md:pb-24">
      <h2>Miembros activos</h2>
      <p className="suave mt-3">Los cuadros de color indican en qué capítulos participa cada persona.</p>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filtrar por capítulo">
        {filterButton(null, "Todos")}
        {chapters.map((chapter) => filterButton(chapter.id, chapter.name))}
      </div>

      <div className="mt-10 space-y-10" aria-live="polite">
        {years.map((year) => {
          const group = shown.filter((member) => member.joinedYear === year);
          return (
            group.length > 0 && (
              <div key={year} className="grid gap-x-10 gap-y-3 border-t pt-5 md:grid-cols-[10rem_1fr]">
                <h3>Desde {year}</h3>
                <ul className="grid grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2.5">
                  {group.map((member) => (
                    <li key={member.id} className="flex flex-wrap items-center gap-x-3">
                      {member.name}
                      <span className="flex gap-1">
                        {member.chapters.map((id) => (
                          <span key={id} title={chapterById[id].name} className={`h-3 w-3 ${chapterById[id].bgColorClass}`}>
                            <span className="sr-only">{chapterById[id].name}. </span>
                          </span>
                        ))}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          );
        })}
      </div>
    </section>
  );
};

export default ActiveMembers;
