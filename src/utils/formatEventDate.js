// Separa la data d'una sortida en peces per mostrar-la:
// "divendres", 4, "desembre", "22:00".
// L'any només s'hi afegeix si no és l'actual (p. ex. sortides de gener
// vistes des del desembre). La fan servir l'Agenda i la portada.
export default function formatEventDate(date) {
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
