import { useMemo, useState } from "react";

import FOTOS, { CATEGORIES } from "../../data/galeria";
import GalleryLightbox from "./GalleryLightbox";
import "./GalleryGrid.css";

const RUTA = "/imatges/galeria";

export default function GalleryGrid() {
  const [filtre, setFiltre] = useState("totes");
  const [oberta, setOberta] = useState(null); // índex de la foto ampliada

  // Només les categories que tenen alguna foto
  const filtres = useMemo(
    () => [
      { id: "totes", etiqueta: "Totes" },
      ...CATEGORIES.filter((c) => FOTOS.some((f) => f.categoria === c.id)),
    ],
    []
  );

  const fotos = useMemo(
    () =>
      filtre === "totes"
        ? FOTOS
        : FOTOS.filter((foto) => foto.categoria === filtre),
    [filtre]
  );

  const etiquetaDe = (id) =>
    CATEGORIES.find((c) => c.id === id)?.etiqueta || id;

  if (FOTOS.length === 0) {
    return (
      <section className="gallery-grid">
        <div className="container">
          <p className="gallery-grid__empty">
            Aviat hi trobaràs les fotos de la colla.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="gallery-grid">
      <div className="container">
        {filtres.length > 2 && (
          <div
            className="gallery-grid__filters"
            role="group"
            aria-label="Filtra les fotos per categoria"
          >
            {filtres.map((item) => (
              <button
                type="button"
                key={item.id}
                aria-pressed={filtre === item.id}
                className={filtre === item.id ? "active" : ""}
                onClick={() => setFiltre(item.id)}
              >
                {item.etiqueta}
              </button>
            ))}
          </div>
        )}

        <ul className="gallery-grid__grid">
          {fotos.map((foto, index) => (
            <li key={foto.fitxer}>
              <button
                type="button"
                className="gallery-grid__item"
                onClick={() => setOberta(index)}
              >
                <img
                  src={`${RUTA}/mini/${foto.fitxer}`}
                  alt={foto.descripcio}
                  loading="lazy"
                  decoding="async"
                />
                <span className="gallery-grid__tag">
                  {etiquetaDe(foto.categoria)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {oberta !== null && (
        <GalleryLightbox
          fotos={fotos}
          index={oberta}
          ruta={RUTA}
          onChange={setOberta}
          onClose={() => setOberta(null)}
        />
      )}
    </section>
  );
}
