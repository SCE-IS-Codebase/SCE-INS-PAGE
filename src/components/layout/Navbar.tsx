import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";

interface NavbarProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const navigation = [
  { name: "Inicio", href: "/" },
  { name: "Capítulos", href: "/chapters" },
  { name: "Proyectos", href: "/projects" },
  { name: "Membresía", href: "/membership" },
  { name: "Equipo", href: "/team" },
  { name: "Normas", href: "/ethics" },
];

const Navbar = ({ isDarkMode, toggleDarkMode }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setIsOpen(false), [pathname]);

  const isCurrent = (href: string) => pathname === href || (href === "/chapters" && pathname.startsWith("/chapter/"));

  const links = navigation.map((item) => (
    <Link
      key={item.href}
      to={item.href}
      aria-current={isCurrent(item.href) ? "page" : undefined}
      className="block py-2 font-semibold border-b-[3px] border-transparent hover:border-border aria-[current=page]:border-chapter-security"
    >
      {item.name}
    </Link>
  ));

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-background border-b">
      <div className="marco flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2.5 text-lg font-bold leading-none">
          <img src="/images/sce-logo.webp" alt="" width={44} height={44} className="h-11 w-11" />
          SCE Norbert Wiener
        </Link>

        <div className="flex items-center gap-1 lg:gap-7">
          <nav aria-label="Principal" className="hidden lg:flex gap-7">
            {links}
          </nav>
          <button
            onClick={toggleDarkMode}
            className="p-2.5 rounded-md hover:bg-muted"
            aria-label={isDarkMode ? "Usar modo claro" : "Usar modo oscuro"}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2.5 rounded-md hover:bg-muted"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav aria-label="Principal" className="lg:hidden marco grid grid-cols-2 gap-x-8 gap-y-1 border-t py-4">
          {links}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
