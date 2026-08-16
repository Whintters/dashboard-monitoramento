import type { UrgencyLevel } from "./monitoring-data"

interface LevelStyle {
  dot: string
  text: string
  bg: string
  border: string
  ring: string
  bar: string
}

export const levelStyles: Record<UrgencyLevel, LevelStyle> = {
  critico: {
    dot: "bg-critical",
    text: "text-critical",
    bg: "bg-critical/10",
    border: "border-critical/40",
    ring: "ring-critical/60",
    bar: "bg-critical",
  },
  alto: {
    dot: "bg-warning",
    text: "text-warning",
    bg: "bg-warning/10",
    border: "border-warning/40",
    ring: "ring-warning/60",
    bar: "bg-warning",
  },
  moderado: {
    dot: "bg-chart-4",
    text: "text-chart-4",
    bg: "bg-chart-4/10",
    border: "border-chart-4/40",
    ring: "ring-chart-4/60",
    bar: "bg-chart-4",
  },
  baixo: {
    dot: "bg-muted-foreground",
    text: "text-muted-foreground",
    bg: "bg-muted",
    border: "border-border",
    ring: "ring-border",
    bar: "bg-muted-foreground",
  },
}

export const sourceStatusStyles = {
  online: { label: "Online", dot: "bg-safe", text: "text-safe" },
  degradado: { label: "Degradado", dot: "bg-warning", text: "text-warning" },
  offline: { label: "Offline", dot: "bg-critical", text: "text-critical" },
} as const
