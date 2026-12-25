import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import './index.css'

const root = document.getElementById("root")!;
const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

// En producción la página ya llega con su contenido; en desarrollo, vacía.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
