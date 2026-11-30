import Hero from "../components/Hero/Hero";
import FeatureSection from "../components/FeatureSection/FeatureSection";
import ImageBanner from "../components/ImageBanner/ImageBanner";
import FinalCTA from "../components/FinalCTA/FinalCTA";
import Footer from "../components/Footer/Footer";
import usePageTitle from "../hooks/usePageTitle";

// Pàgina "Qui som" (ruta /colla): la colla i les seves dues seccions.
export default function QuiSom() {
  usePageTitle(
    "Qui som",
    "Coneix el Drac Olivé, colla de cultura popular d'Olesa de Montserrat de més de trenta persones, amb la secció de foc Piro i la batucada Fogosons."
  );
  return (
    <main>
      <Hero
        kicker="Drac Olivé"
        title="Qui som"
        description="Som una colla de cultura popular d’Olesa de Montserrat formada per més de trenta persones, unides pel foc, la música i les ganes de mantenir viva la tradició."
      />

      <FeatureSection
        eyebrow="La nostra gent"
        title="Més que una colla"
        paragraphs={[
          "El Drac Olivé és una entitat formada per persones de diferents edats que comparteixen una mateixa passió: la cultura popular, el foc i la música.",
          "Cada actuació és el resultat del treball conjunt de tota la colla, tant en la preparació prèvia com durant els correfocs, cercaviles i trobades.",
        ]}
        image="/imatges/colla.jpg"
        imageAlt="Membres de la colla del Drac Olivé"
      />

      <FeatureSection
        reverse
        eyebrow="Foc i tradició"
        title="Piro"
        paragraphs={[
          "La secció Piro és l’encarregada de donar vida al Drac Olivé i de preparar tot el que envolta les actuacions de foc.",
          "Més endavant hi afegirem la informació definitiva sobre la pirotècnia, la seguretat, els portadors, el manteniment del Drac i l’organització dels correfocs.",
        ]}
        image=""
        imageAlt="Secció Piro del Drac Olivé"
        button={{
          label: "Descobreix Piro",
          link: "/colla/piro",
        }}
      />

      <FeatureSection
        eyebrow="El ritme del Drac"
        title="Fogosons"
        paragraphs={[
          "Fogosons és la secció musical de la colla, encarregada d’acompanyar les sortides amb ritme, percussió i energia.",
          "Més endavant hi afegirem la informació definitiva sobre la seva història, els instruments, els assajos i el paper de la batucada durant les actuacions.",
        ]}
        image=""
        imageAlt="Batucada Fogosons"
        button={{
          label: "Descobreix Fogosons",
          link: "/colla/fogosons",
        }}
      />

      <ImageBanner
        eyebrow="Una sola colla"
        quote="Foc i ritme treballant junts"
        text="Piro i Fogosons comparteixen cada sortida per convertir-la en una experiència de cultura popular, música i foc."
        image=""
      />

      <FinalCTA />
      <Footer />
    </main>
  );
}
