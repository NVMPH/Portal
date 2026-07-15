import { useMemo, useState } from "react";
import { AANBEVOLEN, BUSINESS_APPS, MEEST_GEBRUIKT, POPULAIR, RECENT, tagStyle } from "../../data/content";
import { useStoredState } from "../../hooks/useStoredState";
import type { AppShortcut, CatalogApp } from "../../types";
import { Chevron, ExternalArrow, Icon, Sparkle, Star } from "../ui/icons";
import styles from "./AppsPage.module.css";

function matches(app: CatalogApp, q: string): boolean {
  const t = q.trim().toLowerCase();
  if (!t) return true;
  return (
    app.name.toLowerCase().includes(t) ||
    app.desc.toLowerCase().includes(t) ||
    app.tags.some((tag) => tag.toLowerCase().includes(t))
  );
}

interface AppCardProps {
  app: CatalogApp;
  isFav: boolean;
  onToggleFav: (name: string) => void;
}

function AppCard({ app, isFav, onToggleFav }: AppCardProps) {
  return (
    <div className={styles.appCard}>
      <div className={styles.appHead}>
        <div className={styles.appIcon} style={{ background: app.tint }}>
          <Icon name={app.icon} color={app.color} />
        </div>
        <div className={styles.appName}>{app.name}</div>
        <button
          className={styles.favBtn}
          onClick={() => onToggleFav(app.name)}
          aria-label={isFav ? `${app.name} verwijderen uit favorieten` : `${app.name} toevoegen aan favorieten`}
          aria-pressed={isFav}
        >
          <Star filled={isFav} color={isFav ? "#f5b400" : "#c9bdb0"} />
        </button>
      </div>
      <div className={styles.appDesc}>{app.desc}</div>
      <div className={styles.tags}>
        {app.tags.map((t) => {
          const s = tagStyle(t);
          return (
            <span key={t} className={styles.tag} style={{ background: s.bg, color: s.fg }}>
              {t}
            </span>
          );
        })}
      </div>
      {app.funda ? (
        <div className={styles.fundaActions}>
          <button className={styles.fundaBtn}>
            <ExternalArrow size={14} color="#005ad2" />
            Open Funda Desk
          </button>
          <button className={styles.fundaBtn}>
            <ExternalArrow size={14} color="#005ad2" />
            Open Funda Desk 2.0
          </button>
        </div>
      ) : (
        <div className={styles.appActions}>
          <button className={styles.openBtn}>
            Openen
            <Chevron dir="right" size={14} color="#fff" />
          </button>
          <button className={styles.infoBtn}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9a8978" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4M12 8h.01" />
            </svg>
            Info
          </button>
        </div>
      )}
    </div>
  );
}

