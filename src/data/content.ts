import type {
  AgendaItem,
  AppShortcut,
  AppTile,
  CatalogApp,
  FooterColumn,
  KbAnswer,
  NavSection,
  NewsItem,
  Notification,
  PeTrack,
  Performance,
  Recommendation,
  Role,
  VoordeelItem,
} from "../types";

export const USER = {
  name: "Piet Hein",
  initials: "PH",
  office: "Hein Makelaardij",
};

export const NAV: NavSection[] = [
  { id: "overzicht", label: "Overzicht", icon: "grid", items: [{ label: "Mijn dashboard" }, { label: "Recent geopend" }, { label: "Taken & meldingen" }] },
  {
    id: "apps",
    label: "Applicaties",
    icon: "apps",
    items: [
      { label: "Alle applicaties" },
      { label: "Funda Desk" },
      { label: "Taxatiedatabase" },
      { label: "Stamkaart" },
      { label: "Geoweb" },
      { label: "Digitaal ondertekenen" },
      { label: "Cyclomedia" },
      { label: "Vraagscan" },
      { label: "Woontoets" },
    ],
  },
  {
    id: "juridisch",
    label: "Juridisch",
    icon: "scale",
    items: [
      { label: "Juridische thema's" },
      { label: "Juridisch overzicht" },
      { label: "Wonen" },
      { label: "Business" },
      { label: "Agrarisch" },
      { label: "Funderingen" },
      { label: "Ledenvoordeel advocaten" },
    ],
  },
  {
    id: "markt",
    label: "Marktinformatie",
    icon: "chart",
    heading: "Overzicht marktinformatie",
    items: [{ label: "Woningmarkt" }, { label: "Commercieel vastgoed" }, { label: "Agrarisch & landelijk" }, { label: "Aankomend aanbod" }],
  },
  {
    id: "marketing",
    label: "Marketing",
    icon: "tag",
    items: [
      { label: "NVM Open Huizen Dag" },
      { label: "NVM-Shop" },
      { label: "Campagnes & inhakers" },
      { label: "Huisstijlgids en logo's" },
      { label: "Marketing overzicht" },
    ],
  },
  {
    id: "over",
    label: "Over NVM",
    icon: "award",
    items: [
      { label: "Vereniging & bestuur", sub: ["Vereniging", "Organisatie NVM", "Lidmaatschap en aansluiting", "Ledenraad"] },
      { label: "Vakgroepen", sub: ["Vakgroep Wonen", "Vakgroep Business", "Vakgroep Agrarisch & Landelijk"] },
      { label: "Netwerken & specialisaties", sub: ["Marktgroepen"] },
      { label: "NVM Holding", sub: ["NVM Holding", "Organisatie"] },
      { label: "Standpunten", sub: ["NVM Standpunten", "Lobby"] },
      { label: "NVM Community" },
    ],
  },
  {
    id: "support",
    label: "Support",
    icon: "search",
    items: [{ label: "Helpdesk" }, { label: "Realworks-help" }, { label: "Contact" }, { label: "Storingen & onderhoud" }],
  },
];

export const APP_TILES: AppTile[] = [
  { name: "Inverkoopname", icon: "handshake", color: "#005ad2", tint: "#e8f0fb", sub: "Opname & aanmelding" },
  { name: "Wonen Stamkaart", icon: "home", color: "#005ad2", tint: "#e8f0fb", sub: "Woninggegevens" },
  { name: "Waarderen", icon: "calcpie", color: "#d93659", tint: "#ffedf1", sub: "Waardebepaling & rapport" },
  { name: "Aankoop-tool", icon: "handhouse", color: "#1e8a35", tint: "#e1f8e6", sub: "Aankoopbegeleiding" },
  { name: "Juridische Hulp", icon: "scale", color: "#7d6b4f", tint: "#f3ede6", sub: "Vraag een NVM-jurist" },
];

