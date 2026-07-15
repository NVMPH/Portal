import { KB, KB_KEYWORDS } from "../data/content";
import type { KbAnswer, PeTrack } from "../types";

const DAGEN = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];
const MAANDEN = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
const MAANDEN_KORT = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];

export function greeting(name: string, now = new Date()): string {
  const h = now.getHours();
  const g = h < 6 ? "Goedenacht" : h < 12 ? "Goedemorgen" : h < 18 ? "Goedemiddag" : "Goedenavond";
  return `${g}, ${name}`;
}

export function longDate(now = new Date()): string {
  return `${DAGEN[now.getDay()]} ${now.getDate()} ${MAANDEN[now.getMonth()]} ${now.getFullYear()}`;
}

export function matchKb(question: string): KbAnswer {
  const t = question.toLowerCase();
  for (const [needle, key] of KB_KEYWORDS) {
    if (t.includes(needle)) return KB[key];
  }
  return KB.__generic;
}

export interface PeView {
  name: string;
  scoreDone: string;
  scoreTotal: string;
  pct: number;
  barColor: string;
  leftLabel: string;
  leftColor: string;
  deadlineLabel: string;
  daysLabel: string;
  badgeBg: string;
  badgeFg: string;
}

export function derivePe(tracks: PeTrack[], now = new Date()): PeView[] {
  return tracks.map((p) => {
    const left = p.total - p.done;
    const pct = Math.round((p.done / p.total) * 100);
    const dl = new Date(p.deadline);
    const days = Math.max(0, Math.round((dl.getTime() - now.getTime()) / 86_400_000));
    const done = left === 0;
    let badgeBg = "#eef4fd";
    let badgeFg = "#005ad2";
    if (days <= 30) {
      badgeBg = "#ffedf1";
      badgeFg = "#c5294a";
    } else if (days <= 90) {
      badgeBg = "#fff3df";
      badgeFg = "#9a6a12";
    }
    return {
      name: p.name,
      scoreDone: String(p.done),
      scoreTotal: `/ ${p.total} punten`,
      pct,
      barColor: done ? "#1e8a35" : "#005ad2",
      leftLabel: done ? "Compleet" : `${left} punten te gaan`,
      leftColor: done ? "#1e8a35" : "#7a7167",
      deadlineLabel: `vóór ${dl.getDate()} ${MAANDEN_KORT[dl.getMonth()]} ${dl.getFullYear()}`,
      daysLabel: done ? "Behaald" : `nog ${days} dagen`,
      badgeBg,
      badgeFg,
    };
  });
}
