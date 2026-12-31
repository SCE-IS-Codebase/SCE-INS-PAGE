import { ReactNode } from "react";
import { useTheme } from "@/hooks/use-theme";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen flex flex-col">
    <Navbar {...useTheme()} />
    <main className="flex-1 pt-16">{children}</main>
    <Footer />
  </div>
);

interface PageHeaderProps {
  title: string;
  children?: ReactNode;
}

export const PageHeader = ({ title, children }: PageHeaderProps) => (
  <header className="marco pt-12 md:pt-20 pb-8 md:pb-10">
    <h1>{title}</h1>
    {children && <p className="suave text-xl mt-4 max-w-2xl">{children}</p>}
  </header>
);

export default Layout;