export const NEWS: NewsItem[] = [
  { cat: "Kennis", catColor: "#005ad2", date: "2 juni 2026", title: "Nieuwe regelgeving energielabels per 2024", img: "/assets/news/marktanalyse.jpg" },
  { cat: "Markt", catColor: "#1e8a35", date: "30 mei 2026", title: "Kwartaalcijfers Q1 2026: lichte stijging huizenprijzen", img: "/assets/news/gemeentecijfers.png" },
  { cat: "Juridisch", catColor: "#b82a48", date: "27 mei 2026", title: "Wijzigingen in koopovereenkomst 2024", img: "/assets/news/datacenters.jpg" },
  { cat: "NVM", catColor: "#7d6b4f", date: "23 mei 2026", title: "Nieuwe tools beschikbaar in MijnNVM", img: "/assets/news/aimaand.jpg" },
];

export const AGENDA: AgendaItem[] = [
  { start: "08:30", end: "09:00", type: "Klantgesprek", title: "NVM-kantoor", sub: "Wekelijkse afstemming · Team Wonen", meta: "30 min · op kantoor", source: "realworks", icon: "home" },
  { start: "10:00", end: "10:45", type: "Bezichtiging", title: "Grachtstraat 15", sub: "Appartement · Mevr. Visser", meta: "45 min · Utrecht · reistijd 25 min", source: "realworks", icon: "home" },
  { start: "11:30", end: "12:15", type: "Bezichtiging", title: "Grachtstraat 15", sub: "Appartement · Dhr. Smit", meta: "45 min · Utrecht · reistijd 25 min", source: "realworks", icon: "home" },
  { start: "14:00", end: "15:00", type: "Webinar", title: "NVM Verduurzamingsscan in de praktijk", sub: "Online · NVM Academie", meta: "60 min · online", source: "nvm", icon: "monitor" },
  { start: "16:00", end: "17:00", type: "Bijeenkomst", title: "Kenniswerkgroep Taxeren (LAV)", sub: "NVM-bureau · Nieuwegein", meta: "60 min · op locatie", source: "nvm", icon: "grid" },
];

export const VOORDEEL: VoordeelItem[] = [
  { title: "Woningfotografie", sub: "10% korting via NVM-partner", save: "€ 275 besparing", icon: "cam", links: ["Partner zoeken", "Meer informatie"] },
  { title: "Energielabels", sub: "Voordelig tarief voor leden", save: "€ 45 besparing", icon: "zap", links: ["Aanvragen", "Tarieven bekijken"] },
  { title: "Verhuisservice", sub: "Exclusief ledenaanbod", save: "€ 120 besparing", icon: "truck", links: ["Offerte aanvragen", "Meer informatie"] },
];

export const PE_TRACKS: PeTrack[] = [
  { name: "VastgoedCert", period: "2025–2026", done: 12, total: 20, deadline: "2026-12-31" },
  { name: "NRVT", period: "2026", done: 14, total: 20, deadline: "2026-12-31" },
];

export const PERFORMANCE: Performance = {
  region: "Regio Amsterdam",
  period: "juni 2026",
  verdict: "Bovengemiddeld",
  verdictSub: "Je kantoor presteert sterker dan vergelijkbare kantoren in de regio.",
  prijs: { val: "+8%", note: "hoger dan regio" },
  duur: { val: "28 dagen", delta: "3% sneller" },
  barJij: 78,
  barRegio: 64,
};

export const MEER_WAARDE: Record<Role, Recommendation[]> = {
  makelaar: [
    { name: "NVM Verduurzamingsscan", sub: "Voor gesprekken over energie en verduurzaming.", icon: "leaf", color: "#1e8a35", tint: "#e1f8e6" },
    { name: "Wonen Marktanalyse", sub: "Voor actuele marktinzichten in uw regio.", icon: "chart", color: "#005ad2", tint: "#e8f0fb" },
  ],
  taxateur: [
    { name: "NWWI-validatie", sub: "Dien taxatierapporten sneller digitaal in.", icon: "upload", color: "#005ad2", tint: "#e8f0fb" },
    { name: "Business Referentiemodule", sub: "Vergelijkbare objecten voor uw waardering.", icon: "layers", color: "#7d6b4f", tint: "#f3ede6" },
  ],
};

