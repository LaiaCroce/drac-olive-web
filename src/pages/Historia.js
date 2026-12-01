import Hero from "../components/Hero/Hero";
import Timeline from "../components/Timeline/Timeline";
import ImageBanner from "../components/ImageBanner/ImageBanner";
import Footer from "../components/Footer/Footer";
import usePageTitle from "../hooks/usePageTitle";
import FITES from "../data/historia";

// Les fites es llegeixen de src/data/historia.js, ordenades per any
const fites = [...FITES]
  .sort((a, b) => String(a.any).localeCompare(String(b.any)))
  .map((fita) => ({
    year: fita.any,
    title: fita.titol,
    text: fita.text,
    image: fita.foto ? `/imatges/galeria/${fita.foto}` : "",
    imageAlt: fita.fotoDescripcio || fita.titol,
  }));

export default function Historia() {
  usePageTitle(
    "Història",
    "Més de vint anys de foc, música i cultura popular a Olesa de Montserrat: la història del Drac Olivé i de la seva colla."
  );
  return (
    <main>
      <Hero
        kicker="Des de 2004"
        title="Història"
        description="Més de vint anys portant foc, música i cultura popular als carrers d’Olesa de Montserrat."
      />

      <Timeline events={fites} />
      <ImageBanner
        eyebrow="Drac Olivé"
        quote="La cultura popular es viu al carrer"
        text="Aquest espai quedarà preparat per afegir més endavant una fotografia representativa de la colla."
      />
      <Footer />
    </main>
  );
}