import {
  FaFilePdf,
  FaImage,
  FaYoutube,
  FaLink,
  FaDownload,
  FaExternalLinkAlt,
} from "react-icons/fa";

import RECURSOS from "../../data/recursos";
import "./RecursosGrid.css";

// Com es mostra i s'obre cada tipus de recurs
const TIPUS = {
  pdf: { Icona: FaFilePdf, etiqueta: "PDF", accio: "Obrir el PDF", descarrega: false },
  imatge: { Icona: FaImage, etiqueta: "Imatge", accio: "Descarregar", descarrega: true },
  video: { Icona: FaYoutube, etiqueta: "Vídeo", accio: "Veure els vídeos", descarrega: false },
  enllac: { Icona: FaLink, etiqueta: "Enllaç", accio: "Obrir l'enllaç", descarrega: false },
};

function ResourceAction({ recurs, tipus }) {
  if (!recurs.fitxer) {
    return <span className="resource-card__soon">Properament</span>;
  }

  const AccioIcona = tipus.descarrega ? FaDownload : FaExternalLinkAlt;

  return (
    <a
      href={recurs.fitxer}
      className="button-secondary resource-card__action"
      {...(tipus.descarrega
        ? { download: "" }
        : { target: "_blank", rel: "noreferrer" })}
    >
      <AccioIcona aria-hidden="true" />
      {tipus.accio}
    </a>
  );
}

export default function RecursosGrid() {
  return (
    <section className="resources-grid">
      <div className="container">
        <div className="resources-grid__cards">
          {RECURSOS.map((recurs) => {
            const tipus = TIPUS[recurs.tipus] || TIPUS.enllac;
            const { Icona } = tipus;

            return (
              <article key={recurs.id} className="resource-card">
                <div className="resource-card__icon">
                  <Icona aria-hidden="true" />
                </div>

                <h3>{recurs.titol}</h3>

                <p>{recurs.descripcio}</p>

                <p className="resource-card__meta">
                  {recurs.mida ? `${tipus.etiqueta} · ${recurs.mida}` : tipus.etiqueta}
                </p>

                <ResourceAction recurs={recurs} tipus={tipus} />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