export const KB: Record<string, KbAnswer> = {
  markt: {
    body: "De NVM-marktcijfers verschijnen elk kwartaal en tonen prijsontwikkeling, transacties en gemiddelde verkooptijd per regio. In Q1 2026 stegen de prijzen licht — in regio Amsterdam +8% op verkoopprijs. Gebruik de regiofilters in Marktinformatie om uw werkgebied te vergelijken.",
    sources: ["NVM Marktcijfers", "Marktinformatie"],
  },
  aanmelden: {
    body: "Meld een woning aan via Inverkoopname of Realworks: kies het objecttype, vul kenmerken, media en vraagprijs in en zet de status op 'beschikbaar' om automatisch naar Funda en de NVM-uitwisseling te publiceren.",
    sources: ["Realworks Help", "NVM Uitwisseling"],
  },
  energielabel: {
    body: "Energielabels worden bepaald met de NTA 8800-methodiek door een gecertificeerd EP-adviseur. Via de NVM Energielabel Service vraagt u labels aan tegen een voordelig ledentarief en voegt u ze direct toe aan het dossier.",
    sources: ["NVM Kennisbank", "RVO"],
  },
  juridisch: {
    body: "De modelkoopovereenkomst is in 2024 geactualiseerd, onder meer op het gebied van bedenktijd, ontbindende voorwaarden en duurzaamheid. De NVM Juridische Dienst beantwoordt uw vragen kosteloos.",
    sources: ["NVM Kennisbank", "Juridische Dienst"],
  },
  nwwi: {
    body: "Het NWWI controleert uw taxatierapport op consistentie en marktconformiteit voordat het naar de geldverstrekker gaat. U levert het rapport digitaal aan; reken op 1–2 werkdagen doorlooptijd. Alleen gecertificeerde taxateurs (VastgoedCert) kunnen valideren.",
    sources: ["NWWI", "VastgoedCert"],
  },
  nen2580: {
    body: "Meten conform NEN 2580 is verplicht voor het aanbieden van woningen via NVM. U meet de gebruiksoppervlakte (GO) en onderscheidt woonfunctie, overige inpandige ruimte en buitenruimte. Voeg een meetcertificaat toe aan het dossier.",
    sources: ["NVM Kennisbank", "NEN 2580"],
  },
  tarieven: {
    body: "NVM hanteert geen vaste tarieven; een taxateur bepaalt het tarief op basis van objecttype, doel en de tijd voor opname en rapportage. Voor een woningtaxatie met NWWI-validatie ligt het gangbare tarief tussen € 450 en € 750. Leg de offerte vooraf schriftelijk vast.",
    sources: ["NVM Kennisbank", "VastgoedCert"],
  },
  __generic: {
    body: "AskNVM doorzoekt de kennisbank, Realworks-help en marktcijfers. Stel uw vraag in gewone taal of kies een van de snelkoppelingen. Voor persoonlijk advies belt u de NVM-helpdesk.",
    sources: ["NVM Kennisbank"],
  },
};

/** Sleutelwoord → kennisbank-item, in matchvolgorde */
export const KB_KEYWORDS: Array<[string, string]> = [
  ["energielabel", "energielabel"],
  ["energie", "energielabel"],
  ["label", "energielabel"],
  ["nwwi", "nwwi"],
  ["valida", "nwwi"],
  ["nen", "nen2580"],
  ["meet", "nen2580"],
  ["tarief", "tarieven"],
  ["tarieven", "tarieven"],
  ["markt", "markt"],
  ["prijs", "markt"],
  ["trend", "markt"],
  ["regio", "markt"],
  ["indicator", "markt"],
  ["waarder", "markt"],
  ["aanmeld", "aanmelden"],
  ["inverkoop", "aanmelden"],
  ["stamkaart", "aanmelden"],
  ["realworks", "aanmelden"],
  ["juridi", "juridisch"],
  ["koopovereenkomst", "juridisch"],
  ["wijziging", "juridisch"],
  ["recht", "juridisch"],
];

