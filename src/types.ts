export type Role = "makelaar" | "taxateur";

export type Page = "home" | "apps";

export type IconName =
  | "clipboard"
  | "file"
  | "euro"
  | "tool"
  | "scale"
  | "cam"
  | "zap"
  | "truck"
  | "leaf"
  | "chart"
  | "award"
  | "monitor"
  | "tag"
  | "grid"
  | "home"
  | "upload"
  | "search"
  | "layers"
  | "handshake"
  | "handhouse"
  | "calcpie"
  | "mappin"
  | "share"
  | "housetrend"
  | "apps";

export interface NavSubItem {
  label: string;
  sub?: string[];
}

export interface NavSection {
  id: string;
  label: string;
  icon: IconName;
  heading?: string;
  items: NavSubItem[];
}

export interface AppTile {
  name: string;
  sub: string;
  icon: IconName;
  color: string;
  tint: string;
}

export type AppTag = "Veelgebruikt" | "Business" | "Wonen" | "AAL" | "Nieuw" | "Betaald" | "Algemeen";

export interface CatalogApp {
  name: string;
  desc: string;
  icon: IconName;
  color: string;
  tint: string;
  tags: AppTag[];
  funda?: boolean;
}

export interface AppShortcut {
  name: string;
  seg: string;
  icon: IconName;
  color: string;
  tint: string;
}

export interface NewsItem {
  cat: string;
  catColor: string;
  date: string;
  title: string;
  img: string;
}

export type AgendaSource = "realworks" | "nvm";

export interface AgendaItem {
  start: string;
  end: string;
  type: string;
  title: string;
  sub: string;
  meta: string;
  source: AgendaSource;
  icon: IconName;
}

export interface VoordeelItem {
  title: string;
  sub: string;
  save: string;
  icon: IconName;
  links: string[];
}

export interface PeTrack {
  name: string;
  period: string;
  done: number;
  total: number;
  /** ISO-datum */
  deadline: string;
}

export interface Performance {
  region: string;
  period: string;
  verdict: string;
  verdictSub: string;
  prijs: { val: string; note: string };
  duur: { val: string; delta: string };
  barJij: number;
  barRegio: number;
}

export interface Recommendation {
  name: string;
  sub: string;
  icon: IconName;
  color: string;
  tint: string;
}

export interface KbAnswer {
  body: string;
  sources: string[];
}

export interface Notification {
  title: string;
  sub: string;
  time: string;
  dot: string;
}

export interface FooterColumn {
  title: string;
  links: string[];
}

/** Dashboardblokken die de gebruiker kan herordenen */
export type MainBlockId = "apps" | "agenda" | "news" | "voordeel";
export type SideBlockId = "perf" | "pe" | "waarde" | "meer" | "contact";
export type BlockId = MainBlockId | SideBlockId;

export interface DashboardLayout {
  main: MainBlockId[];
  side: SideBlockId[];
}
