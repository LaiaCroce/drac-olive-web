import {
  FaEnvelope,
  FaFire,
  FaUsers,
  FaCalendarAlt,
} from "react-icons/fa";

import Hero from "../components/Hero/Hero";
import Footer from "../components/Footer/Footer";
import ContactForm from "../components/ContactForm/ContactForm";
import XARXES, { CORREU } from "../data/xarxes";
import "./Contacte.css";
import usePageTitle from "../hooks/usePageTitle";

export default function Contacte() {
  usePageTitle(
    "Contacte",
    "Uneix-te al Drac Olivé o contracta'ns per a correfocs, cercaviles i batucada. Contacta amb la colla de foc d'Olesa de Montserrat."
  );
  return (
    <main className="contact-page">
      <Hero
        kicker="Parlem?"
        title="Contacta’ns"
        description="Vols formar part de la colla, contractar-nos per una actuació o saber-ne més? Escriu-nos i ens posarem en contacte amb tu."
      />

      <section className="contact-section">
        <div className="container contact-layout">
          <div className="contact-introduction">
            <p className="contact-eyebrow">Drac Olivé</p>

            <h2>Explica’ns què necessites</h2>

            <p className="contact-introduction__text">
              Pots contactar amb nosaltres per consultar actuacions,
              incorporacions a la colla, activitats, col·laboracions o
              qualsevol altre dubte.
            </p>

            <a href={`mailto:${CORREU}`} className="contact-direct-email">
              <FaEnvelope aria-hidden="true" />

              <span>
                <small>Correu electrònic</small>
                {CORREU}
              </span>
            </a>

            <div className="contact-reasons">
              <article className="contact-reason">
                <FaCalendarAlt aria-hidden="true" />

                <div>
                  <h3>Actuacions</h3>
                  <p>Contractació, disponibilitat i informació de sortides.</p>
                </div>
              </article>

              <article className="contact-reason">
                <FaUsers aria-hidden="true" />

                <div>
                  <h3>Forma part de la colla</h3>
                  <p>Descobreix com unir-te a Piro o Fogosons.</p>
                </div>
              </article>

              <article className="contact-reason">
                <FaFire aria-hidden="true" />

                <div>
                  <h3>Altres consultes</h3>
                  <p>Activitats, projectes i informació general.</p>
                </div>
              </article>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="contact-social-section">
        <div className="container contact-social-section__content">
          <div>
            <p className="contact-eyebrow">També ens trobaràs aquí</p>
            <h2>Segueix el foc i el ritme</h2>
          </div>

          <div className="contact-socials">
            {XARXES.map(({ id, nom, url, Icona }) => (
              <a key={id} href={url} target="_blank" rel="noreferrer">
                <Icona aria-hidden="true" />
                <span>{nom}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}