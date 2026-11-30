import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Hero.css";

// Botó del Hero: les adreces externes (http...) s'obren en una pestanya nova,
// les de la web fan servir el router.
function HeroButton({ button, className }) {
  if (/^https?:\/\//.test(button.link)) {
    return (
      <a
        href={button.link}
        className={className}
        target="_blank"
        rel="noreferrer"
      >
        {button.label}
      </a>
    );
  }

  return (
    <Link to={button.link} className={className}>
      {button.label}
    </Link>
  );
}

export default function Hero({
  kicker,
  title,
  description,
  primaryButton,
  secondaryButton,
  home = false,
  compact = false,
  images = [],
  interval = 5000,
}) {
  const [activeImage, setActiveImage] = useState(0);
  const hasCarousel = home && images.length > 0;

  useEffect(() => {
    if (!hasCarousel || images.length <= 1) return undefined;

    // Amb un timeout per foto, el compte enrere torna a començar
    // quan es canvia de fotografia amb les fletxes o els punts.
    const timer = window.setTimeout(() => {
      setActiveImage((current) => (current + 1) % images.length);
    }, interval);

    return () => window.clearTimeout(timer);
  }, [hasCarousel, images.length, interval, activeImage]);

  const showPreviousImage = () => {
    setActiveImage((current) =>
      current === 0 ? images.length - 1 : current - 1
    );
  };

  const showNextImage = () => {
    setActiveImage((current) => (current + 1) % images.length);
  };

  return (
    <section
      className={`hero ${home ? "hero--home" : "hero--page"}${
        compact ? " hero--compact" : ""
      }`}
    >
      {hasCarousel && (
        <div className="hero-carousel" aria-hidden="true">
          {images.map((image, index) => (
            <div
              key={`${image}-${index}`}
              className={`hero-carousel__slide ${
                index === activeImage ? "hero-carousel__slide--active" : ""
              }`}
              style={{ backgroundImage: `url("${image}")` }}
            />
          ))}

          <div className="hero-carousel__overlay" />
        </div>
      )}

      <div className="container hero-content">
        {kicker && <p className="hero-kicker">{kicker}</p>}

        <h1 className="hero-title">{title}</h1>

        {description && <p className="hero-text">{description}</p>}

        {(primaryButton || secondaryButton) && (
          <div className="hero-buttons">
            {primaryButton && (
              <HeroButton button={primaryButton} className="button-primary" />
            )}

            {secondaryButton && (
              <HeroButton
                button={secondaryButton}
                className="button-secondary"
              />
            )}
          </div>
        )}
      </div>

      {hasCarousel && images.length > 1 && (
        <>
          <button
            type="button"
            className="hero-carousel__arrow hero-carousel__arrow--previous"
            onClick={showPreviousImage}
            aria-label="Fotografia anterior"
          >
            ←
          </button>

          <button
            type="button"
            className="hero-carousel__arrow hero-carousel__arrow--next"
            onClick={showNextImage}
            aria-label="Fotografia següent"
          >
            →
          </button>

          <div
            className="hero-carousel__dots"
            aria-label="Seleccionar fotografia"
          >
            {images.map((image, index) => (
              <button
                type="button"
                key={`dot-${image}-${index}`}
                className={`hero-carousel__dot ${
                  index === activeImage ? "hero-carousel__dot--active" : ""
                }`}
                onClick={() => setActiveImage(index)}
                aria-label={`Mostrar fotografia ${index + 1}`}
                aria-current={index === activeImage ? "true" : undefined}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}