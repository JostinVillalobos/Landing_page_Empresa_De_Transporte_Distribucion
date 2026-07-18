import { Container, Row, Col } from "react-bootstrap";
import { content } from "../data/content";
import { ServicioCard } from "./ServicioCard";

export const Servicios = () => {
  const { servicios } = content;

  return (
    <section id="servicios" className="seccion bg-light">
      <Container>
        <Row className="justify-content-center text-center mb-5">
          <Col lg={8}>
            <p className="eyebrow mb-2">{servicios.eyebrow}</p>
            <h2 className="fw-bold mb-3">{servicios.titulo}</h2>
            <p className="text-secondary mb-0">{servicios.descripcion}</p>
          </Col>
        </Row>

        <Row className="g-4">
          {servicios.lista.map((servicio) => (
            <Col md={6} lg={4} key={servicio.id}>
              <ServicioCard
                icono={servicio.icono}
                titulo={servicio.titulo}
                descripcion={servicio.descripcion}
              />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};
