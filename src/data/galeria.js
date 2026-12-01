// =========================================================
// FOTOS DE LA GALERIA (/galeria)
//
// Per afegir fotos:
//   1. Posa les fotos originals (també HEIC de l'iPhone) en una carpeta.
//   2. Des de la carpeta del projecte, executa:
//        scripts/prepara-fotos.sh ~/Desktop/fotos-galeria
//      Les redueix, les comprimeix, els treu el GPS i les deixa a
//      public/imatges/galeria/ (i la miniatura a .../galeria/mini/).
//   3. Copia aquí les línies que mostra l'script i omple:
//        categoria: una de les de CATEGORIES (correfocs, drac...)
//        descripcio: què es veu a la foto, en una frase. Surt a la
//          vista ampliada i és el text que llegeixen els lectors de
//          pantalla i Google.
//
// L'ordre de la llista és l'ordre en què surten a la web.
// Els filtres només mostren les categories que tenen alguna foto.
// =========================================================

export const CATEGORIES = [
  { id: "correfocs", etiqueta: "Correfocs" },
  { id: "drac", etiqueta: "El Drac" },
  { id: "colla", etiqueta: "La colla" },
  { id: "fogosons", etiqueta: "Fogosons" },
  { id: "festes", etiqueta: "Festes" },
];

const FOTOS = [
  {
    fitxer: "drac-de-nit.jpg",
    categoria: "drac",
    descripcio:
      "El Drac Olivé de nit, amb les urpes enlaire i espurnes sortint davant seu.",
  },
  {
    fitxer: "correfoc-a-contrallum.jpg",
    categoria: "correfocs",
    descripcio:
      "Siluetes del Drac i de la colla a contrallum, enmig del fum vermell d'un correfoc.",
  },
  {
    fitxer: "drac-entre-espurnes.jpg",
    categoria: "correfocs",
    descripcio:
      "Un membre de la colla, amb la dessuadora del Drac Olivé, sota el cap del Drac entre fum i espurnes.",
  },
  {
    fitxer: "colla-al-costat-del-drac.jpg",
    categoria: "colla",
    descripcio:
      "La colla del Drac Olivé, amb Piro i Fogosons, fent-se una foto de nit al costat del Drac.",
  },
  {
    fitxer: "drac-traient-foc.jpg",
    categoria: "drac",
    descripcio:
      "El Drac traient espurnes per la boca enmig del fum, en un carrer de nit.",
  },
];

export default FOTOS;
