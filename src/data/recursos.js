import XARXES from "./xarxes";

// =========================================================
// RECURSOS DE LA PÀGINA /recursos
//
// Per afegir un fitxer descarregable:
//   1. Desa'l a public/descarregues/ (no es diu "recursos" perquè
//      no xoqui amb l'adreça de la pàgina /recursos)
//      Fes-ho amb un nom en minúscules, sense
//      espais ni accents. Per exemple: fitxa-del-drac.pdf
//      Millor comprimit: PDF de menys de 5 MB, imatges de menys d'1 MB.
//   2. Posa a "fitxer" la ruta que comença per /descarregues/
//      Per exemple: fitxer: "/descarregues/fitxa-del-drac.pdf"
//   3. Si vols, posa la mida a "mida" (p. ex. "1,2 MB").
//
// tipus: "pdf"    → s'obre en una pestanya nova
//        "imatge" → es descarrega
//        "video"  → enllaç a YouTube o similar
//        "enllac" → qualsevol altra pàgina
//
// Si un recurs encara no té fitxer, deixa fitxer: "" i sortirà
// com a "Properament". Per treure'l, esborra'l de la llista.
// =========================================================

const youtube = XARXES.find((x) => x.id === "youtube-drac");

const RECURSOS = [
  {
    id: "fitxa-drac",
    titol: "Fitxa del Drac",
    descripcio: "Informació tècnica completa del Drac Olivé.",
    tipus: "pdf",
    fitxer: "",
    mida: "",
  },
  {
    id: "dibuixos",
    titol: "Dibuixos per pintar",
    descripcio: "Recull de dibuixos del Drac per als més petits.",
    tipus: "pdf",
    fitxer: "",
    mida: "",
  },
  {
    id: "conte",
    titol: "Conte del Drac",
    descripcio: "La història del Drac Olivé explicada als infants.",
    tipus: "pdf",
    fitxer: "",
    mida: "",
  },
  {
    id: "escoles",
    titol: "Material per a escoles",
    descripcio: "Recursos educatius per treballar el bestiari a l'aula.",
    tipus: "pdf",
    fitxer: "",
    mida: "",
  },
  {
    id: "videos",
    titol: "Vídeos",
    descripcio: "Les nostres actuacions al canal de YouTube de la colla.",
    tipus: "video",
    fitxer: youtube ? youtube.url : "",
    mida: "",
  },
  {
    id: "documents",
    titol: "Documents",
    descripcio: "Altres documents descarregables de la colla.",
    tipus: "pdf",
    fitxer: "",
    mida: "",
  },
];

export default RECURSOS;
