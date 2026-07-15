import { useState } from "react";
import { NAV, USER } from "../../data/content";
import type { Page, Role } from "../../types";
import { Check, Chevron, Icon } from "../ui/icons";
import styles from "./Sidebar.module.css";

interface SidebarProps {
  activePage: string;
  page: Page;
  role: Role;
  mobileOpen: boolean;
  onNavigate: (page: Page, sectionId: string) => void;
  onSetRole: (role: Role) => void;
  onCloseMobile: () => void;
}

export function Sidebar({ activePage, role, mobileOpen, onNavigate, onSetRole, onCloseMobile }: SidebarProps) {
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);

  const toggleSection = (id: string) => setOpenSection((cur) => (cur === id ? null : id));

  const handleSectionClick = (id: string) => {
    setProfileOpen(false);
    if (id === "apps") {
      onNavigate("apps", "apps");
      setOpenSection(null);
    } else if (id === "overzicht") {
      onNavigate("home", "overzicht");
      setOpenSection(null);
    } else {
      toggleSection(id);
    }
  };

  const closeAll = () => {
    setOpenSection(null);
    setOpenSub(null);
    setProfileOpen(false);
    onCloseMobile();
  };

  return (
    <aside className={`${styles.side} ${mobileOpen ? styles.sideOpen : ""}`}>
      <a
        href="#"
        className={styles.logoLink}
        onClick={(e) => {
          e.preventDefault();
          onNavigate("home", "overzicht");
          closeAll();
        }}
      >
        <img src="/assets/nvm-logo.svg" alt="NVM" className={styles.logo} />
        <span className={`${styles.logoLabel} ${styles.collapsible}`}>LEDENPORTAAL</span>
      </a>

      <div className={styles.eyebrow}>MENU</div>

      <nav className={styles.nav} aria-label="Hoofdmenu">
        {NAV.map((section) => {
          const open = openSection === section.id;
          const active = activePage === section.id || open;
          return (
            <div key={section.id}>
              <button
                className={`${styles.navBtn} ${active ? styles.navBtnActive : ""}`}
                onClick={() => handleSectionClick(section.id)}
                aria-expanded={open}
              >
                <span className={styles.navIcon}>
                  <Icon name={section.icon} color={active ? "#fff" : "rgba(255,255,255,.8)"} />
                </span>
                <span className={`${styles.navLabel} ${styles.collapsible}`}>{section.label}</span>
                <span className={`${styles.navChevron} ${styles.collapsible} ${open ? styles.navChevronOpen : ""}`}>
                  <Chevron color="rgba(255,255,255,.55)" strokeWidth={2.2} />
                </span>
              </button>

              {open && (
                <div className={`${styles.subList} ${styles.collapsible}`}>
                  {section.heading && <div className={styles.subHeading}>{section.heading}</div>}
                  {section.items.map((item, i) => {
                    const subId = `${section.id}:${i}`;
                    const hasSub = !!item.sub?.length;
                    const subOpen = openSub === subId;
                    return (
                      <div key={subId}>
                        <button
                          className={styles.subLink}
                          onClick={() => {
                            if (hasSub) setOpenSub((cur) => (cur === subId ? null : subId));
                            else closeAll();
                          }}
                        >
                          <span>{item.label}</span>
                          {hasSub && (
                            <span className={`${styles.subChevron} ${subOpen ? styles.subChevronOpen : ""}`}>
                              <Chevron dir="right" size={13} color="rgba(255,255,255,.55)" strokeWidth={2.2} />
                            </span>
                          )}
                        </button>
                        {hasSub && subOpen && (
                          <div className={styles.subSubList}>
                            {item.sub!.map((label) => (
                              <button key={label} className={styles.subSubLink} onClick={closeAll}>
                                {label}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className={styles.profileWrap}>
        <button className={styles.profileBtn} onClick={() => setProfileOpen((v) => !v)} aria-expanded={profileOpen}>
          <span className={styles.avatar}>{USER.initials}</span>
          <span className={`${styles.profileMeta} ${styles.collapsible}`}>
            <span className={styles.profileName}>{USER.name}</span>
            <span className={styles.profileOffice}>{USER.office}</span>
          </span>
          <span className={`${styles.navChevron} ${styles.collapsible} ${profileOpen ? styles.navChevronOpen : ""}`}>
            <Chevron size={15} color="rgba(255,255,255,.6)" />
          </span>
        </button>

        {profileOpen && (
          <div className={styles.profileMenu}>
            <div className={styles.menuEyebrow}>ACTIEVE ROL</div>
            {(["makelaar", "taxateur"] as const).map((r) => (
              <button
                key={r}
                className={styles.menuItem}
                onClick={() => {
                  onSetRole(r);
                  setProfileOpen(false);
                }}
              >
                {r === "makelaar" ? "Makelaar" : "Taxateur"}
                {role === r && <Check />}
              </button>
            ))}
            <div className={styles.menuDivider} />
            <button className={styles.menuItem} onClick={() => setProfileOpen(false)}>
              Mijn NVM-profiel
            </button>
            <button className={`${styles.menuItem} ${styles.menuItemDanger}`} onClick={() => setProfileOpen(false)}>
              Uitloggen
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
