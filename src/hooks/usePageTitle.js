import { useEffect } from "react";

const SITE_NAME = "Drac Olivé";
const DEFAULT_TITLE = "Drac Olivé · Colla de foc d'Olesa de Montserrat";

// Posa el títol de la pestanya del navegador: "Història · Drac Olivé".
// Sense títol (portada), fa servir el títol complet de la web.
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE_NAME}` : DEFAULT_TITLE;
  }, [title]);
}
