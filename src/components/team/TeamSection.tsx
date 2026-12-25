
import { useState, useEffect, useRef } from 'react';
import { Mail, Phone, Calendar } from 'lucide-react';
import { team } from '../../data/mockData';

const contactLink =
  'flex items-center text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary transition-colors';

const TeamSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-16 md:py-24">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Directiva</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Conoce a la directiva de nuestra sociedad científica, que promueve la investigación entre estudiantes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div
              key={member.id}
              className={`glass-card rounded-xl overflow-hidden transition-all duration-700 delay-${index * 100} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
            >
              {member.image ? (
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ) : (
                <div className="h-2 bg-gradient-to-r from-chapter-data-science via-chapter-security to-chapter-business"></div>
              )}

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{member.position}</p>
                </div>

                {member.email && (
                  <a href={`mailto:${member.email}`} className={contactLink}>
                    <Mail className="mr-3 h-5 w-5 text-gray-400" />
                    {member.email}
                  </a>
                )}

                {member.whatsapp && (
                  <a href={`https://wa.me/${member.whatsapp}`} target="_blank" rel="noopener noreferrer" className={contactLink}>
                    <Phone className="mr-3 h-5 w-5 text-gray-400" />
                    {member.whatsapp}
                  </a>
                )}

                {member.calendarLink && (
                  <a href={member.calendarLink} target="_blank" rel="noopener noreferrer" className={contactLink}>
                    <Calendar className="mr-3 h-5 w-5 text-gray-400" />
                    Agendar reunión
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
