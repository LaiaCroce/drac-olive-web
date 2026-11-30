// Seccions que encara no es mostren a la web pública.
// El codi es queda al projecte: per tornar a activar una secció,
// canvia el seu valor a true (enllaços, rutes i panell d'admin).
const SECCIONS = {
  noticies: false,
  merch: false,
  collaboradors: false,
  // Només la gestió de la galeria a l'admin; la Galeria pública es mostra.
  adminGaleria: false,
};

export default SECCIONS;
