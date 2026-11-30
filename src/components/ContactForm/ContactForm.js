import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  FaUsers,
  FaCalendarAlt,
  FaFire,
  FaCopy,
  FaCheck,
} from "react-icons/fa";

import { CORREU } from "../../data/xarxes";
import "./ContactForm.css";

// Formulari de contacte sense servidor: prepara el correu i l'obre
// al programa de correu de la persona (mailto:). Si no se n'obre cap,
// mostra el missatge perquè el pugui copiar i enviar a mà.

const CAMINS = [
  { id: "uneix-te", etiqueta: "Uneix-te a la colla", Icona: FaUsers },
  { id: "contracta", etiqueta: "Contracta'ns", Icona: FaCalendarAlt },
  { id: "altres", etiqueta: "Altres consultes", Icona: FaFire },
];

const SECCIONS_COLLA = ["Piro", "Fogosons", "Encara no ho sé"];

const ACTUACIONS = {
  correfoc: "Correfoc",
  cercavila: "Cercavila",
  batucada: "Batucada (Fogosons)",
  altres: "Altres",
};

const PLACEHOLDERS = {
  "uneix-te":
    "Per exemple: si has sortit mai en un correfoc o si toques algun instrument…",
  contracta:
    "Explica'ns l'acte, l'horari aproximat i qualsevol detall que ens ajudi.",
  altres: "Explica'ns breument en què et podem ajudar…",
};

// "2027-06-12" → "12/06/2027"
function dataCatalana(valor) {
  if (!valor) return "";
  const [any, mes, dia] = valor.split("-");
  return `${dia}/${mes}/${any}`;
}

// Construeix l'assumpte i el cos del correu a partir del formulari.
// L'assumpte comença per [Web] i el camí, perquè a la safata de la
// colla es puguin classificar d'un cop d'ull.
function composaCorreu(cami, dades) {
  const linia = (etiqueta, valor) => (valor ? `${etiqueta}: ${valor}` : null);
  let assumpte;
  let detalls = [];

  if (cami === "uneix-te") {
    assumpte = `[Web] Uneix-te · ${dades.seccio}`;
    detalls = [linia("Secció", dades.seccio)];
  } else if (cami === "contracta") {
    const actuacio = ACTUACIONS[dades.actuacio] || dades.actuacio;
    const data = dataCatalana(dades.data);
    assumpte = ["[Web] Contractació", actuacio, data, dades.poblacio]
      .filter(Boolean)
      .join(" · ");
    detalls = [
      linia("Entitat o organitzador", dades.entitat),
      linia("Tipus d'actuació", actuacio),
      linia("Data", data),
      linia("Població", dades.poblacio),
    ];
  } else {
    assumpte = `[Web] Consulta · ${dades.nom}`;
  }

  const capcalera = [
    linia("Nom", dades.nom),
    linia("Correu", dades.correu),
    linia("Telèfon", dades.telefon),
    ...detalls,
  ]
    .filter(Boolean)
    .join("\n");

  const cos = [
    capcalera,
    dades.missatge,
    "— Enviat des del formulari de la web del Drac Olivé",
  ]
    .filter(Boolean)
    .join("\n\n");

  return { assumpte, cos };
}

function Opcional() {
  return <span className="contact-form__optional">(opcional)</span>;
}

