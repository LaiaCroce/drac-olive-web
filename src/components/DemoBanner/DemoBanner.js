import { isDemoMode, surtDelDemo } from "../../services/events";
import "./DemoBanner.css";

// Franja que avisa que s'estan veient sortides d'exemple (mode ?demo).
export default function DemoBanner() {
  if (!isDemoMode()) return null;

  const surt = () => {
    surtDelDemo();
    // Recarrega sense ?demo perquè l'Agenda torni a llegir Firestore
    window.location.href = window.location.pathname;
  };

  return (
    <>
      <div className="demo-banner__spacer" aria-hidden="true" />

      <div className="demo-banner" role="status">
        <p>
          <strong>Mode demostració:</strong> les sortides de l’Agenda són
          d’exemple i no són reals.
        </p>

        <button type="button" onClick={surt}>
          Sortir
        </button>
      </div>
    </>
  );
}
