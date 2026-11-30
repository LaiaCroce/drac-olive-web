import { FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";

// Xarxes socials de la colla. És l'únic lloc on hi ha les adreces:
// el Navbar i la pàgina de Contacte les llegeixen d'aquí.
const XARXES = [
  {
    id: "instagram-drac",
    nom: "Instagram Drac Olivé",
    ariaLabel: "Instagram del Drac Olivé",
    url: "https://www.instagram.com/dracolive/",
    Icona: FaInstagram,
    classe: "social-link--instagram",
  },
  {
    id: "tiktok-drac",
    nom: "TikTok",
    ariaLabel: "TikTok del Drac Olivé",
    url: "https://www.tiktok.com/@dracolive_",
    Icona: FaTiktok,
    classe: "social-link--tiktok",
  },
  {
    id: "youtube-drac",
    nom: "YouTube",
    ariaLabel: "YouTube del Drac Olivé",
    url: "https://www.youtube.com/@DracOlive2016",
    Icona: FaYoutube,
    classe: "social-link--youtube",
  },
  {
    id: "instagram-fogosons",
    nom: "Instagram Fogosons",
    ariaLabel: "Instagram de Fogosons",
    url: "https://www.instagram.com/fogosons/",
    Icona: FaInstagram,
    classe: "social-link--instagram social-link--fogosons",
  },
];

// Correu de contacte de la colla (formulari i pàgina de Contacte)
export const CORREU = "dracolive.web@gmail.com";

export default XARXES;
