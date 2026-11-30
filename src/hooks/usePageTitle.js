import { useEffect } from "react";

const SITE_NAME = "Drac Olivé";
const DEFAULT_TITLE = "Drac Olivé · Colla de foc d'Olesa de Montserrat";
// Ha de coincidir amb la descripció de public/index.html
const DEFAULT_DESCRIPTION =
  "Drac Olivé, colla de foc d'Olesa de Montserrat. Correfocs, bestiari, la batucada Fogosons i cultura popular des del 2004.";

// Posa el títol de la pestanya ("Història · Drac Olivé") i la descripció
// que mostra Google. Sense títol (portada) o sense descripció, fa servir
// els generals de la web.
export default function usePageTitle(title, description) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE_NAME}` : DEFAULT_TITLE;

    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description || DEFAULT_DESCRIPTION);
  }, [title, description]);
}
