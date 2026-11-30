import {
  collection,
  getDocs,
  orderBy,
  query,
  Timestamp,
  where,
} from "firebase/firestore";
import { db } from "./firebase";
import esdevenimentsExemple from "../data/esdevenimentsExemple";

/*
 * Mode demostració: amb ?demo a l'adreça, l'Agenda i la portada mostren
 * sortides d'exemple en lloc de les de Firestore. Es manté mentre la
 * pestanya estigui oberta (sessionStorage), perquè no es perdi en
 * navegar d'una pàgina a l'altra. Serveix per veure el disseny.
 */
const DEMO_KEY = "drac-demo";

export function isDemoMode() {
  try {
    if (new URLSearchParams(window.location.search).has("demo")) {
      sessionStorage.setItem(DEMO_KEY, "1");
    }
    return sessionStorage.getItem(DEMO_KEY) === "1";
  } catch {
    return false;
  }
}

export function surtDelDemo() {
  try {
    sessionStorage.removeItem(DEMO_KEY);
  } catch {
    // Sense sessionStorage no hi ha res a esborrar
  }
}

/*
 * Retorna els esdeveniments d'avui en endavant, ordenats per data.
 * Es compta des de les 00:00 perquè una sortida d'avui no desaparegui
 * de la web tan bon punt comença.
 */
export async function getUpcomingEvents() {
  if (isDemoMode()) return esdevenimentsExemple();

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const eventsQuery = query(
    collection(db, "events"),
    where("data", ">=", Timestamp.fromDate(startOfToday)),
    orderBy("data", "asc")
  );

  const querySnapshot = await getDocs(eventsQuery);

  return querySnapshot.docs
    .map((document) => ({
      id: document.id,
      ...document.data(),
    }))
    // Ignora documents amb la data mal desada perquè no trenquin la pàgina.
    .filter((event) => typeof event.data?.toDate === "function");
}
