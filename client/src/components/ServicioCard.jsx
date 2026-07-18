import { Card } from "react-bootstrap";
import { Icono } from "./iconos";

export const ServicioCard = ({ icono, titulo, descripcion }) => {
  return (
    <Card className="servicio-card">
      <Card.Body className="p-4">
        <div className="servicio-card__icono">
          <Icono nombre={icono} aria-hidden="true" />
        </div>
        <Card.Title as="h3" className="h5 fw-bold mb-2">
          {titulo}
        </Card.Title>
        <Card.Text className="text-secondary small lh-base mb-0">
          {descripcion}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};
