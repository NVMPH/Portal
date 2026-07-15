import { useState } from "react";
import { NOTIFICATIONS, USER } from "../../data/content";
import { greeting, longDate } from "../../lib/format";
import { CloseX } from "../ui/icons";
import styles from "./TopBar.module.css";

interface TopBarProps {
  mobileOpen: boolean;
  onToggleMobile: () => void;
  onCloseMobile: () => void;
}

export function TopBar({ mobileOpen, onToggleMobile, onCloseMobile }: TopBarProps) {
  const [bellOpen, setBellOpen] = useState(false);

  return (
    <>
      {mobileOpen && <button className={styles.scrim} aria-label="Menu sluiten" onClick={onCloseMobile} />}

      <div className={styles.mobileBar}>
        <button className={styles.hamburger} onClick={onToggleMobile} aria-label="Menu openen">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
        <img src="/assets/nvm-logo.svg" alt="NVM" className={styles.mobileLogo} />
        <span className={styles.mobileLabel}>LEDENPORTAAL</span>
      </div>

      <div className={styles.bar}>
        <div className={styles.inner}>
          <div className={styles.greetingWrap}>
            <div className={styles.greeting}>{greeting(USER.name)}</div>
            <div className={styles.date}>{longDate()}</div>
          </div>

          <div className={styles.bellWrap}>
            <button className={styles.bellBtn} onClick={() => setBellOpen(true)} aria-label={`Notificaties (${NOTIFICATIONS.length})`}>
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#3a4a5c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
              </svg>
              <span className={styles.badge}>{NOTIFICATIONS.length}</span>
            </button>
          </div>
        </div>
      </div>

      {bellOpen && (
        <div className={styles.overlay} onClick={() => setBellOpen(false)} role="presentation">
          <div className={styles.dialog} onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Notificaties">
            <div className={styles.dialogHead}>
              <span className={styles.dialogTitle}>Notificaties</span>
              <button className={styles.closeBtn} onClick={() => setBellOpen(false)} aria-label="Sluiten">
                <CloseX />
              </button>
            </div>
            {NOTIFICATIONS.map((n) => (
              <button key={n.title} className={styles.notif} onClick={() => setBellOpen(false)}>
                <span className={styles.notifDot} style={{ background: n.dot }} />
                <span className={styles.notifBody}>
                  <span className={styles.notifTitle}>{n.title}</span>
                  <span className={styles.notifSub}>{n.sub}</span>
                </span>
                <span className={styles.notifTime}>{n.time}</span>
              </button>
            ))}
            <button className={styles.allLink} onClick={() => setBellOpen(false)}>
              Alle notificaties
            </button>
          </div>
        </div>
      )}
    </>
  );
}
