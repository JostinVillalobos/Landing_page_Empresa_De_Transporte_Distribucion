import { Container, Row, Col, Button } from "react-bootstrap";
import { content } from "../data/content";
import { Icono } from "./iconos";

export const Hero = () => {
  const { hero } = content;

  return (
    <section id="inicio" className="hero">
      <Container>
        <Row>
          <Col lg={9} xl={8}>
            <p className="text-warning fw-semibold mb-2">{hero.eyebrow}</p>

            <h1 className="display-4 fw-bold mb-3">{hero.titulo}</h1>

            <p className="fs-5 mb-4" style={{ color: "rgba(255,255,255,.85)", maxWidth: "44rem" }}>
              {hero.descripcion}
            </p>

            <div className="d-flex flex-column flex-sm-row gap-3 mb-5">
              <Button href={hero.ctaPrimario.href} size="lg" className="btn-marca px-4">
                {hero.ctaPrimario.texto}
              </Button>
              <Button href={hero.ctaSecundario.href} size="lg" variant="outline-light" className="px-4">
                {hero.ctaSecundario.texto}
              </Button>
            </div>

            <div className="d-flex flex-column flex-sm-row gap-3 gap-sm-4">
              {hero.destacados.map((destacado) => (
                <div key={destacado.texto} className="hero__destacado">
                  <Icono nombre={destacado.icono} aria-hidden="true" />
                  <span>{destacado.texto}</span>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
