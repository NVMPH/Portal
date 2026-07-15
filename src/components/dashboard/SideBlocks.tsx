import { MEER_WAARDE, PERFORMANCE, PE_TRACKS } from "../../data/content";
import { derivePe } from "../../lib/format";
import type { Role } from "../../types";
import { Chevron, ExternalArrow, Icon } from "../ui/icons";
import styles from "./sideBlocks.module.css";

export function PerfBlock() {
  const p = PERFORMANCE;
  return (
    <div className="card">
      <div className={styles.head}>
        <div>
          <div className={styles.title}>Jouw prestaties</div>
          <div className={styles.subTitle}>{p.region}</div>
        </div>
        <span className={styles.periodTag}>{p.period}</span>
      </div>

      <div className={styles.verdict}>
        <span className={styles.verdictIcon}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 17h6v-6M22 17 13.5 8.5l-5 5L2 7" />
          </svg>
        </span>
        <div>
          <div className={styles.verdictTitle}>{p.verdict}</div>
          <div className={styles.verdictSub}>{p.verdictSub}</div>
        </div>
      </div>

      <div className={styles.statGrid}>
        <div className={styles.stat}>
          <div className={styles.statLabel}>VERKOOPPRIJS</div>
          <div className={styles.statValue} style={{ color: "#1e8a35" }}>
            <Chevron dir="up" size={15} color="#1e8a35" strokeWidth={3} />
            {p.prijs.val}
          </div>
          <div className={styles.statNote}>{p.prijs.note}</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statLabel}>VERKOOPDUUR</div>
          <div className={styles.statValue} style={{ color: "#0a1f33" }}>
            {p.duur.val}
          </div>
          <div className={styles.statDelta}>
            <Chevron size={12} color="#1e8a35" strokeWidth={3} />
            {p.duur.delta}
          </div>
        </div>
      </div>

      <div className={styles.barSection}>
        <div className={styles.barLabels}>
          <span>Jouw kantoor</span>
          <span style={{ color: "#9a8978" }}>vs. regio</span>
        </div>
        <div className={styles.barTrack}>
          <div className={styles.barFill} style={{ width: `${p.barJij}%` }} />
          <div className={styles.barMarker} style={{ left: `${p.barRegio}%` }} />
        </div>
      </div>

      <button className={`pill-btn ${styles.fullBtn}`}>
        Bekijk prestaties
        <Chevron dir="right" color="#005ad2" />
      </button>
    </div>
  );
}

