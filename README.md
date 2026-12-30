# dimpemekug.com

Codice sorgente del sito web personale, portfolio e blog tecnico di **dimpemekug**, consultabile online su **[dimpemekug.com](https://dimpemekug.com)**.

Sito statico generato con **[Astro 6](https://astro.build)**, **Tailwind CSS v4** e **TypeScript**, in italiano e in inglese. Raccoglie le 24 app dell'autore (ognuna con pagina, guida e informativa sulla privacy), un blog di tecnologia e una ricerca full-text che funziona senza server.

---

## Indice

- [Cos'è il progetto](#cosè-il-progetto)
- [Sezioni del sito](#sezioni-del-sito)
- [Portfolio applicazioni](#portfolio-applicazioni)
- [Stack tecnologico](#stack-tecnologico)
- [Caratteristiche e UI](#caratteristiche-e-ui)
- [SEO e indicizzazione](#seo-e-indicizzazione)
- [Struttura dei contenuti](#struttura-dei-contenuti)
- [Architettura delle directory](#architettura-delle-directory)
- [Sviluppo locale](#sviluppo-locale)
- [Variabili d'ambiente](#variabili-dambiente)
- [Deploy e CI/CD](#deploy-e-cicd)
- [Licenza e note legali](#licenza-e-note-legali)

---

## Cos'è il progetto

> _Codice pulito, idee chiare e rispetto per l'utente._

Questo repository contiene il codice e i contenuti del sito personale di dimpemekug, sviluppatore indipendente di applicazioni native per macOS, iOS, Android e soluzioni web su misura.

I principi guida del progetto e del software ospitato sono:

- **Privacy First & Local-First**: nessun tracciamento di terze parti, elaborazione dati in locale sul dispositivo o tramite database privato Apple CloudKit dell'utente.
- **Accessibilità & Trasparenza**: app gratuite, prive di paywall o pubblicità, con schede privacy dettagliate e conformi per ciascun progetto.
- **Prestazioni estreme**: architettura a isole di componenti, generazione completamente statica e caricamento istantaneo con zero JavaScript superfluo inviato al browser.

---

## Sezioni del sito

- **Home (`/`, `/en/`)**: la promessa del sito con l'app più recente, scorciatoie per dispositivo (Mac, iPhone e iPad, Android), il catalogo delle app e gli ultimi articoli.
- **App (`/progetti/`, `/en/projects/`)**: elenco di tutte le app con ricerca per nome, filtri per piattaforma e per tipo, interruttore «Solo disponibili» e filtri ricordati nell'indirizzo (`?q=…&platform=mac&type=media&available=1`). Le app scaricabili vengono prima di quelle in arrivo.
- **Pagina di un'app (`/progetti/<app>/`)**: icona e nome, pulsanti degli store, guida e privacy, prima schermata accanto al titolo, galleria di screenshot per dispositivo e gli articoli che parlano dell'app. Ogni app ha anche la sua informativa (`/progetti/<app>/privacy/`); PT39 News rimanda a quella su pt39.it (`privacyUrl`).
- **Guide (`/docs/`, `/en/docs/`)**: indice delle guide d'uso con filtri per piattaforma e ricerca; ogni guida (`/progetti/<app>/docs/`) ha barra laterale a capitoli, indice della pagina e pagina precedente/successiva.
- **Articoli (`/posts/`, `/en/posts/`)**: blog su intelligenza artificiale, sicurezza, privacy e software, con vista a griglia (la prima pagina si apre con un articolo a tutta larghezza e due medi) o a elenco diviso per mese (scelta ricordata), ricerca Pagefind e paginazione.
- **Chi sono (`/about/`, `/en/about/`)**: chi scrive le app e perché, piattaforme e strumenti, le app anno per anno e i contatti.
- **Archivio (`/archives/`, `/en/archives/`)**: tutti gli articoli in ordine di data, una riga ciascuno (giorno, titolo, descrizione), raggruppati per anno e mese ([`ArchiveTimeline.astro`](src/components/ArchiveTimeline.astro)).
- **Ricerca (`/search/`, `/en/search/`)**: ricerca full-text su tutto il sito con Pagefind, con un indice per lingua; la stessa ricerca si apre ovunque con ⌘K.
- **Privacy (`/privacy/` e `/progetti/<app>/privacy/`)**: file Markdown in `src/pages/` con il layout [`LegalLayout.astro`](src/layouts/LegalLayout.astro): colonna di lettura con indice, sintesi in un riquadro con le spunte, data dell'ultimo aggiornamento sotto il titolo e riquadro finale con l'email. La privacy del sito elenca in fondo quelle di tutte le app. Nel frontmatter:
  - `lastUpdated`: data dell'ultima modifica (`AAAA-MM-GG`), da aggiornare a ogni cambiamento al posto di scriverla nel testo;
  - `appVersion`: facoltativa, la versione dell'app descritta.
- **Pagina 404**: riconosce la lingua dall'indirizzo, propone l'app o l'articolo più simile a quello cercato e avvia la ricerca con le parole dell'indirizzo.
- **Tag e gallerie**: le pagine dei tag esistono ma oggi non sono generate (`showTags: false` in [`src/config.ts`](src/config.ts)); le gallerie fotografiche si attivano con i flag della stessa configurazione e usano la stessa testata delle altre pagine.

---

## Portfolio applicazioni

| Applicazione                                                  | Piattaforme        | Descrizione sintetica                                                                                                           | Guida |
| ------------------------------------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------- | :---: |
| **[Recens](src/data/projects/recens.md)**                     | macOS              | Aggiornamenti di Mac App Store, Homebrew e Sparkle in un'unica lista, con catalogo, disinstallazione, residui e pulizia.        |  ✅   |
| **[Portus](src/data/projects/portus.md)** ¹                   | iOS, iPadOS, macOS | Client FTP, FTPS, SFTP, WebDAV e Amazon S3 con trasferimenti in background, sincronizzazione e server nell'app File e nel Finder. |  ✅   |
| **[Nabu](src/data/projects/nabu.md)** ¹                       | iOS, iPadOS, macOS | Editor PDF che cambia davvero il testo delle pagine, con annotazioni, moduli, firme, oscuramento, OCR ed export Word.           |  ✅   |
| **[Tonalis](src/data/projects/tonalis.md)** ¹                 | macOS              | Convertitore audio (MP3, AAC, Apple Lossless, FLAC, WAV, AIFF) con preset, volume normalizzato, tag e cartelle sorvegliate.     |  ✅   |
| **[Excubia](src/data/projects/excubia.md)** ¹                 | macOS              | Firewall per le app del Mac: ferma le connessioni senza regola e chiede cosa fare, con liste di blocco e registro.              |  ✅   |
| **[Lectio](src/data/projects/lectio.md)**                     | Kindle             | Piccolo sistema operativo open source per il Kindle 4 senza touch: legge EPUB, MOBI, FB2, TXT e PDF, via USB o Wi-Fi.           |  ✅   |
| **[rExif](src/data/projects/rexif.md)**                       | macOS              | Correzione dei metadati di foto e video (data di scatto, GPS, autore, copyright, parole chiave) con anteprima di ogni modifica. |  ✅   |
| **[Archiva](src/data/projects/archiva.md)**                   | macOS              | Ispezione, estrazione e creazione di archivi compressi (ZIP, RAR, 7z e altri) anche protetti o multi-volume.                    |  ✅   |
| **[rName](src/data/projects/rname.md)**                       | macOS              | Ridenominazione in blocco di file con otto regole combinabili, anteprima, controllo dei conflitti e annullamento.               |  ✅   |
| **[rMux](src/data/projects/rmux.md)**                         | macOS              | Taglio, conversione e unione di video senza ricodifica quando possibile, con tracce audio, sottotitoli e coda di lavoro.        |  ✅   |
| **[Resizo](src/data/projects/resizo.md)**                     | macOS              | Ridimensionamento batch di foto, conversione HEIC in JPEG e rimozione dei metadati EXIF.                                        |  ✅   |
| **[OmniPeer](src/data/projects/omnipeer.md)**                 | macOS              | Client P2P per le reti eD2k, Kad e BitTorrent con link magnet/ed2k, file `.torrent`, ricerca e filtro anti-spam.                |  ✅   |
| **[Charta](src/data/projects/charta.md)**                     | iOS, iPadOS, macOS | Editor Markdown con testo formattato o anteprima affiancata, note collegate, formule, diagrammi ed export Word/EPUB.            |  ✅   |
| **[Documenta](src/data/projects/documenta.md)**               | iOS, iPadOS, macOS | Elaboratore di testi con pagine, tabelle, note, commenti e revisioni; apre e salva Word, OpenDocument e RTF.                    |  ✅   |
| **[CodeVault](src/data/projects/codevault.md)**               | iOS, iPadOS, macOS | Snippet di codice e note tecniche con evidenziazione della sintassi in 20 linguaggi, blocco biometrico e sync iCloud.           |  ✅   |
| **[NetCalc](src/data/projects/netcalc.md)**                   | iOS, iPadOS, macOS | Calcolo IPv4/IPv6, subnetting e VLSM, comandi Cisco IOS, schema di topologia e verifica di laboratorio.                         |  ✅   |
| **[Legendum](src/data/projects/legendum.md)** ²               | iOS, iPadOS        | Lettore di manga, fumetti, libri e anime con server Komga, Kavita, Suwayomi, Jellyfin e cataloghi OPDS.                         |  ✅   |
| **[Estensioni manga](src/data/projects/manga-extensions.md)** | iOS, iPadOS        | Fonti per Legendum, Aidoku e Paperback, a partire da MangaWorld ITA.                                                            |  ✅   |
| **[rQuake](src/data/projects/rquake.md)**                     | iOS, iPadOS        | Terremoti in Italia (INGV) e nel mondo (USGS, EMSC, GFZ) con intensità stimata, sequenze, faglie sulla mappa e avvisi.          |  ✅   |
| **[ShowNest](src/data/projects/shownest.md)**                 | iOS                | Tracker di serie TV ed episodi con dati TMDB, avvisi per i nuovi episodi e sincronizzazione iCloud.                             |  ✅   |
| **[DomoMeter](src/data/projects/domometer.md)**               | iOS, Android       | Consumi di luce, gas e acqua dalle letture dei contatori, con fasce F1/F2/F3, grafici e limiti annuali.                         |  ✅   |
| **[Horologe](src/data/projects/horologe.md)**                 | iOS, Android       | Collezione di orologi con statistiche, stato, wishlist, registro al polso e blocco biometrico.                                  |  ✅   |
| **[Time Tracker](src/data/projects/time-tracker.md)**         | iOS, Android       | Tempo dedicato a progetti e clienti con timer di concentrazione, tariffe e IVA, dashboard e report PDF/CSV.                     |  ✅   |
| **[PT39 News](src/data/projects/pt39-news.md)**               | iOS, Android       | Informazione locale per Bagnoli Irpino e l'Irpinia, a cura del Circolo Palazzo Tenta 39.                                        |   —   |
| **[WP PT39](src/data/projects/wp-pt39.md)**                   | WordPress / PHP    | Tema editoriale in PHP puro per magazine e siti di news, con pagina di impostazioni, dark mode e cookie GDPR.                   |   —   |

¹ Non ancora sugli store (`storeStatus: "coming-soon"`). ² In beta su TestFlight (`storeStatus: "testing"`).

Tutte le app sono gratuite, senza pubblicità né acquisti in-app. Nel frontmatter del progetto:

- **stato sugli store**: `appStore`, `playStore` o `download`; in loro assenza `storeStatus` (`testing` oppure `coming-soon`);
- **tipo di app** (filtro «Tipo» dell'elenco e percorso della pagina): `applicationCategory` di schema.org;
- **app nella home**: le 16 più recenti per `pubDatetime`, scelte da `getHomeApps` in [`src/utils/projectPlatforms.ts`](src/utils/projectPlatforms.ts) (numero in `HOME_APPS`): una nuova app entra da sola al primo posto e la più vecchia esce;
- **app in evidenza** (ordine dell'elenco delle app e icone accanto al titolo): `PINNED_PROJECT_IDS` nello stesso file.

---

## Stack tecnologico

- **Framework**: [Astro](https://astro.build) 6 (`astro: ^6.3.1`) in modalità SSG pura.
- **Tipizzazione**: [TypeScript](https://www.typescriptlang.org) 6 con type check rigoroso tramite `@astrojs/check`.
- **CSS & Stile**: [Tailwind CSS](https://tailwindcss.com) v4 con integrazione Vite `@tailwindcss/vite` e plugin `@tailwindcss/typography`.
- **Formattazione del codice**: [astro-expressive-code](https://expressive-code.com) con temi `github-dark` e `github-light` sincronizzati con il tema del sito.
- **Generazione Open Graph dinamica**: [Satori](https://github.com/vercel/satori) + [resvg-js](https://github.com/RazrFalcon/resvg) + [Sharp](https://github.com/lovell/sharp) per la generazione automatica delle copertine social `.png` per home, singoli articoli e tag.
- **Ricerca Full-Text**: [Pagefind](https://pagefind.app), con lo stile `.site-search` comune a pagina Cerca, elenco articoli, finestra ⌘K e 404.
- **Internazionalizzazione (i18n)**: routing bilingue nativo Astro (`it` come lingua predefinita senza prefisso, `en` con prefisso URL).
- **SEO & Feed**: generazione automatica sitemap con `@astrojs/sitemap`, RSS feed con `@astrojs/rss` e gestione metadati Open Graph/Twitter Card.
- **Tooling di qualità del codice**: ESLint 10 (`eslint-plugin-astro`, `typescript-eslint`), Prettier 3 con plugin per Astro e Tailwind CSS, e Git hooks gestiti con Husky.

---

## Caratteristiche e UI

- **Testata comune a tutte le pagine**: pillola con la novità della pagina, titolo grande, sottotitolo, riga dei conteggi del sito e colonna destra visiva da 1024 px in su. È costruita con:
  - [`PageHero.astro`](src/components/PageHero.astro), la testata delle pagine elenco;
  - [`HeroPill.astro`](src/components/HeroPill.astro), la pillola;
  - [`SiteCounts.astro`](src/components/SiteCounts.astro), «24 app · 22 guide · 51 articoli» con la sezione corrente in grassetto;
  - [`HeroIcons.astro`](src/components/HeroIcons.astro) e [`HeroCovers.astro`](src/components/HeroCovers.astro), le icone o le copertine a destra.

  Home, Chi sono, articoli e pagine delle app seguono la stessa griglia e le stesse misure.
- **Uno stile per chip, pillole e pulsanti**: `.filter-chip`, `.hero-pill`, `.mosaic-icon` e le utility `btn-primary` / `btn-secondary` in [`global.css`](src/styles/global.css), con le estremità arrotondate e alti almeno 40 px (44 px sugli schermi touch). Li usano le scorciatoie della home, i filtri di app, guide e archivio, la paginazione degli articoli e i pulsanti degli store.
- **Tema chiaro, scuro o di sistema**: scelta salvata in `localStorage` e applicata prima del disegno della pagina, senza lampi di colore ([`src/scripts/theme.ts`](src/scripts/theme.ts)). L'accento è uno solo (indaco).
- **Font locali con l'API Fonts di Astro**: `Wotfard` per il testo, `Fira Code` per il codice.
- **Icone delle app** in versione chiara e scura, ottimizzate dalla build ([`ProjectIcon.astro`](src/components/ProjectIcon.astro)).
- **Indice di articoli, guide e privacy**: a destra su desktop, chiuso su telefono con il numero di sezioni.
- **Fine dell'articolo**: le app di cui parla come schede con icona, gli articoli correlati con le stesse schede dell'elenco, poi precedente e successivo.
- **Immagini di anteprima generate dalla build** con Satori e resvg-js ([`src/utils/og-templates/`](src/utils/og-templates/)): una per articolo, una per app (icona, nome, piattaforme e primo screenshot) e una per il sito.
- **Contatore delle visualizzazioni** degli articoli, mostrato solo quando il numero arriva.
- **Player audio d'apertura** opzionale (`SITE.introAudio`, oggi spento).

---

## SEO e indicizzazione

- **Coppie italiano/inglese**: [`src/utils/pageIndex.ts`](src/utils/pageIndex.ts) abbina le pagine che hanno indirizzi diversi tra le lingue (guide per `project` + `order`, app e privacy per id). La stessa tabella serve agli `hreflang`, al selettore della lingua e alla sitemap.
- **`lastmod` della sitemap**: per gli articoli da `modDatetime`/`pubDatetime`, per app, guide e privacy dall'ultimo commit del file sorgente. Per questo il deploy scarica la storia completa (`fetch-depth: 0`).
- **Dati strutturati (JSON-LD)**:
  - home: `WebSite` + `Person`;
  - articoli: `BlogPosting` + `BreadcrumbList`;
  - app: `SoftwareApplication` con screenshot e `Offer` a prezzo 0;
  - guide: `TechArticle`;
  - elenchi delle app: `CollectionPage`.
- **Fuori dall'indice** (`noindex, follow` e fuori dalla sitemap): archivi, pagine 2+ degli articoli, privacy, ricerca, tag e gallerie.
- **Link interni con lo slash finale**, aggiunto ai contenuti Markdown da `rehypeTrailingSlash`.
- **Controllo dopo una modifica**: `npx astro build`, poi `python3 .claude/tools/audit_seo.py dist`. Controlla hreflang, titoli e descrizioni (70–160 caratteri), duplicati e canonical.

---

## Struttura dei contenuti

Tutti i contenuti sono gestiti con la nuova **Astro Content Layer API** in [`src/content.config.ts`](src/content.config.ts) mediante collezioni tipizzate con Zod:

| Collezione   | Percorso cartella       | Descrizione                                                |
| ------------ | ----------------------- | ---------------------------------------------------------- |
| `blog`       | `src/data/blog/`        | Articoli del blog in lingua italiana (Markdown/MDX)        |
| `blogEn`     | `src/data/en/blog/`     | Articoli del blog in lingua inglese (Markdown/MDX)         |
| `projects`   | `src/data/projects/`    | Schede dei progetti in italiano con link a store e privacy |
| `projectsEn` | `src/data/en/projects/` | Schede dei progetti in inglese                             |
| `docs`       | `src/data/docs/`        | Documentazione e manuali utente delle app in italiano      |
| `docsEn`     | `src/data/en/docs/`     | Documentazione e manuali utente delle app in inglese       |
| `galleries`  | `src/data/galleries/`   | Collezioni fotografiche con immagini WebP ottimizzate      |

La configurazione generale del sito (titolo, metadati, autore, impostazioni di paginazione, feature flags per archivi e gallerie) è raccolta in [`src/config.ts`](src/config.ts).

---

## Architettura delle directory

```text
├── .claude/tools/           # Controlli del sito: audit_seo.py, audit_content.py
├── .github/workflows/       # Workflow CI/CD per GitHub Actions
├── .husky/                  # Hook Git (pre-commit con astro check)
├── public/                  # Asset statici serviti alla radice (favicon, manifest, ecc.)
├── src/
│   ├── assets/              # Font Wotfard/FiraCode, loghi e icone SVG
│   ├── components/          # Componenti riutilizzabili Astro (Header, Footer, Card, ecc.)
│   ├── data/                # File Markdown/MDX delle collezioni di contenuti
│   │   ├── blog/            # Post del blog in italiano
│   │   ├── docs/            # Documentazione in italiano per le app
│   │   ├── en/              # Contenuti speculari in lingua inglese
│   │   ├── galleries/       # Gallerie fotografiche
│   │   └── projects/        # Schede dei progetti in italiano
│   ├── i18n/                # Traduzioni dell'interfaccia (ui.ts) e utility linguistiche
│   ├── layouts/             # Layout di pagina (Layout, PostDetails, ProjectDetails, DocLayout, LegalLayout)
│   ├── pages/               # Routing del sito (IT alla radice, EN sotto /en/)
│   ├── scripts/             # Script client per il tema chiaro/scuro
│   ├── styles/              # Foglio di stile globale (global.css) e tipografia
│   ├── utils/               # Funzioni ausiliarie (piattaforme e tipi delle app, coppie IT/EN, OG image, slug…)
│   ├── config.ts            # Parametri e feature flags globali del sito
│   └── content.config.ts    # Definizione degli schemi delle collezioni Astro
├── astro.config.mjs         # Configurazione di Astro, integrazioni, font e i18n
├── pagefind.yml             # Configurazione indicizzatore Pagefind (root selector e filtri)
├── package.json             # Dipendenze e script npm del progetto (dimpemekug-website)
├── .prettierrc.mjs          # Configurazione Prettier con plugin Astro e Tailwind CSS v4
└── tsconfig.json            # Configurazione TypeScript con path alias (@/*)
```

---

## Sviluppo locale

### Prerequisiti

- **Node.js**: versione compatibile definita in [`.nvmrc`](.nvmrc) (Node `>= 22.12.0`).
- Gestore di pacchetti **npm**.

### Installazione ed esecuzione

```bash
# 1. Clona il repository
git clone https://github.com/dimpemekug/website.git
cd website

# 2. Installa le dipendenze
npm install

# 3. Avvia il server di sviluppo (normale o in background)
npm run dev
# oppure in modalità background: npx astro dev --background (stato con `npx astro dev status`, stop con `npx astro dev stop`)

# 4. Verifica tipi e sintassi dei contenuti
npm run sync
npx astro check

# 5. Compilazione completa di produzione (astro check, build e indice Pagefind)
npm run build

# 5b. Controllo SEO sul sito compilato
python3 .claude/tools/audit_seo.py dist

# 6. Anteprima locale del pacchetto compilato
npm run preview
```

### Qualità del codice e formattazione

```bash
# Controllo con ESLint
npm run lint

# Formattazione del codice con Prettier
npm run format

# Controllo formattazione
npm run format:check
```

> **Nota sul pre-commit**: Il file [`.husky/pre-commit`](.husky/pre-commit) esegue automaticamente `npx astro check` prima di ogni commit per impedire refusi nei tipi e nel frontmatter dei contenuti.

---

## Variabili d'ambiente

Il progetto definisce uno schema rigoroso delle variabili d'ambiente in [`astro.config.mjs`](astro.config.mjs). Per eseguire il sito con i propri collegamenti:

1. Crea un file `.env` copiando il template di esempio:
   ```bash
   cp .env.example .env
   ```
2. Modifica i valori in base alle tue preferenze:
   ```ini
   PUBLIC_SOCIAL_GITHUB=https://github.com/tuo-username
   PUBLIC_SOCIAL_X=https://x.com/tuo-handle
   PUBLIC_SOCIAL_LINKEDIN=https://www.linkedin.com/in/tuo-profilo
   PUBLIC_SOCIAL_EMAIL=tua@email.com
   PUBLIC_EDIT_POST_URL=https://github.com/tuo-username/tuo-repo/edit/main/
   PUBLIC_GOOGLE_SITE_VERIFICATION=tuo-token-opzionale
   ```

_Il file `.env` è inserito nel file `.gitignore` e non deve mai essere tracciato nel repository._

---

## Deploy e CI/CD

Il deployment su ambiente di produzione è interamente automatizzato tramite **GitHub Actions**:

- **Workflow**: [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml)
- **Trigger**: push sul ramo `main` o avvio manuale (`workflow_dispatch`).
- **Destinazione**: **GitHub Pages** associato al dominio personalizzato [`https://dimpemekug.com`](https://dimpemekug.com).
- La pipeline scarica la storia completa del repository (serve alle date della sitemap), installa i pacchetti, esegue `npm run build` iniettando i secret e pubblica la cartella `dist/`.

---

## Licenza e note legali

Codice sorgente distribuito sotto licenza **MIT**.

Tutti i loghi, i testi dei progetti, i contenuti degli articoli e i marchi registrati citati appartengono ai rispettivi proprietari.
