# NVM Ledenportaal (Zijmenu-variant)

Productieklare React-implementatie van het NVM Ledenportaal-ontwerp (Claude Design-mockup, zijmenu-variant).

## Starten

```bash
npm install
npm run dev      # ontwikkelserver op http://localhost:5173
npm run build    # productiebuild naar dist/
npm run preview  # productiebuild lokaal bekijken
```

## Stack

- **React 19 + TypeScript** (strict) via **Vite**
- **CSS Modules** per component; geen runtime CSS-dependencies
- **Designtokens** uit `@nvm/ui` als CSS-variabelen (`src/styles/tokens.css`), incl. Cera Pro webfonts
- Alle content in getypte datamodules (`src/data/content.ts`) — klaar om te vervangen door API-calls

## Functionaliteit

- **Zijmenu** met uitklapbare secties, sub-submenu's (Over NVM) en profielmenu met rolwissel makelaar/taxateur (persistent)
- **AskNVM-hero**: rolafhankelijke suggesties, kennisbank-matching op trefwoorden, bronvermelding en feedback
- **Dashboard aanpassen**: blokken verslepen per kolom (HTML5 drag & drop), indeling bewaard in `localStorage`, herstel-standaard
- **Agenda** met bronfilter (Alles / Realworks / NVM), **nieuws**, **ledenvoordeel**
- **Zijkolom**: prestaties, PE & certificering (deadline-berekening), NVM Waarde, rolafhankelijke aanbevelingen, contact
- **Applicatiecatalogus**: werkende zoekfunctie (naam/omschrijving/tags), populair-chips, favorieten met ster-toggle (persistent), recent & aanbevolen

## Structuur

```
src/
  data/content.ts        alle portaalcontent, getypeerd
  types.ts               domeintypes
  styles/                tokens + globale basis
  hooks/                 useStoredState, useDashboardLayout (drag & drop)
  lib/format.ts          begroeting, datum, KB-matcher, PE-afleiding
  components/
    layout/              Sidebar, TopBar, Footer
    ask/                 AskNVM-hero
    dashboard/           Dashboard + hoofd- en zijkolomblokken
    apps/                applicatiecatalogus
    ui/icons.tsx         icoonregister
```

## Aansluiten op echte data

`src/data/content.ts` is de enige plek met inhoud. Vervang de constanten door fetches (bijv. React Query) en de componenten blijven ongewijzigd; de types in `src/types.ts` beschrijven het verwachte contract.
