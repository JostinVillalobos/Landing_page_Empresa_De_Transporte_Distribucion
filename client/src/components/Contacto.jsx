import { Container, Row, Col } from "react-bootstrap";
import { content } from "../data/content";
import { Icono } from "./iconos";
import { FormularioValoracion } from "./FormularioValoracion";

export const Contacto = () => {
  const { contacto } = content;

  return (
    <section id="contacto" className="seccion bg-white">
      <Container>
        <Row className="g-5">
          <Col lg={5}>
            <p className="eyebrow mb-2">{contacto.eyebrow}</p>
            <h2 className="fw-bold mb-3">{contacto.titulo}</h2>
            <p className="text-secondary mb-4">{contacto.descripcion}</p>

            <div className="d-flex flex-column gap-4">
              {contacto.datos.map((dato) => (
                <div className="contacto-dato" key={dato.etiqueta}>
                  <span className="contacto-dato__icono">
                    <Icono nombre={dato.icono} aria-hidden="true" />
                  </span>
                  <div>
                    <div className="contacto-dato__etiqueta">{dato.etiqueta}</div>
                    {dato.href ? (
                      <a
                        className="contacto-dato__valor"
                        href={dato.href}
                        target={dato.href.startsWith("http") ? "_blank" : undefined}
                        rel={dato.href.startsWith("http") ? "noreferrer" : undefined}
                      >
                        {dato.valor}
                      </a>
                    ) : (
                      <div className="contacto-dato__valor">{dato.valor}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Col>

          <Col lg={7}>
            <FormularioValoracion />
          </Col>
        </Row>
      </Container>
    </section>
  );
};
