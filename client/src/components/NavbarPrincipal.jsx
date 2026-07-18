import { useState } from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { FaTruckFast } from "react-icons/fa6";
import { content } from "../data/content";

export const NavbarPrincipal = ({ activo }) => {
  const [expandido, setExpandido] = useState(false);

  // En movil el menu queda abierto tapando la seccion a la que se navega.
  const cerrar = () => setExpandido(false);

  return (
    <Navbar
      expand="lg"
      fixed="top"
      variant="dark"
      className="navbar-principal"
      expanded={expandido}
      onToggle={setExpandido}
    >
      <Container>
        <Navbar.Brand href="#inicio" onClick={cerrar} className="fw-bold d-flex align-items-center gap-2">
          <FaTruckFast aria-hidden="true" />
          {content.empresa.nombre}
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="menu-principal" aria-label="Abrir menu" />

        <Navbar.Collapse id="menu-principal">
          <Nav className="ms-auto align-items-lg-center">
            {content.nav.map((item) => (
              <Nav.Link
                key={item.id}
                href={`#${item.id}`}
                active={activo === item.id}
                onClick={cerrar}
                aria-current={activo === item.id ? "true" : undefined}
              >
                {item.etiqueta}
              </Nav.Link>
            ))}

            <Button
              href="#contacto"
              onClick={cerrar}
              className="btn-marca ms-lg-3 mt-2 mt-lg-0"
              size="sm"
            >
              Cotizar ahora
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};
