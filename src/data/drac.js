// =========================================================
// FITXA TÈCNICA DEL DRAC (/drac, apartat "Característiques")
//
// Les dades són les mateixes que demana el qüestionari.
// Omple "valor" amb el text tal com ha de sortir a la web
// (p. ex. "Uns 80 kg", "3 m d'alçada i 6 m de llargada").
// Les dades amb el valor buit NO es mostren: es poden anar
// omplint a mesura que es tinguin. L'ordre és el de la web.
// =========================================================

const FITXA = [
  // Respostes del qüestionari de contingut (desembre del 2026)
  { dada: "Nom", valor: "Drac Olivé" },
  { dada: "Any de construcció", valor: "2003" },
  { dada: "Presentació", valor: "27 de juny de 2004" },
  { dada: "Constructor", valor: "Cristóbal Pareja Huertas" },
  { dada: "Materials", valor: "Ferro, porexpan i fibra de vidre" },
  { dada: "Pes", valor: "500 kg" },
  { dada: "Mides", valor: "3 m de llarg, 3,4 m d'ample i 2,5 m d'alt" },
  { dada: "Portadors", valor: "3 alhora" },
  { dada: "Punts de foc", valor: "14" },
  // Sense padrins (el qüestionari diu "-"): queda buit i no es mostra
  { dada: "Padrins", valor: "" },
];

export default FITXA;
