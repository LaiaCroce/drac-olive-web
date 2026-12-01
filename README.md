# Web del Drac Olivé

Web de la colla de bèstia de foc **Drac Olivé** d'Olesa de Montserrat: qui som, la història, el Drac, les seccions Piro i Fogosons, l'agenda de sortides, la galeria, els recursos didàctics i el contacte.

- Web: https://drac-olive-web.vercel.app
- Projecte voluntari mantingut per [@LaiaCroce](https://github.com/LaiaCroce).
- Tot el que fa servir és gratuït (Vercel Hobby, pla gratuït de Firebase).

## Tecnologia

| Part | Què fem servir |
|---|---|
| Interfície | React 19 amb Create React App, `react-router-dom` 7, `react-icons` |
| Dades | Firebase Firestore (només l'agenda) i Firebase Auth (accés d'admin) |
| Estils | CSS propi amb variables a `src/styles/variables.css` |
| Tipografia | Anton (títols) i Montserrat (text), instal·lades amb `@fontsource` |
| Publicació | Vercel, automàticament a cada `push` a `main` |

Les fotos, els logos i els fitxers descarregables van **dins del repo** (`public/`), no a Firebase Storage, perquè Storage demana el pla de pagament.

## Posar-la en marxa

Cal tenir Node.js instal·lat.

```bash
npm install      # només la primera vegada
npm start        # obre la web a http://localhost:3000
```

Abans de pujar canvis, comprova que compila igual que a Vercel (on els avisos fan fallar la publicació):

```bash
CI=true npm run build
```

## Com s'organitza

| Carpeta o fitxer | Què hi ha |
|---|---|
| `src/pages/` | Una pàgina per ruta (Inici, Qui som, Història, El Drac, Piro, Fogosons, Agenda…) i l'admin |
| `src/components/` | Peces reutilitzables: `Hero`, `FeatureSection`, `ImageBanner`, `Navbar`, `Footer`… |
| `src/data/` | Dades editables a mà: `xarxes.js` (xarxes socials) i `recursos.js` (descàrregues) |
| `src/config/seccions.js` | Interruptors per mostrar o amagar seccions (Notícies, Merch, Col·laboradors…) |
| `src/styles/variables.css` | Colors oficials, tipografies, mides i espais |
| `src/hooks/usePageTitle.js` | Títol i descripció de cada pàgina per a la pestanya i Google |
| `public/imatges/` | Fotos i logos |
| `public/descarregues/` | Fitxers dels recursos (PDF, imatges) |
| `firestore.rules` | Regles de seguretat de Firestore |
| `vercel.json` | Fa que les rutes funcionin en recarregar la pàgina |

## Tasques habituals

### Afegir una sortida a l'agenda
Entra a `/admin` amb un compte d'administrador i ves a **Agenda**. No cal tocar codi.

### Donar accés d'administrador a algú
1. A la consola de Firebase → **Authentication**, crea-li un usuari (correu i contrasenya) i copia'n l'**UID**.
2. A **Firestore**, crea un document a la col·lecció `admins` amb aquest UID com a identificador (pot estar buit).

Sense aquest document, la persona pot entrar a `/admin` però no pot desar res: les regles de `firestore.rules` ho impedeixen.

### Afegir un recurs descarregable
1. Desa el fitxer a `public/descarregues/` amb un nom en minúscules, sense espais ni accents (`fitxa-del-drac.pdf`).
2. A `src/data/recursos.js`, posa `fitxer: "/descarregues/fitxa-del-drac.pdf"` al recurs que toqui. Les instruccions completes són a dalt de tot del fitxer.

### Afegir fotos a la Galeria
1. Posa les fotos originals en una carpeta (serveixen JPG, PNG i HEIC de l'iPhone).
2. Des de la carpeta del projecte, executa:

   ```bash
   scripts/prepara-fotos.sh ~/Desktop/fotos-galeria
   ```

   L'script les gira bé, les redueix a 1600 px, les comprimeix, **els treu el GPS** (les fotos del mòbil guarden on es van fer) i en fa la miniatura. Les deixa a `public/imatges/galeria/`.
3. Copia a `src/data/galeria.js` les línies que mostra l'script i omple la categoria i la descripció de cada foto.

### Altres fotos de la web
Les fotos de fora de la Galeria van a `public/imatges/` i cal preparar-les igual: comprimides i sense GPS. Es pot fer amb el mateix script i moure després el fitxer resultant.

### Canviar una xarxa social
Edita `src/data/xarxes.js`. El menú i la pàgina de Contacte la llegeixen d'allà.

### Tornar a mostrar Notícies, Merch o Col·laboradors
Posa-la a `true` a `src/config/seccions.js`. Afegeix-ne també l'adreça a `public/sitemap.xml`.

### Colors i tipografia
Tot és a `src/styles/variables.css`. La pàgina de Fogosons canvia els colors amb el seu propi tema a `src/pages/Fogosons.css` (taronja i vermell del seu logo).

### Canviar de domini
Substitueix `https://drac-olive-web.vercel.app` a `public/index.html` (`og:image`), `public/sitemap.xml` i `public/robots.txt`.

## Firebase i seguretat

- La configuració de Firebase (`src/services/firebase.js`) és pública: en una web sempre ho és. La seguretat la donen les **regles de Firestore**.
- Si canvies `firestore.rules`, enganxa-les a la consola de Firebase → **Firestore** → **Regles** → **Publica**. No es publiquen soles amb el `push`.
- Ara mateix només l'agenda fa servir Firestore. La resta del contingut és dins del codi.

## Commits

Missatges en català, curts i en present, que expliquin què canvia i per què. Per exemple: «Comprimeix la foto de la colla i li treu les dades de GPS».
