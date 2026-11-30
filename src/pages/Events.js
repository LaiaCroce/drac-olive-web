import { useEffect, useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { getUpcomingEvents } from "../services/events";
import Hero from "../components/Hero/Hero";
import Footer from "../components/Footer/Footer";
import "./Events.css";
import usePageTitle from "../hooks/usePageTitle";

// Separa la data en peces per a la targeta: "dissabte", 5, "desembre", "22:00".
// L'any només es mostra si no és l'actual (p. ex. sortides de gener des del desembre).
function formatEventDate(date) {
  const isThisYear = date.getFullYear() === new Date().getFullYear();
  const month = date.toLocaleDateString("ca-ES", { month: "long" });

  return {
    weekday: date.toLocaleDateString("ca-ES", { weekday: "long" }),
    day: date.getDate(),
    month: isThisYear ? month : `${month} ${date.getFullYear()}`,
    time: date.toLocaleTimeString("ca-ES", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}

export default function Events() {
  usePageTitle(
    "Agenda",
    "Properes sortides del Drac Olivé: correfocs, cercaviles i actuacions de la colla de foc d'Olesa de Montserrat."
  );

  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let isActive = true;

    const fetchEvents = async () => {
      try {
        const data = await getUpcomingEvents();

        if (!isActive) return;

        setEvents(data);
        setStatus("ready");
      } catch (error) {
        console.error("Error carregant events:", error);

        if (isActive) setStatus("error");
      }
    };

    fetchEvents();

    return () => {
      isActive = false;
    };
  }, []);

  const renderList = () => {
    if (status === "loading") {
      return <p className="events-empty">Carregant l’agenda…</p>;
    }

    if (status === "error") {
      return (
        <p className="events-empty" role="alert">
          No hem pogut carregar l’agenda. Torna-ho a provar d’aquí a una
          estona.
        </p>
      );
    }

    if (events.length === 0) {
      return (
        <p className="events-empty">
          Ara mateix no hi ha sortides programades.
        </p>
      );
    }

    return events.map((e) => {
      const date = e.data.toDate();
      const { weekday, day, month, time } = formatEventDate(date);

      return (
        <article className="event-card" id={`event-${e.id}`} key={e.id}>
          <time className="event-date" dateTime={date.toISOString()}>
            <span className="event-date__weekday">{weekday}</span>
            <span className="event-date__day">{day}</span>
            <span className="event-date__month">{month}</span>
            <span className="event-date__time">{time} h</span>
          </time>

          <div className="event-content">
            <h2>{e.titol}</h2>
            {e.descripcio && <p>{e.descripcio}</p>}
            {e.lloc && (
              <p className="event-place">
                <FaMapMarkerAlt aria-hidden="true" />
                <span>{e.lloc}</span>
              </p>
            )}
          </div>
        </article>
      );
    });
  };

  return (
    <main className="events-page">
      <Hero
        compact
        kicker="Agenda"
        title="Properes sortides"
        description="Consulta on podràs veure el Drac Olivé en acció."
      />

      <section
        className="container events-list"
        aria-busy={status === "loading"}
      >
        {renderList()}
      </section>

      <Footer />
    </main>
  );
}
