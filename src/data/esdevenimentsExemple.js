import { Timestamp } from "firebase/firestore";

// Sortides d'exemple per veure el disseny de l'Agenda i del calendari
// de la portada. Només es fan servir en mode demostració (?demo a
// l'adreça); no es desen enlloc. Les dates es calculen a partir d'avui
// perquè sempre siguin futures. Mai hi ha dues sortides el mateix dia,
// com passa a la realitat.

function dinsDe(dies, hora, minuts = 0) {
  const data = new Date();
  data.setDate(data.getDate() + dies);
  data.setHours(hora, minuts, 0, 0);
  return Timestamp.fromDate(data);
}

export default function esdevenimentsExemple() {
  return [
    {
      id: "exemple-1",
      titol: "Correfoc de la Festa Major d'Hivern",
      descripcio:
        "Sortida conjunta de Piro i Fogosons pels carrers del centre. Recordeu portar roba de cotó i protegir-vos el cap.",
      lloc: "Plaça de l'Ajuntament, Olesa de Montserrat",
      data: dinsDe(4, 22),
    },
    {
      id: "exemple-2",
      titol: "Correfoc infantil",
      descripcio:
        "Correfoc adaptat per als més petits, amb material de baixa potència.",
      lloc: "Parc municipal, Olesa de Montserrat",
      data: dinsDe(11, 18),
    },
    {
      id: "exemple-3",
      titol: "Cercavila amb Fogosons",
      descripcio: "La batucada acompanya la cercavila de la festa del barri.",
      lloc: "Centre d'Olesa de Montserrat",
      data: dinsDe(18, 21, 30),
    },
    {
      id: "exemple-4",
      titol: "Trobada de bestiari",
      descripcio: "",
      lloc: "Terrassa",
      data: dinsDe(26, 12),
    },
    {
      id: "exemple-5",
      titol: "Assaig obert de Fogosons",
      descripcio:
        "Vine a conèixer la batucada i a provar els instruments. No cal experiència.",
      lloc: "Local de la colla",
      data: dinsDe(45, 19),
    },
    {
      id: "exemple-6",
      titol: "Rua de Carnaval",
      descripcio: "El Drac surt a la rua acompanyat de tota la colla.",
      lloc: "Olesa de Montserrat",
      data: dinsDe(75, 18, 30),
    },
  ];
}
