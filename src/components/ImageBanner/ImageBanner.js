import "./ImageBanner.css";

export default function ImageBanner({
  image,
  imageAlt = "",
  eyebrow,
  quote,
  text,
  align = "center",
  watermark,
}) {
  const bannerStyle = image
    ? {
        backgroundImage: `url("${image}")`,
      }
    : undefined;

  return (
    <section
      className={`image-banner image-banner--${align}`}
      style={bannerStyle}
      aria-label={imageAlt || undefined}
    >
      <div className="image-banner__overlay" />

      {watermark && (
        <img
          src={watermark}
          alt=""
          aria-hidden="true"
          className="image-banner__watermark"
          loading="lazy"
        />
      )}

      <div className="container image-banner__content">
        {eyebrow && (
          <p className="image-banner__eyebrow">{eyebrow}</p>
        )}

        {quote && (
          <blockquote className="image-banner__quote">
            {quote}
          </blockquote>
        )}

        {text && (
          <p className="image-banner__text">{text}</p>
        )}
      </div>
    </section>
  );
}