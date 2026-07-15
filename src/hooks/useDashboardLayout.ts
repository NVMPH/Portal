import { useCallback, useState } from "react";
import type { BlockId, DashboardLayout, MainBlockId, SideBlockId } from "../types";
import { useStoredState } from "./useStoredState";

const MAIN_BLOCKS: MainBlockId[] = ["apps", "agenda", "news", "voordeel"];
const SIDE_BLOCKS: SideBlockId[] = ["perf", "pe", "waarde", "meer", "contact"];

const COLUMN_OF: Record<BlockId, "main" | "side"> = {
  apps: "main",
  agenda: "main",
  news: "main",
  voordeel: "main",
  perf: "side",
  pe: "side",
  waarde: "side",
  meer: "side",
  contact: "side",
};

/** Herstelt een (mogelijk corrupte) opgeslagen indeling naar een complete, geldige indeling. */
function sanitize(saved: Partial<DashboardLayout> | null | undefined): DashboardLayout {
  const clean = <T extends BlockId>(known: T[], arr: unknown): T[] => {
    const kept = Array.isArray(arr) ? (arr.filter((id) => (known as string[]).includes(id as string)) as T[]) : [];
    for (const id of known) if (!kept.includes(id)) kept.push(id);
    return kept;
  };
  return {
    main: clean(MAIN_BLOCKS, saved?.main),
    side: clean(SIDE_BLOCKS, saved?.side),
  };
}

export interface DashboardLayoutApi {
  editMode: boolean;
  toggleEdit: () => void;
  resetLayout: () => void;
  dragId: BlockId | null;
  /** CSS-order van een blok binnen zijn kolom */
  orderOf: (id: BlockId) => number;
  dragProps: (id: BlockId) => {
    draggable: boolean;
    onDragStart: (e: React.DragEvent) => void;
    onDragOver: (e: React.DragEvent) => void;
    onDrop: (e: React.DragEvent) => void;
    onDragEnd: () => void;
    onClickCapture: (e: React.MouseEvent) => void;
  };
}

export function useDashboardLayout(): DashboardLayoutApi {
  const [layout, setLayout] = useStoredState<DashboardLayout>("nvm_portal_layout", sanitize(null));
  const [editMode, setEditMode] = useState(false);
  const [dragId, setDragId] = useState<BlockId | null>(null);

  const safeLayout = sanitize(layout);

  const moveBlock = useCallback(
    (drag: BlockId, over: BlockId) => {
      if (drag === over) return;
      const col = COLUMN_OF[over];
      if (COLUMN_OF[drag] !== col) return;
      setLayout((prev) => {
        const base = sanitize(prev);
        const arr = [...base[col]] as BlockId[];
        const from = arr.indexOf(drag);
        const to = arr.indexOf(over);
        if (from < 0 || to < 0 || from === to) return base;
        arr.splice(from, 1);
        arr.splice(to, 0, drag);
        return { ...base, [col]: arr };
      });
    },
    [setLayout],
  );

  const orderOf = useCallback(
    (id: BlockId) => {
      const col = COLUMN_OF[id];
      return (safeLayout[col] as BlockId[]).indexOf(id);
    },
    [safeLayout],
  );

  const dragProps: DashboardLayoutApi["dragProps"] = useCallback(
    (id) => ({
      draggable: editMode,
      onDragStart: (e) => {
        if (!editMode) {
          e.preventDefault();
          return;
        }
        try {
          e.dataTransfer.effectAllowed = "move";
          e.dataTransfer.setData("text/plain", id);
        } catch {
          /* ignore */
        }
        setDragId(id);
      },
      onDragOver: (e) => {
        if (!editMode || dragId == null) return;
        e.preventDefault();
        moveBlock(dragId, id);
      },
      onDrop: (e) => {
        if (!editMode) return;
        e.preventDefault();
        setDragId(null);
      },
      onDragEnd: () => setDragId(null),
      onClickCapture: (e) => {
        if (editMode) {
          e.preventDefault();
          e.stopPropagation();
        }
      },
    }),
    [editMode, dragId, moveBlock],
  );

  return {
    editMode,
    toggleEdit: () => {
      setEditMode((v) => !v);
      setDragId(null);
    },
    resetLayout: () => {
      setLayout(sanitize(null));
      setDragId(null);
    },
    dragId,
    orderOf,
    dragProps,
  };
}