export const SUGGESTIONS: Record<Role, string[]> = {
  makelaar: [
    "Hoe meld ik een woning aan in Realworks?",
    "Wat zijn de huidige markttrends in mijn regio?",
    "Hoe werkt het nieuwe energielabel?",
    "Welke juridische wijzigingen zijn van kracht?",
  ],
  taxateur: [
    "Hoe werkt de NWWI-validatie?",
    "Welke meetregels gelden volgens NEN 2580?",
    "Wat zegt de actuele NVM-marktindicator?",
    "Wat zijn de richtlijnen voor taxatietarieven?",
  ],
};

export const NOTIFICATIONS: Notification[] = [
  { title: "Q1 2026-marktcijfers beschikbaar", sub: "Nieuwe kwartaalcijfers voor uw regio", time: "10 min", dot: "#005ad2" },
  { title: "PE-herinnering: 8 punten te behalen", sub: "VastgoedCert · deadline 31 dec", time: "2 uur", dot: "#d9a400" },
  { title: "Realworks-sync voltooid", sub: "Laatste synchronisatie om 9:12", time: "vandaag", dot: "#1e8a35" },
];

export const FOOTER: FooterColumn[] = [
  { title: "Voor leden", links: ["Mijn NVM", "Applicaties", "Marktcijfers", "PE & certificering"] },
  { title: "Vereniging", links: ["Over NVM", "Lidmaatschap", "Bestuur", "Nieuws"] },
  { title: "Contact", links: ["Helpdesk", "Realworks-help", "Storingen", "Veelgestelde vragen"] },
];

/* ---------- Applicatiecatalogus (Alle apps-pagina) ---------- */

export const POPULAIR = ["Inverkoopname", "Waarderen", "Stamkaart", "Funda Desk", "Energielabel"];

export const BUSINESS_APPS: CatalogApp[] = [
  { name: "Business Prijsontwikkeling", icon: "housetrend", color: "#005ad2", tint: "#e8f0fb", desc: "Krijg snel een indicatie van de actuele waarde.", tags: ["Business"] },
  { name: "Business Concurrentiegegevens", icon: "chart", color: "#005ad2", tint: "#e8f0fb", desc: "Vergelijk jouw vestiging met andere vestigingen.", tags: ["Business"] },
  { name: "Business Marktanalyse 2.0", icon: "search", color: "#005ad2", tint: "#e8f0fb", desc: "Marktbeschrijvingen kantoren-, winkel- en bedrijfsruimte.", tags: ["Business", "Nieuw"] },
  { name: "Algemene Geografische Informatie 2.0", icon: "mappin", color: "#005ad2", tint: "#e8f0fb", desc: "Nieuw in de tool: klimaateffectkaartlagen en meer.", tags: ["Business", "Nieuw"] },
  { name: "Business Beleggingen", icon: "calcpie", color: "#005ad2", tint: "#e8f0fb", desc: "Inzicht in investeringen in commercieel vastgoed.", tags: ["Business"] },
  { name: "Business Referentiemodule", icon: "layers", color: "#005ad2", tint: "#e8f0fb", desc: "De referentietool voor commercieel vastgoed.", tags: ["Business"] },
  { name: "Business Dashboard Datakwaliteit", icon: "monitor", color: "#005ad2", tint: "#e8f0fb", desc: "Overzicht datakwaliteit NVM Business leden.", tags: ["Business"] },
  { name: "Gebouwpaspoort", icon: "file", color: "#7d6b4f", tint: "#f3ede6", desc: "Let op! Betaald abonnement is vereist.", tags: ["Business", "Betaald"] },
];

