import type { IconName } from "../../types";

type Shape =
  | { t: "path"; d: string }
  | { t: "rect"; x: number; y: number; width: number; height: number; rx?: number }
  | { t: "circle"; cx: number; cy: number; r: number };

const REGISTRY: Record<IconName, Shape[]> = {
  clipboard: [
    { t: "rect", x: 8, y: 2, width: 8, height: 4, rx: 1 },
    { t: "path", d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" },
  ],
  file: [
    { t: "path", d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" },
    { t: "path", d: "M14 2v6h6M8 13h8M8 17h6" },
  ],
  euro: [
    { t: "path", d: "M4 10h12" },
    { t: "path", d: "M4 14h9" },
    { t: "path", d: "M18 7a7 7 0 1 0 0 10" },
  ],
  tool: [{ t: "path", d: "M14.7 6.3a4 4 0 0 0 5 5l-9 9a2.8 2.8 0 0 1-4-4z" }],
  scale: [
    { t: "path", d: "M12 3v18" },
    { t: "path", d: "M5 7h14" },
    { t: "path", d: "M5 7l-3 7h6z" },
    { t: "path", d: "M19 7l-3 7h6z" },
    { t: "path", d: "M8 21h8" },
  ],
  cam: [
    { t: "path", d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z" },
    { t: "circle", cx: 12, cy: 13, r: 3 },
  ],
  zap: [{ t: "path", d: "M13 2 3 14h9l-1 8 10-12h-9z" }],
  truck: [
    { t: "path", d: "M10 17h4V5H2v12h3" },
    { t: "path", d: "M14 8h4l4 4v5h-3" },
    { t: "circle", cx: 7.5, cy: 17.5, r: 2 },
    { t: "circle", cx: 17.5, cy: 17.5, r: 2 },
  ],
  leaf: [
    { t: "path", d: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" },
    { t: "path", d: "M2 21c0-3 1.85-5.36 5.08-6" },
  ],
  chart: [
    { t: "path", d: "M3 3v18h18" },
    { t: "path", d: "M7 16v-4" },
    { t: "path", d: "M12 16V8" },
    { t: "path", d: "M17 16v-7" },
  ],
  award: [
    { t: "circle", cx: 12, cy: 8, r: 6 },
    { t: "path", d: "M15.5 13.5 17 22l-5-3-5 3 1.5-8.5" },
  ],
  monitor: [
    { t: "rect", x: 2, y: 3, width: 20, height: 14, rx: 2 },
    { t: "path", d: "M8 21h8M12 17v4" },
  ],
  tag: [
    {
      t: "path",
      d: "M12.6 2.6 21 11a2 2 0 0 1 0 2.8l-7.2 7.2a2 2 0 0 1-2.8 0L2.6 12.6A2 2 0 0 1 2 11.2V4a2 2 0 0 1 2-2h7.2a2 2 0 0 1 1.4.6z",
    },
    { t: "circle", cx: 7, cy: 7, r: 1.2 },
  ],
  grid: [
    { t: "rect", x: 3, y: 3, width: 7, height: 7, rx: 1.5 },
    { t: "rect", x: 14, y: 3, width: 7, height: 7, rx: 1.5 },
    { t: "rect", x: 3, y: 14, width: 7, height: 7, rx: 1.5 },
    { t: "rect", x: 14, y: 14, width: 7, height: 7, rx: 1.5 },
  ],
  apps: [
    { t: "rect", x: 3, y: 3, width: 7, height: 7, rx: 1.5 },
    { t: "rect", x: 14, y: 3, width: 7, height: 7, rx: 1.5 },
    { t: "rect", x: 3, y: 14, width: 7, height: 7, rx: 1.5 },
    { t: "rect", x: 14, y: 14, width: 7, height: 7, rx: 1.5 },
  ],
  home: [
    { t: "path", d: "m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" },
    { t: "path", d: "M9 22V12h6v10" },
  ],
  upload: [
    { t: "path", d: "M4 14.9A5 5 0 0 1 7 6a6 6 0 0 1 11.5 1.5A4.5 4.5 0 0 1 18 16" },
    { t: "path", d: "M12 12v9M8 15l4-3 4 3" },
  ],
  search: [
    { t: "circle", cx: 11, cy: 11, r: 7 },
    { t: "path", d: "m21 21-4.3-4.3" },
  ],
  layers: [
    { t: "path", d: "m12 2 9 5-9 5-9-5z" },
    { t: "path", d: "m3 12 9 5 9-5" },
    { t: "path", d: "m3 17 9 5 9-5" },
  ],
  handshake: [
    { t: "path", d: "m11 17 2 2a1 1 0 1 0 3-3" },
    {
      t: "path",
      d: "m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",
    },
    { t: "path", d: "m21 3 1 11h-2" },
    { t: "path", d: "M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" },
    { t: "path", d: "M3 4h8" },
  ],
  handhouse: [
    { t: "path", d: "m8 9.2 4-3 4 3" },
    { t: "path", d: "M9 9V14h6V9" },
    { t: "path", d: "M11.3 14v-2.4h1.4V14" },
    { t: "path", d: "M3 17.2c1-.8 2.2-.6 2.9.3l.8 1c.4.5 1 .8 1.6.8h6.2a1.5 1.5 0 0 0 0-3H11" },
    { t: "path", d: "M3 17.2V21" },
  ],
  calcpie: [
    { t: "rect", x: 4, y: 3, width: 9, height: 18, rx: 1.6 },
    { t: "path", d: "M6.4 6.4h4.2" },
    { t: "path", d: "M6.6 11h.01M9 11h.01M6.6 14h.01M9 14h.01M6.6 17h.01M9 17h.01" },
    { t: "circle", cx: 17.2, cy: 16, r: 4.3 },
    { t: "path", d: "M17.2 16V11.7" },
    { t: "path", d: "M17.2 16 21 17.3" },
  ],
  mappin: [
    { t: "path", d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" },
    { t: "circle", cx: 12, cy: 10, r: 3 },
  ],
  share: [
    { t: "circle", cx: 18, cy: 5, r: 3 },
    { t: "circle", cx: 6, cy: 12, r: 3 },
    { t: "circle", cx: 18, cy: 19, r: 3 },
    { t: "path", d: "m8.6 13.5 6.8 4M15.4 6.5 8.6 10.5" },
  ],
  housetrend: [
    { t: "path", d: "m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" },
    { t: "path", d: "m8 15.5 2.5-2.5 2 2L16 12" },
    { t: "path", d: "M16 15v-3h-3" },
  ],
};

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export function Icon({ name, size = 20, color = "currentColor", strokeWidth = 2 }: IconProps) {
  const shapes = REGISTRY[name] ?? REGISTRY.file;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shapes.map((s, i) => {
        if (s.t === "path") return <path key={i} d={s.d} />;
        if (s.t === "rect") return <rect key={i} x={s.x} y={s.y} width={s.width} height={s.height} rx={s.rx} />;
        return <circle key={i} cx={s.cx} cy={s.cy} r={s.r} />;
      })}
    </svg>
  );
}

/** Losse UI-glyphs die geen deel uitmaken van het app-icoonregister */
export function Chevron({
  dir = "down",
  size = 14,
  color = "currentColor",
  strokeWidth = 2.4,
}: {
  dir?: "down" | "right" | "left" | "up";
  size?: number;
  color?: string;
  strokeWidth?: number;
}) {
  const d = dir === "down" ? "m6 9 6 6 6-6" : dir === "up" ? "m18 15-6-6-6 6" : dir === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

export function Sparkle({ size = 18, color = "#005ad2" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M9.94 14.34 12 21l2.06-6.66L21 12l-6.94-2.34L12 3 9.94 9.66 3 12z" />
    </svg>
  );
}

export function Star({ size = 17, filled = false, color = "#c9bdb0" }: { size?: number; filled?: boolean; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? color : "none"}
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
    </svg>
  );
}

export function ExternalArrow({ size = 18, color = "#b3a99d" }: { size?: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}

export function CloseX({ size = 14, color = "#7a7167", strokeWidth = 2.4 }: { size?: number; color?: string; strokeWidth?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function Check({ size = 16, color = "#005ad2", strokeWidth = 2.6 }: { size?: number; color?: string; strokeWidth?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
