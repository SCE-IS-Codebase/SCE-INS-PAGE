import { Link } from "react-router-dom";
import Layout from "../components/layout/Layout";

const NotFound = () => (
  <Layout>
    <div className="marco py-20 md:py-28 flex flex-col-reverse sm:flex-row sm:items-center gap-10">
      <div>
        <h1>Esta página no existe</h1>
        <p className="mt-4 mb-7 text-xl">Puede que el enlace esté mal escrito o que la hayamos movido.</p>
        <Link to="/" className="btn-primary">Ir al inicio</Link>
      </div>
      <img src="/images/sce-logo.webp" alt="" width={220} height={220} className="w-40 sm:w-56" />
    </div>
  </Layout>
);

export default NotFound;
