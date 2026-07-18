import { createElement } from "react";
import {
  FaTruckFast,
  FaTruckMoving,
  FaBoxesStacked,
  FaWarehouse,
  FaSnowflake,
  FaArrowRotateLeft,
  FaClock,
  FaLocationDot,
  FaShieldHalved,
  FaHandshake,
  FaEye,
  FaLeaf,
  FaPhone,
  FaEnvelope,
  FaWhatsapp,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
} from "react-icons/fa6";

// Puente entre los iconos escritos como texto en data/content.js y los
// componentes reales de react-icons. Para usar un icono nuevo en content.js
// hay que importarlo aqui y agregarlo a este mapa.
const ICONOS = {
  FaTruckFast,
  FaTruckMoving,
  FaBoxesStacked,
  FaWarehouse,
  FaSnowflake,
  FaArrowRotateLeft,
  FaClock,
  FaLocationDot,
  FaShieldHalved,
  FaHandshake,
  FaEye,
  FaLeaf,
  FaPhone,
  FaEnvelope,
  FaWhatsapp,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
};

// Se usa createElement en vez de <Componente /> para no declarar un componente
// nuevo en cada render (regla react-hooks/static-components).
export const Icono = ({ nombre, ...props }) =>
  createElement(ICONOS[nombre] ?? FaTruckFast, props);
