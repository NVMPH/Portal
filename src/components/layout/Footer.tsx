import { FOOTER } from "../../data/content";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.brandCol}>
          <img src="/assets/nvm-logo.svg" alt="NVM" className={styles.logo} />
          <div className={styles.tagline}>De grootste beroepsvereniging voor makelaars en taxateurs in Nederland.</div>
        </div>
        {FOOTER.map((col) => (
          <div key={col.title}>
            <div className={styles.colTitle}>{col.title}</div>
            <div className={styles.links}>
              {col.links.map((label) => (
                <a key={label} href="#" onClick={(e) => e.preventDefault()} className={styles.link}>
                  {label}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className={styles.legal}>
        <div className={styles.legalInner}>© 2026 NVM · Nederlandse Vereniging van Makelaars</div>
      </div>
    </footer>
  );
}
