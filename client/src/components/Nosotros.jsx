import { Container, Row, Col } from "react-bootstrap";
import { content } from "../data/content";
import { Icono } from "./iconos";

export const Nosotros = () => {
  const { nosotros } = content;

  return (
    <section id="nosotros" className="seccion bg-white">
      <Container>
        <Row className="g-5 align-items-center">
          <Col lg={6}>
            <p className="eyebrow mb-2">{nosotros.eyebrow}</p>
            <h2 className="fw-bold mb-4">{nosotros.titulo}</h2>

            {nosotros.parrafos.map((parrafo, i) => (
              <p key={i} className="text-secondary lh-lg">
                {parrafo}
              </p>
            ))}
          </Col>

          <Col lg={6}>
            <Row className="g-3">
              {nosotros.estadisticas.map((estadistica) => (
                <Col xs={6} key={estadistica.etiqueta}>
                  <div className="estadistica bg-light rounded-3 h-100">
                    <div className="estadistica__valor">{estadistica.valor}</div>
                    <div className="estadistica__etiqueta">{estadistica.etiqueta}</div>
                  </div>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>

        <Row className="g-4 mt-4 pt-2">
          {nosotros.valores.map((valor) => (
            <Col md={4} key={valor.titulo}>
              <div className="d-flex gap-3">
                <div className="valor-icono">
                  <Icono nombre={valor.icono} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="h6 fw-bold mb-1">{valor.titulo}</h3>
                  <p className="text-secondary small mb-0 lh-base">{valor.descripcion}</p>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};