export default function ContactForm() {
  const [params] = useSearchParams();
  const motiuUrl = params.get("motiu");
  const actuacioUrl = params.get("actuacio");

  const [cami, setCami] = useState(
    CAMINS.some((c) => c.id === motiuUrl) ? motiuUrl : "uneix-te"
  );
  const [preparat, setPreparat] = useState(null);
  const [copiat, setCopiat] = useState("");
  const formRef = useRef(null);

  // Si s'arriba amb un camí triat (p. ex. des de "Contracta Fogosons"),
  // baixa fins al formulari. El timeout fa que passi després que la
  // web pugi a dalt de tot en canviar de pàgina.
  useEffect(() => {
    if (!motiuUrl) return undefined;

    const timer = window.setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);

    return () => window.clearTimeout(timer);
  }, [motiuUrl]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const dades = Object.fromEntries(new FormData(event.currentTarget));
    const correu = composaCorreu(cami, dades);

    setPreparat(correu);
    setCopiat("");

    window.location.href = `mailto:${CORREU}?subject=${encodeURIComponent(
      correu.assumpte
    )}&body=${encodeURIComponent(correu.cos)}`;
  };

  const copia = async (text, que) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiat(que);
    } catch {
      setCopiat("error");
    }
  };

  const textComplet = preparat
    ? `Assumpte: ${preparat.assumpte}\n\n${preparat.cos}`
    : "";

  return (
    <form
      ref={formRef}
      id="formulari"
      className="contact-form"
      onSubmit={handleSubmit}
    >
      <div className="contact-form__heading">
        <p>Envia’ns un missatge</p>
        <h2>Parlem</h2>
      </div>

      <fieldset className="contact-paths">
        <legend>Què vols fer?</legend>

        {CAMINS.map(({ id, etiqueta, Icona }) => (
          <label
            key={id}
            className={`contact-path${cami === id ? " contact-path--active" : ""}`}
          >
            <input
              type="radio"
              name="cami"
              value={id}
              checked={cami === id}
              onChange={() => setCami(id)}
            />
            <Icona aria-hidden="true" />
            <span>{etiqueta}</span>
          </label>
        ))}
      </fieldset>

      <div className="contact-form__row">
        <label>
          Nom
          <input
            type="text"
            name="nom"
            autoComplete="name"
            placeholder="El teu nom"
            required
          />
        </label>

        <label>
          Correu
          <input
            type="email"
            name="correu"
            autoComplete="email"
            placeholder="nom@correu.cat"
            required
          />
        </label>
      </div>

      {cami !== "altres" && (
        <label>
          <span>
            Telèfon <Opcional />
          </span>
          <input type="tel" name="telefon" autoComplete="tel" />
        </label>
      )}

      {cami === "uneix-te" && (
        <label>
          A quina secció t’agradaria entrar?
          <select name="seccio" defaultValue="" required>
            <option value="" disabled>
              Tria una opció
            </option>
            {SECCIONS_COLLA.map((seccio) => (
              <option key={seccio} value={seccio}>
                {seccio}
              </option>
            ))}
          </select>
        </label>
      )}

      {cami === "contracta" && (
        <>
          <label>
            <span>
              Entitat o organitzador <Opcional />
            </span>
            <input
              type="text"
              name="entitat"
              autoComplete="organization"
              placeholder="Ajuntament, comissió de festes, escola…"
            />
          </label>

          <label>
            Tipus d’actuació
            <select
              name="actuacio"
              defaultValue={ACTUACIONS[actuacioUrl] ? actuacioUrl : ""}
              required
            >
              <option value="" disabled>
                Tria una opció
              </option>
              {Object.entries(ACTUACIONS).map(([valor, etiqueta]) => (
                <option key={valor} value={valor}>
                  {etiqueta}
                </option>
              ))}
            </select>
          </label>

          <div className="contact-form__row">
            <label>
              <span>
                Data <Opcional />
              </span>
              <input type="date" name="data" />
            </label>

            <label>
              Població
              <input
                type="text"
                name="poblacio"
                placeholder="On seria l’actuació?"
                required
              />
            </label>
          </div>
        </>
      )}

      <label>
        {cami === "uneix-te" ? (
          <span>
            Explica’ns una mica de tu <Opcional />
          </span>
        ) : (
          "Missatge"
        )}
        <textarea
          name="missatge"
          rows="6"
          maxLength={1500}
          placeholder={PLACEHOLDERS[cami]}
          required={cami !== "uneix-te"}
        />
      </label>

      <button type="submit" className="button-primary">
        Preparar el correu
      </button>

      <p className="contact-form__notice">
        S’obrirà el teu programa de correu amb el missatge ja escrit i
        adreçat a {CORREU}. Només caldrà que l’enviïs.
      </p>

      {preparat && (
        <div className="contact-fallback" role="status">
          <p>
            <strong>No s’ha obert el teu correu?</strong> Copia el missatge
            i envia’l a <strong>{CORREU}</strong>.
          </p>

          <textarea
            readOnly
            value={textComplet}
            rows="7"
            aria-label="Missatge preparat"
          />

          <div className="contact-fallback__buttons">
            <button
              type="button"
              className="button-secondary"
              onClick={() => copia(textComplet, "missatge")}
            >
              {copiat === "missatge" ? (
                <FaCheck aria-hidden="true" />
              ) : (
                <FaCopy aria-hidden="true" />
              )}
              {copiat === "missatge" ? "Missatge copiat" : "Copiar el missatge"}
            </button>

            <button
              type="button"
              className="button-secondary"
              onClick={() => copia(CORREU, "adreca")}
            >
              {copiat === "adreca" ? (
                <FaCheck aria-hidden="true" />
              ) : (
                <FaCopy aria-hidden="true" />
              )}
              {copiat === "adreca" ? "Adreça copiada" : "Copiar l’adreça"}
            </button>
          </div>

          {copiat === "error" && (
            <p className="contact-fallback__error">
              No s’ha pogut copiar: selecciona el text i copia’l a mà.
            </p>
          )}
        </div>
      )}
    </form>
  );
}
