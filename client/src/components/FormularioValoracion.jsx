import { useState } from "react";
import { Form, Row, Col, Button, Alert, Spinner } from "react-bootstrap";
import { content } from "../data/content";
import { postValoracion } from "../api/valoraciones.api";

const { formulario } = content;
const { campos } = formulario;

const FORM_VACIO = {
  nombre: "",
  empresa: "",
  email: "",
  telefono: "",
  servicio: "",
  origen: "",
  destino: "",
  tipoCarga: "",
  pesoKg: "",
  fechaEstimada: "",
  mensaje: "",
};

export const FormularioValoracion = () => {
  const [form, setForm] = useState(FORM_VACIO);
  const [enviando, setEnviando] = useState(false);
  const [resultado, setResultado] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((anterior) => ({ ...anterior, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setResultado(null);

    try {
      const data = await postValoracion(form);
      setResultado({
        tipo: "success",
        texto: data.correoEnviado ? formulario.exito : formulario.exitoSinCorreo,
      });
      setForm(FORM_VACIO);
    } catch (error) {
      setResultado({ tipo: "danger", texto: error.message || formulario.error });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="form-valoracion bg-white p-4 p-md-4">
      <h3 className="h5 fw-bold mb-1">{formulario.titulo}</h3>
      <p className="text-secondary small mb-4">{formulario.descripcion}</p>

      {resultado && (
        <Alert variant={resultado.tipo} onClose={() => setResultado(null)} dismissible>
          {resultado.texto}
        </Alert>
      )}

      {/* La validacion fuerte vive en el servidor (zod). Aqui solo se usan los
          atributos nativos del navegador para dar aviso temprano. */}
      <Form onSubmit={handleSubmit} noValidate={false}>
        <Row className="g-3">
          <Col md={6}>
            <Form.Group controlId="nombre">
              <Form.Label className="small fw-semibold">{campos.nombre.etiqueta}</Form.Label>
              <Form.Control
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                placeholder={campos.nombre.placeholder}
                minLength={3}
                maxLength={80}
                required
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group controlId="empresa">
              <Form.Label className="small fw-semibold">{campos.empresa.etiqueta}</Form.Label>
              <Form.Control
                name="empresa"
                value={form.empresa}
                onChange={handleChange}
                placeholder={campos.empresa.placeholder}
                maxLength={80}
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group controlId="email">
              <Form.Label className="small fw-semibold">{campos.email.etiqueta}</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder={campos.email.placeholder}
                required
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group controlId="telefono">
              <Form.Label className="small fw-semibold">{campos.telefono.etiqueta}</Form.Label>
              <Form.Control
                type="tel"
                name="telefono"
                value={form.telefono}
                onChange={handleChange}
                placeholder={campos.telefono.placeholder}
                required
              />
            </Form.Group>
          </Col>

          <Col xs={12}>
            <Form.Group controlId="servicio">
              <Form.Label className="small fw-semibold">{campos.servicio.etiqueta}</Form.Label>
              <Form.Select name="servicio" value={form.servicio} onChange={handleChange} required>
                <option value="">{campos.servicio.placeholder}</option>
                {formulario.opcionesServicio.map((opcion) => (
                  <option key={opcion.value} value={opcion.value}>
                    {opcion.label}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group controlId="origen">
              <Form.Label className="small fw-semibold">{campos.origen.etiqueta}</Form.Label>
              <Form.Control
                name="origen"
                value={form.origen}
                onChange={handleChange}
                placeholder={campos.origen.placeholder}
                required
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group controlId="destino">
              <Form.Label className="small fw-semibold">{campos.destino.etiqueta}</Form.Label>
              <Form.Control
                name="destino"
                value={form.destino}
                onChange={handleChange}
                placeholder={campos.destino.placeholder}
                required
              />
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group controlId="tipoCarga">
              <Form.Label className="small fw-semibold">{campos.tipoCarga.etiqueta}</Form.Label>
              <Form.Select name="tipoCarga" value={form.tipoCarga} onChange={handleChange} required>
                <option value="">{campos.tipoCarga.placeholder}</option>
                {formulario.opcionesTipoCarga.map((opcion) => (
                  <option key={opcion.value} value={opcion.value}>
                    {opcion.label}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group controlId="pesoKg">
              <Form.Label className="small fw-semibold">{campos.pesoKg.etiqueta}</Form.Label>
              <Form.Control
                type="number"
                name="pesoKg"
                value={form.pesoKg}
                onChange={handleChange}
                placeholder={campos.pesoKg.placeholder}
                min={1}
                max={50000}
                required
              />
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group controlId="fechaEstimada">
              <Form.Label className="small fw-semibold">{campos.fechaEstimada.etiqueta}</Form.Label>
              <Form.Control
                type="date"
                name="fechaEstimada"
                value={form.fechaEstimada}
                onChange={handleChange}
              />
            </Form.Group>
          </Col>

          <Col xs={12}>
            <Form.Group controlId="mensaje">
              <Form.Label className="small fw-semibold">{campos.mensaje.etiqueta}</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                name="mensaje"
                value={form.mensaje}
                onChange={handleChange}
                placeholder={campos.mensaje.placeholder}
                maxLength={1000}
              />
            </Form.Group>
          </Col>
        </Row>

        <Button type="submit" className="btn-marca w-100 mt-4 py-2" disabled={enviando}>
          {enviando ? (
            <>
              <Spinner as="span" animation="border" size="sm" className="me-2" />
              {formulario.botonEnviando}
            </>
          ) : (
            formulario.boton
          )}
        </Button>

        <p className="text-secondary mt-3 mb-0" style={{ fontSize: ".75rem" }}>
          {formulario.nota}
        </p>
      </Form>
    </div>
  );
};
