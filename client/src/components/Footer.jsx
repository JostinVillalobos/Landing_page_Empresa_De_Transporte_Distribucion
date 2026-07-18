import { Container, Row, Col } from "react-bootstrap";
import { FaTruckFast } from "react-icons/fa6";
import { content } from "../data/content";
import { Icono } from "./iconos";

export const Footer = () => {
  const { footer, empresa, nav, contacto } = content;

  return (
    <footer className="footer pt-5 pb-4">
      <Container>
        <Row className="g-4">
          <Col lg={5}>
            <div className="d-flex align-items-center gap-2 text-white fw-bold fs-5 mb-3">
              <FaTruckFast aria-hidden="true" />
              {empresa.nombre}
            </div>
            <p className="small lh-lg mb-4" style={{ maxWidth: "26rem" }}>
              {footer.descripcion}
            </p>

            <div className="d-flex gap-2">
              {footer.redes.map((red) => (
                <a
                  key={red.etiqueta}
                  href={red.href}
                  className="footer__red"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={red.etiqueta}
                >
                  <Icono nombre={red.icono} aria-hidden="true" />
                </a>
              ))}
            </div>
          </Col>

          <Col sm={6} lg={3}>
            <h2 className="h6 text-white fw-bold mb-3">{footer.tituloEnlaces}</h2>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              {nav.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.etiqueta}</a>
                </li>
              ))}
            </ul>
          </Col>

          <Col sm={6} lg={4}>
            <h2 className="h6 text-white fw-bold mb-3">{footer.tituloContacto}</h2>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              {contacto.datos.map((dato) => (
                <li key={dato.etiqueta}>
                  {dato.href ? <a href={dato.href}>{dato.valor}</a> : dato.valor}
                </li>
              ))}
            </ul>
          </Col>
        </Row>

        <hr className="my-4" style={{ borderColor: "rgba(255,255,255,.12)" }} />

        <p className="text-center small mb-0" style={{ color: "rgba(255,255,255,.5)" }}>
          &copy; {new Date().getFullYear()} {footer.copyright}
        </p>
      </Container>
    </footer>
  );
};
