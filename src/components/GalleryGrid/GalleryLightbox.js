import { useCallback, useEffect, useRef } from "react";
import { FaChevronLeft, FaChevronRight, FaTimes } from "react-icons/fa";

import "./GalleryLightbox.css";

// Vista ampliada d'una foto. Fa servir <dialog> perquè el navegador ja
// gestiona el focus, la tecla Esc i que la resta de la pàgina quedi
// inactiva. Es passa de foto amb les fletxes (botons o teclat) i, al
// mòbil, lliscant el dit.
export default function GalleryLightbox({ fotos, index, ruta, onChange, onClose }) {
  const dialogRef = useRef(null);
  const tocInicial = useRef(null);
  const total = fotos.length;
  const foto = fotos[index];

  const mou = useCallback(
    (pas) => onChange((index + pas + total) % total),
    [index, total, onChange]
  );

  // Obre el diàleg, bloqueja el desplaçament de la pàgina i, en tancar,
  // torna el focus a la miniatura que s'havia clicat.
  // No es crida dialog.close() en desmuntar: el diàleg desapareix sol en
  // treure'l de la pàgina, i tancar-lo dispararia onClose (en mode
  // desenvolupament React munta els efectes dues vegades i el tancaria).
  useEffect(() => {
    const dialog = dialogRef.current;
    const anterior = document.activeElement;
    const overflow = document.body.style.overflow;

    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = overflow;
      anterior?.focus?.();
    };
  }, []);

  // Fletxes del teclat
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "ArrowRight") mou(1);
      if (event.key === "ArrowLeft") mou(-1);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mou]);

  // Precarrega la foto anterior i la següent perquè el canvi sigui immediat
  useEffect(() => {
    [index - 1, index + 1].forEach((i) => {
      const veina = fotos[(i + total) % total];
      new Image().src = `${ruta}/${veina.fitxer}`;
    });
  }, [index, fotos, total, ruta]);

  const onTouchStart = (event) => {
    tocInicial.current = event.touches[0].clientX;
  };

  const onTouchEnd = (event) => {
    if (tocInicial.current === null) return;
    const dx = event.changedTouches[0].clientX - tocInicial.current;
    tocInicial.current = null;
    if (Math.abs(dx) > 50) mou(dx < 0 ? 1 : -1);
  };

  // Clicar el fons fosc tanca. El fons és el diàleg o la figura (que
  // l'omple sencer); clicar la foto, el text o els botons no tanca.
  const onClick = (event) => {
    if (
      event.target === dialogRef.current ||
      event.target.classList.contains("lightbox__figure")
    ) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label="Foto ampliada"
      onClose={onClose}
      onClick={onClick}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <figure className="lightbox__figure">
        <img
          key={foto.fitxer}
          src={`${ruta}/${foto.fitxer}`}
          alt={foto.descripcio}
        />
        <figcaption>
          <span>{foto.descripcio}</span>
          <span className="lightbox__count">
            {index + 1} / {total}
          </span>
        </figcaption>
      </figure>

      <button
        type="button"
        className="lightbox__button lightbox__close"
        onClick={onClose}
        aria-label="Tanca la foto"
      >
        <FaTimes aria-hidden="true" />
      </button>

      {total > 1 && (
        <>
          <button
            type="button"
            className="lightbox__button lightbox__prev"
            onClick={() => mou(-1)}
            aria-label="Foto anterior"
          >
            <FaChevronLeft aria-hidden="true" />
          </button>

          <button
            type="button"
            className="lightbox__button lightbox__next"
            onClick={() => mou(1)}
            aria-label="Foto següent"
          >
            <FaChevronRight aria-hidden="true" />
          </button>
        </>
      )}
    </dialog>
  );
}
