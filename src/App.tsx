import { useState } from "react";
import { AppsPage } from "./components/apps/AppsPage";
import { AskNvm } from "./components/ask/AskNvm";
import { Dashboard } from "./components/dashboard/Dashboard";
import { Footer } from "./components/layout/Footer";
import { Sidebar } from "./components/layout/Sidebar";
import { TopBar } from "./components/layout/TopBar";
import { useStoredState } from "./hooks/useStoredState";
import type { Page, Role } from "./types";
import styles from "./App.module.css";

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [activeSection, setActiveSection] = useState("overzicht");
  const [role, setRole] = useStoredState<Role>("nvm_portal_role", "makelaar");
  const [mobileNav, setMobileNav] = useState(false);

  const navigate = (nextPage: Page, sectionId: string) => {
    setPage(nextPage);
    setActiveSection(sectionId);
    setMobileNav(false);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className={styles.portal}>
      <Sidebar
        activePage={activeSection}
        page={page}
        role={role}
        mobileOpen={mobileNav}
        onNavigate={navigate}
        onSetRole={setRole}
        onCloseMobile={() => setMobileNav(false)}
      />
      <div className={styles.main}>
        <TopBar mobileOpen={mobileNav} onToggleMobile={() => setMobileNav((v) => !v)} onCloseMobile={() => setMobileNav(false)} />
        {page === "home" ? (
          <>
            <AskNvm role={role} />
            <Dashboard role={role} onGoApps={() => navigate("apps", "apps")} />
          </>
        ) : (
          <AppsPage />
        )}
        <Footer />
      </div>
    </div>
  );
}
