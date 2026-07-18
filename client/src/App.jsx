import { NavbarPrincipal } from "./components/NavbarPrincipal";
import { Hero } from "./components/Hero";
import { Nosotros } from "./components/Nosotros";
import { Servicios } from "./components/Servicios";
import { Contacto } from "./components/Contacto";
import { Footer } from "./components/Footer";
import { useScrollSpy } from "./hooks/useScrollSpy";
import { content } from "./data/content";

// Fuera del componente: si se creara en cada render, el useEffect del hook
// volveria a montar el IntersectionObserver cada vez.
const SECCIONES = content.nav.map((item) => item.id);

function App() {
  const activo = useScrollSpy(SECCIONES);

  return (
    <>
      <NavbarPrincipal activo={activo} />

      <main>
        <Hero />
        <Nosotros />
        <Servicios />
        <Contacto />
      </main>

      <Footer />
    </>
  );
}

export default App;
