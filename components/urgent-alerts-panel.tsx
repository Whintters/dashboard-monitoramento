"use client"

import { Flame, TreePine, MapPin, ChevronRight, BellRing } from "lucide-react"
import { urgencyLevel, urgencyLabels, type AlertEvent } from "@/lib/monitoring-data"
import { levelStyles } from "@/lib/status-styles"
import { useArea } from "@/components/area-provider"

interface Props {
  selectedId: string
  onSelect: (id: string) => void
}

export function UrgentAlertsPanel({ selectedId, onSelect }: Props) {
  const { area } = useArea()
  const alerts = area.alerts
  const sorted = [...alerts].sort((a, b) => b.urgency - a.urgency)
  const criticalCount = alerts.filter((a) => urgencyLevel(a.urgency) === "critico").length

  return (
    <section
      aria-label="Painel de alertas urgentes"
      className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card"
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <BellRing className="size-4 text-critical" aria-hidden="true" />
          <h2 className="text-sm font-semibold">Alertas urgentes</h2>
        </div>
        <span className="rounded-full bg-critical/15 px-2 py-0.5 font-mono text-xs font-medium text-critical">
          {criticalCount} crítico{criticalCount === 1 ? "" : "s"}
        </span>
      </div>

      <ul className="flex-1 divide-y divide-border overflow-y-auto">
        {sorted.map((alert) => (
          <AlertRow
            key={alert.id}
            alert={alert}
            active={alert.id === selectedId}
            onSelect={onSelect}
          />
        ))}
      </ul>
    </section>
  )
}

function AlertRow({
  alert,
  active,
  onSelect,
}: {
  alert: AlertEvent
  active: boolean
  onSelect: (id: string) => void
}) {
  const level = urgencyLevel(alert.urgency)
  const styles = levelStyles[level]
  const Icon = alert.type === "incendio" ? Flame : TreePine

  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(alert.id)}
        aria-pressed={active}
        className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-accent/60 ${
          active ? "bg-accent" : ""
        }`}
      >
        <div className={`flex size-9 shrink-0 items-center justify-center rounded-md ${styles.bg}`}>
          <Icon className={`size-5 ${styles.text}`} aria-hidden="true" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-muted-foreground">{alert.id}</span>
            <span className={`inline-flex items-center gap-1 rounded-full ${styles.bg} px-1.5 py-0.5 text-[10px] font-medium ${styles.text}`}>
              <span className={`size-1.5 rounded-full ${styles.dot}`} />
              {urgencyLabels[level]}
            </span>
          </div>
          <p className="mt-0.5 truncate text-sm font-medium">{alert.sector}</p>
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="size-3" aria-hidden="true" />
            {alert.coords} · {alert.area} · {alert.detectedAt}
          </p>
        </div>

        <div className="flex flex-col items-end">
          <span className={`font-mono text-lg font-semibold tabular-nums ${styles.text}`}>
            {alert.urgency}
          </span>
          <span className="text-[10px] text-muted-foreground">urgência</span>
        </div>
        <ChevronRight
          className={`size-4 shrink-0 text-muted-foreground transition-transform ${active ? "translate-x-0.5 text-foreground" : ""}`}
          aria-hidden="true"
        />
      </button>
    </li>
  )
}