export const MEEST_GEBRUIKT: CatalogApp[] = [
  { name: "Inverkoopname", icon: "handshake", color: "#005ad2", tint: "#e8f0fb", desc: "One-stop-shop voor de beste verkoopstrategie.", tags: ["Veelgebruikt", "Wonen"] },
  { name: "Wonen Stamkaart", icon: "home", color: "#005ad2", tint: "#e8f0fb", desc: "Stamkaart is het archief van de Midas-database.", tags: ["Veelgebruikt", "Wonen"] },
  { name: "Waarderen", icon: "calcpie", color: "#d93659", tint: "#ffedf1", desc: "Ondersteunt taxateurs met modelmatige waardes.", tags: ["Veelgebruikt", "Wonen"] },
  { name: "Wonen Prijsontwikkeling", icon: "housetrend", color: "#005ad2", tint: "#e8f0fb", desc: "Krijg snel een indicatie van de actuele woningwaarde.", tags: ["Veelgebruikt", "Wonen"] },
  { name: "Aankoop-tool", icon: "handhouse", color: "#1e8a35", tint: "#e1f8e6", desc: "Bepaal de beste aankoopstrategie.", tags: ["Veelgebruikt", "Wonen"] },
  { name: "Algemene Geografische Informatie 2.0", icon: "mappin", color: "#005ad2", tint: "#e8f0fb", desc: "Kaartlagen en geografische informatie voor marktinzicht.", tags: ["Veelgebruikt", "Wonen", "Business", "AAL"] },
  { name: "Funda Desk", icon: "monitor", color: "#005ad2", tint: "#e8f0fb", desc: "Beheer toegang en instellingen voor Funda.", tags: ["Veelgebruikt", "Algemeen"], funda: true },
  { name: "Business Referentiemodule", icon: "layers", color: "#7d6b4f", tint: "#f3ede6", desc: "De referentietool voor commercieel vastgoed.", tags: ["Veelgebruikt", "Business"] },
];

export const RECENT: AppShortcut[] = [
  { name: "Inverkoopname", icon: "handshake", color: "#005ad2", tint: "#e8f0fb", seg: "Wonen" },
  { name: "Wonen Stamkaart", icon: "home", color: "#005ad2", tint: "#e8f0fb", seg: "Wonen" },
  { name: "Waarderen", icon: "calcpie", color: "#d93659", tint: "#ffedf1", seg: "Wonen" },
  { name: "Funda Desk", icon: "monitor", color: "#005ad2", tint: "#e8f0fb", seg: "Algemeen" },
  { name: "Algemene Geografische Informatie", icon: "mappin", color: "#005ad2", tint: "#e8f0fb", seg: "Wonen, Business" },
];

export const AANBEVOLEN: AppShortcut[] = [
  { name: "Wonen Marktanalyse", icon: "search", color: "#005ad2", tint: "#e8f0fb", seg: "Wonen" },
  { name: "Business Referentiemodule", icon: "layers", color: "#7d6b4f", tint: "#f3ede6", seg: "Business" },
  { name: "NVM Energielabel Service", icon: "tag", color: "#1e8a35", tint: "#e1f8e6", seg: "Wonen" },
  { name: "Collegiale doorverwijzing", icon: "share", color: "#005ad2", tint: "#e8f0fb", seg: "Wonen, Algemeen" },
  { name: "Wonen Kwartaalcijfers", icon: "chart", color: "#005ad2", tint: "#e8f0fb", seg: "Wonen" },
];

export function tagStyle(label: string): { bg: string; fg: string } {
  switch (label) {
    case "Veelgebruikt":
      return { bg: "#fff3df", fg: "#9a6a12" };
    case "AAL":
    case "Nieuw":
      return { bg: "#e1f8e6", fg: "#1e8a35" };
    case "Betaald":
      return { bg: "#f3ede6", fg: "#7d6b4f" };
    default:
      return { bg: "#e8f0fb", fg: "#005ad2" };
  }
}
