import { useEffect, useState } from "react";

// Devuelve el id de la seccion que el usuario esta viendo, para marcarla como
// activa en el navbar. Usa IntersectionObserver en lugar de escuchar el evento
// scroll: el navegador hace el calculo y no se dispara en cada pixel.

export const useScrollSpy = (ids, offsetTop = 72) => {
  const [activo, setActivo] = useState(ids[0]);

  useEffect(() => {
    const secciones = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (secciones.length === 0) return;

    // Guarda cuanto se ve de cada seccion para poder comparar entre todas,
    // no solo entre las que cambiaron en este callback.
    const visibilidad = new Map(ids.map((id) => [id, 0]));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibilidad.set(entry.target.id, entry.intersectionRatio);
        }

        let mejorId = null;
        let mejorRatio = 0;
        for (const [id, ratio] of visibilidad) {
          if (ratio > mejorRatio) {
            mejorRatio = ratio;
            mejorId = id;
          }
        }

        if (mejorId) setActivo(mejorId);
      },
      {
        // El margen inferior evita que la seccion siguiente gane antes de tiempo
        // al asomarse por el borde de abajo de la pantalla.
        rootMargin: `-${offsetTop}px 0px -55% 0px`,
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    secciones.forEach((seccion) => observer.observe(seccion));

    return () => observer.disconnect();
  }, [ids, offsetTop]);

  return activo;
};
