import { useDashboardLayout, type DashboardLayoutApi } from "../../hooks/useDashboardLayout";
import type { BlockId, Role } from "../../types";
import { Check } from "../ui/icons";
import styles from "./Dashboard.module.css";
import { AgendaBlock, AppLauncherBlock, NewsBlock, VoordeelBlock } from "./MainBlocks";
import { ContactBlock, MeerWaardeBlock, PeBlock, PerfBlock, WaardeBlock } from "./SideBlocks";

interface DashboardBlockProps {
  id: BlockId;
  layout: DashboardLayoutApi;
  children: React.ReactNode;
}

/** Wrapper die een dashboardblok versleepbaar maakt in bewerkmodus. */
function DashboardBlock({ id, layout, children }: DashboardBlockProps) {
  const dragging = layout.dragId === id;
  return (
    <div
      className={`${styles.block} ${layout.editMode ? styles.blockEdit : ""} ${dragging ? styles.blockDragging : ""}`}
      style={{ order: layout.orderOf(id) }}
      {...layout.dragProps(id)}
    >
      {layout.editMode && (
        <div className={styles.dragBadge}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="6" r="1" />
            <circle cx="9" cy="12" r="1" />
            <circle cx="9" cy="18" r="1" />
            <circle cx="15" cy="6" r="1" />
            <circle cx="15" cy="12" r="1" />
            <circle cx="15" cy="18" r="1" />
          </svg>
          SLEEP
        </div>
      )}
      {children}
    </div>
  );
}

interface DashboardProps {
  role: Role;
  onGoApps: () => void;
}

export function Dashboard({ role, onGoApps }: DashboardProps) {
  const layout = useDashboardLayout();

  return (
    <div className={styles.body}>
      <div className={styles.toolbar}>
        {layout.editMode && (
          <span className={styles.editHint}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#005ad2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20" />
            </svg>
            Sleep de blokken naar de gewenste plek. Je indeling wordt automatisch bewaard.
          </span>
        )}
        <div className={styles.toolbarActions}>
          {layout.editMode && (
            <button className={styles.resetBtn} onClick={layout.resetLayout}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7a7167" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5" />
              </svg>
              Herstel standaard
            </button>
          )}
          <button className={`pill-btn ${layout.editMode ? "pill-btn--solid" : ""}`} onClick={layout.toggleEdit}>
            {layout.editMode ? (
              <Check color="#fff" />
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#005ad2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z" />
              </svg>
            )}
            {layout.editMode ? "Klaar met indelen" : "Dashboard aanpassen"}
          </button>
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.mainCol}>
          <DashboardBlock id="apps" layout={layout}>
            <AppLauncherBlock onGoApps={onGoApps} />
          </DashboardBlock>
          <DashboardBlock id="agenda" layout={layout}>
            <AgendaBlock />
          </DashboardBlock>
          <DashboardBlock id="news" layout={layout}>
            <NewsBlock />
          </DashboardBlock>
          <DashboardBlock id="voordeel" layout={layout}>
            <VoordeelBlock />
          </DashboardBlock>
        </div>
        <div className={styles.sideCol}>
          <DashboardBlock id="perf" layout={layout}>
            <PerfBlock />
          </DashboardBlock>
          <DashboardBlock id="pe" layout={layout}>
            <PeBlock />
          </DashboardBlock>
          <DashboardBlock id="waarde" layout={layout}>
            <WaardeBlock />
          </DashboardBlock>
          <DashboardBlock id="meer" layout={layout}>
            <MeerWaardeBlock role={role} />
          </DashboardBlock>
          <DashboardBlock id="contact" layout={layout}>
            <ContactBlock />
          </DashboardBlock>
        </div>
      </div>
    </div>
  );
}
