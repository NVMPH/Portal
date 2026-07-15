import { useState } from "react";
import { AGENDA, APP_TILES, NEWS, VOORDEEL } from "../../data/content";
import type { AgendaSource } from "../../types";
import { Chevron, ExternalArrow, Icon } from "../ui/icons";
import styles from "./mainBlocks.module.css";

export function AppLauncherBlock({ onGoApps }: { onGoApps: () => void }) {
  return (
    <div>
      <div className={styles.head}>
        <div className={styles.headTitle}>
          <Icon name="grid" color="#005ad2" />
          Applicaties
        </div>
        <button className="link-btn" onClick={onGoApps}>
          Alle apps
          <Chevron dir="right" color="#005ad2" />
        </button>
      </div>
      <div className={styles.tileGrid}>
        {APP_TILES.map((t) => (
          <button key={t.name} className={styles.tile}>
            <div className={styles.tileIcon} style={{ background: t.tint }}>
              <Icon name={t.icon} color={t.color} />
            </div>
            <div className={styles.tileBody}>
              <div className={styles.tileName}>{t.name}</div>
              <div className={styles.tileSub}>{t.sub}</div>
            </div>
            <span className={styles.tileArrow}>
              <ExternalArrow />
            </span>
          </button>
        ))}
        <button className={`${styles.tile} ${styles.tileGhost}`} onClick={onGoApps}>
          <div className={styles.tileIcon} style={{ background: "#f3ede6" }}>
            <Icon name="grid" color="#7d6b4f" size={22} />
          </div>
          <div className={styles.tileBody}>
            <div className={`${styles.tileName} ${styles.tileNameGhost}`}>Alle apps</div>
            <div className={`${styles.tileSub} ${styles.tileSubGhost}`}>Bekijk de hele catalogus</div>
          </div>
          <span className={styles.tileArrow}>
            <Chevron dir="right" size={18} color="#b3a99d" strokeWidth={2.2} />
          </span>
        </button>
      </div>
    </div>
  );
}

type AgendaFilter = "alles" | AgendaSource;

const AGENDA_TABS: Array<{ id: AgendaFilter; label: string }> = [
  { id: "alles", label: "Alles" },
  { id: "realworks", label: "Realworks" },
  { id: "nvm", label: "NVM" },
];

export function AgendaBlock() {
  const [filter, setFilter] = useState<AgendaFilter>("alles");
  const items = AGENDA.filter((a) => filter === "alles" || a.source === filter).slice(0, 3);

  return (
    <div className={styles.agendaCard}>
      <div className={styles.agendaHead}>
        <div className={styles.agendaTitle}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#005ad2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
          <span className={styles.agendaTitleText}>Agenda · vandaag</span>
          <span className={styles.sourceTag}>Realworks</span>
        </div>
        <button className="link-btn">
          Bekijk
          <Chevron dir="right" color="#005ad2" />
        </button>
      </div>

      <div className={styles.tabs} role="tablist" aria-label="Agendafilter">
        {AGENDA_TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={filter === t.id}
            className={`${styles.tab} ${filter === t.id ? styles.tabActive : ""}`}
            onClick={() => setFilter(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className={styles.agendaList}>
        {items.length === 0 && <div className={styles.agendaEmpty}>Geen afspraken in deze weergave.</div>}
        {items.map((a) => (
          <div key={`${a.start}-${a.title}-${a.sub}`} className={styles.agendaItem}>
            <div className={styles.agendaTime}>
              <div className={styles.agendaStart}>{a.start}</div>
              <div className={styles.agendaEnd}>{a.end}</div>
            </div>
            <div className={styles.agendaRule} />
            <div className={styles.agendaIcon}>
              <Icon name={a.icon} color="#005ad2" />
            </div>
            <div className={styles.agendaBody}>
              <span className={styles.agendaType}>{a.type}</span>
              <div className={styles.agendaItemTitle}>{a.title}</div>
              <div className={styles.agendaSub}>{a.sub}</div>
              <div className={styles.agendaMeta}>{a.meta}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function NewsBlock() {
  return (
    <div>
      <div className={styles.head}>
        <div className={styles.headTitle}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#005ad2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
            <path d="M18 14h-8M15 18h-5M10 6h8v4h-8z" />
          </svg>
          Nieuws &amp; actualiteiten
        </div>
        <div className={styles.headActions}>
          <div className={styles.pager}>
            <button className={styles.pagerBtn} aria-label="Vorige berichten">
              <Chevron dir="left" size={15} color="#5b5b5b" />
            </button>
            <button className={styles.pagerBtn} aria-label="Volgende berichten">
              <Chevron dir="right" size={15} color="#5b5b5b" />
            </button>
          </div>
          <button className="link-btn">
            Alle berichten
            <Chevron dir="right" color="#005ad2" />
          </button>
        </div>
      </div>
      <div className={styles.newsGrid}>
        {NEWS.map((n) => (
          <button key={n.title} className={styles.newsCard}>
            <div className={styles.newsImgWrap}>
              <img className={styles.newsImg} src={n.img} alt="" loading="lazy" />
              <span className={styles.newsCat} style={{ color: n.catColor }}>
                {n.cat}
              </span>
            </div>
            <div className={styles.newsBody}>
              <div className={styles.newsDate}>{n.date}</div>
              <div className={styles.newsTitle}>{n.title}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function VoordeelBlock() {
  return (
    <div className={styles.voordeelCard}>
      <div className={styles.head}>
        <span className={styles.voordeelTitle}>Ledenvoordeel</span>
        <button className="link-btn">
          Alle voordelen
          <Chevron dir="right" color="#005ad2" />
        </button>
      </div>
      <div className={styles.voordeelGrid}>
        {VOORDEEL.map((v) => (
          <div key={v.title} className={styles.voordeelItem}>
            <div className={styles.voordeelIcon}>
              <Icon name={v.icon} color="#005ad2" size={26} />
            </div>
            <div className={styles.voordeelBody}>
              <div className={styles.voordeelName}>{v.title}</div>
              <div className={styles.voordeelSub}>{v.sub}</div>
              <div className={styles.voordeelSave}>{v.save}</div>
              <div className={styles.voordeelLinks}>
                {v.links.map((label) => (
                  <button key={label} className={styles.voordeelLink}>
                    <Chevron dir="right" size={12} color="#005ad2" strokeWidth={2.6} />
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
