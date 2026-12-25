import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { DEFAULT_META, PAGES } from "@/seo";

// Al navegar sin recargar, mantiene el título y la descripción de cada página.
const Seo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = PAGES[pathname.replace(/\/$/, "") || "/"] ?? DEFAULT_META;
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
  }, [pathname]);

  return null;
};

export default Seo;