export function PeBlock() {
  const tracks = derivePe(PE_TRACKS);
  return (
    <div className="card">
      <div className={styles.head}>
        <div className={styles.titleRow}>
          <Icon name="award" color="#005ad2" size={18} />
          <span className={styles.title}>PE &amp; certificering</span>
        </div>
        <button className="link-btn">Meer ›</button>
      </div>

      <div className={styles.peList}>
        {tracks.map((t) => (
          <div key={t.name} className={styles.peItem}>
            <div className={styles.peHead}>
              <span className={styles.peName}>{t.name}</span>
              <span className={styles.peDays} style={{ background: t.badgeBg, color: t.badgeFg }}>
                {t.daysLabel}
              </span>
            </div>
            <div className={styles.peScore}>
              <span className={styles.peDone}>{t.scoreDone}</span>
              <span className={styles.peTotal}>{t.scoreTotal}</span>
            </div>
            <div className={styles.peBar}>
              <div className={styles.peBarFill} style={{ width: `${t.pct}%`, background: t.barColor }} />
            </div>
            <div className={styles.peFoot}>
              <span className={styles.peLeft} style={{ color: t.leftColor }}>
                {t.leftLabel}
              </span>
              <span className={styles.peDeadline}>{t.deadlineLabel}</span>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.peRecommend}>
        <span className={styles.peRecBadge}>AANBEVOLEN</span>
        <div className={styles.peRecRow}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#005ad2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: 1 }}>
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
          <div>
            <div className={styles.peRecTitle}>PE-cursus Ethiek bij AVV</div>
            <div className={styles.peRecSub}>Goed voor 4 PE-punten · behaal je verplichte punten op tijd.</div>
          </div>
        </div>
        <button className={styles.peRecBtn}>
          Boek bij AVV
          <ExternalArrow size={13} color="#fff" />
        </button>
        <button className={styles.peRecLink}>Bekijk alle PE-cursussen ›</button>
      </div>
    </div>
  );
}

export function WaardeBlock() {
  const pct = 82;
  return (
    <div className="card">
      <div className={styles.head} style={{ marginBottom: 13 }}>
        <span className={styles.title}>Jouw NVM Waarde</span>
        <button className="link-btn">Overzicht ›</button>
      </div>

      <div className={styles.waardeHero}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className={styles.waardeHeroLabel}>Gemiddelde prestatie in jouw regio</div>
          <div className={styles.waardeHeroValue}>Boven</div>
          <div className={styles.waardeHeroSub}>Je scoort sterker dan vergelijkbare kantoren.</div>
        </div>
        <div className={styles.donut} style={{ background: `conic-gradient(#005ad2 ${pct}%, #cfe0f7 0)` }} role="img" aria-label={`${pct} procent`}>
          <div className={styles.donutInner}>{pct}%</div>
        </div>
      </div>

      <div className={styles.waardeStats}>
        <div className={styles.waardeStat}>
          <div className={styles.waardeStatLabel}>
            Tools gebruikt
            <br />
            deze maand
          </div>
          <div className={styles.waardeStatValue}>12</div>
        </div>
        <div className={styles.waardeStat}>
          <div className={styles.waardeStatLabel}>
            Juridische vragen
            <br />
            beantwoord
          </div>
          <div className={styles.waardeStatValue}>3</div>
        </div>
      </div>
    </div>
  );
}

export function MeerWaardeBlock({ role }: { role: Role }) {
  return (
    <div className="card">
      <div className={styles.titleRow}>
        <span className={styles.title}>Meer waarde uit NVM</span>
        <span className={styles.recBadge}>Aanbevolen</span>
      </div>
      <div className={styles.recSub}>Op basis van je gebruik lijken deze tools interessant.</div>
      <div className={styles.recList}>
        {MEER_WAARDE[role].map((m) => (
          <button key={m.name} className={styles.recItem}>
            <div className={styles.recIcon} style={{ background: m.tint }}>
              <Icon name={m.icon} color={m.color} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className={styles.recName}>{m.name}</div>
              <div className={styles.recDesc}>{m.sub}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function ContactBlock() {
  return (
    <div className={styles.contactCard}>
      <div className={styles.contactEyebrow}>PERSOONLIJK CONTACT</div>
      <div className={styles.contactTitle}>Even sparren? Team NVM staat voor u klaar</div>
      <div className={styles.contactBody}>
        Vraag, idee of even overleggen? Onze ledenadviseurs denken met u mee — geen keuzemenu's, gewoon een mens aan de lijn.
      </div>

      <div className={styles.advisors}>
        <div className={styles.avatarStack}>
          <span className={styles.avatar} style={{ background: "#f5a623" }}>
            JV
          </span>
          <span className={styles.avatar} style={{ background: "#1e8a35" }}>
            Rd
          </span>
          <span className={styles.avatar} style={{ background: "#005ad2" }}>
            +5
          </span>
        </div>
        <div className={styles.advisorMeta}>
          <div className={styles.advisorTitle}>Jouw ledenadviseurs</div>
          <div className={styles.advisorStatus}>
            <span className={styles.statusDot} />
            nu bereikbaar · ma–vr 8:30–17:30
          </div>
        </div>
      </div>

      <div className={styles.contactActions}>
        <button className="pill-btn pill-btn--solid">
          Plan een gesprek
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
        <button className="pill-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#005ad2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          Bel ons
        </button>
      </div>
    </div>
  );
}