function ShortcutPanel({ title, icon, items }: { title: string; icon: React.ReactNode; items: AppShortcut[] }) {
  return (
    <div className={styles.panel}>
      <div className={styles.panelHead}>
        {icon}
        {title}
      </div>
      <div className={styles.shortcutList}>
        {items.map((r) => (
          <button key={r.name} className={styles.shortcut}>
            <span className={styles.shortcutIcon} style={{ background: r.tint }}>
              <Icon name={r.icon} color={r.color} size={17} />
            </span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span className={styles.shortcutName}>{r.name}</span>
              <span className={styles.shortcutSeg}>{r.seg}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function AppsPage() {
  const [search, setSearch] = useState("");
  const [favs, setFavs] = useStoredState<Record<string, boolean>>("nvm_portal_favs", {
    Inverkoopname: true,
    Waarderen: true,
  });

  const toggleFav = (name: string) =>
    setFavs((prev) => {
      const next = { ...prev };
      if (next[name]) delete next[name];
      else next[name] = true;
      return next;
    });

  const business = useMemo(() => BUSINESS_APPS.filter((a) => matches(a, search)).slice(0, 8), [search]);
  const meest = useMemo(() => MEEST_GEBRUIKT.filter((a) => matches(a, search)), [search]);
  const favApps = useMemo(() => {
    const all = new Map<string, CatalogApp>();
    for (const a of [...MEEST_GEBRUIKT, ...BUSINESS_APPS]) all.set(a.name, a);
    return Object.keys(favs)
      .map((name) => all.get(name))
      .filter((a): a is CatalogApp => !!a);
  }, [favs]);

  const nothingFound = search.trim() !== "" && business.length === 0 && meest.length === 0;

  return (
    <div className={styles.page}>
      <h1 className={styles.h1}>Applicaties</h1>
      <div className={styles.intro}>Vind snel de juiste NVM-applicatie of taak.</div>

      <div className={styles.searchRow}>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#b08c7d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          className={styles.searchInput}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Zoek op app, taak of onderwerp, bijv. 'taxatie', 'funda', 'aankoop' of 'stamkaart'"
          aria-label="Zoek een applicatie"
        />
      </div>

      <div className={styles.populair}>
        <span className={styles.populairLabel}>Populair:</span>
        {POPULAIR.map((p) => (
          <button key={p} className={styles.chip} onClick={() => setSearch(p)}>
            {p}
          </button>
        ))}
      </div>

      {nothingFound && (
        <div className={styles.emptyResult}>
          Geen applicaties gevonden voor "{search.trim()}". Probeer een andere zoekterm of kies een van de populaire onderwerpen.
        </div>
      )}

      {business.length > 0 && (
        <>
          <div className={styles.sectionHead}>
            <span className={`${styles.sectionTitle} ${styles.sectionTitleBrand}`}>NVM Business</span>
            <span className={styles.voorUBadge}>Voor u</span>
          </div>
          <div className={styles.sectionSub}>
            Applicaties voor commercieel vastgoed en de zakelijke markt — vooraan gezet omdat u een zakelijke gebruiker bent.
          </div>
          <div className={styles.cardGrid}>
            {business.map((b) => (
              <AppCard key={b.name} app={b} isFav={!!favs[b.name]} onToggleFav={toggleFav} />
            ))}
          </div>
        </>
      )}

      {meest.length > 0 && (
        <>
          <div className={styles.sectionHead}>
            <span className={styles.sectionTitle}>Meest gebruikt</span>
          </div>
          <div className={styles.sectionSub}>De applicaties die NVM-leden het vaakst openen.</div>
          <div className={styles.cardGrid}>
            {meest.map((m) => (
              <AppCard key={m.name} app={m} isFav={!!favs[m.name]} onToggleFav={toggleFav} />
            ))}
          </div>
        </>
      )}

      <div className={styles.sectionHead}>
        <span className={styles.sectionTitle}>Voor jou</span>
      </div>
      <div className={styles.forYouGrid}>
        <ShortcutPanel
          title="Recent gebruikt"
          icon={
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#005ad2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </svg>
          }
          items={RECENT}
        />

        <div className={styles.panel}>
          <div className={styles.panelHead}>
            <Star filled color="#f5b400" />
            Favorieten
          </div>
          {favApps.length === 0 ? (
            <div className={styles.favEmpty}>
              <Star size={34} color="#d9cdbf" />
              <div className={styles.favEmptyText}>Je hebt nog geen favorieten. Voeg apps toe met het ster-icoon.</div>
            </div>
          ) : (
            <div className={styles.shortcutList}>
              {favApps.map((a) => (
                <button key={a.name} className={styles.shortcut}>
                  <span className={styles.shortcutIcon} style={{ background: a.tint }}>
                    <Icon name={a.icon} color={a.color} size={17} />
                  </span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span className={styles.shortcutName}>{a.name}</span>
                    <span className={styles.shortcutSeg}>{a.tags.filter((t) => t !== "Veelgebruikt").join(", ") || "Algemeen"}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <ShortcutPanel title="Aanbevolen voor jou" icon={<Sparkle size={17} />} items={AANBEVOLEN} />
      </div>
    </div>
  );
}
