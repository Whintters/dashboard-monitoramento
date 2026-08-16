"use client"

import Image from "next/image"
import { Flame, TreePine, Layers } from "lucide-react"
import { urgencyLevel, type AlertEvent } from "@/lib/monitoring-data"
import { levelStyles } from "@/lib/status-styles"
import { useArea } from "@/components/area-provider"

interface Props {
  selectedId: string
  onSelect: (id: string) => void
}

export function DetectionMap({ selectedId, onSelect }: Props) {
  const { area } = useArea()
  return (
    <section
      aria-label="Mapa de detecção"
      className="overflow-hidden rounded-lg border border-border bg-card"
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <Layers className="size-4 text-primary" aria-hidden="true" />
          <h2 className="text-sm font-semibold">Mapa de detecção — cobertura ao vivo</h2>
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Flame className="size-3.5 text-warning" aria-hidden="true" /> Incêndio
          </span>
          <span className="flex items-center gap-1.5">
            <TreePine className="size-3.5 text-primary" aria-hidden="true" /> Desmatamento
          </span>
        </div>
      </div>

      <div className="relative aspect-[16/10] w-full">
        <Image
          key={area.mapImage}
          src={area.mapImage || "/placeholder.svg"}
          alt={area.mapAlt}
          fill
          className="object-cover opacity-80"
          priority
        />
        <div className="absolute inset-0 bg-background/25" />

        {/* subtle grid overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, oklch(0.94 0.006 150 / 0.15) 1px, transparent 1px), linear-gradient(to bottom, oklch(0.94 0.006 150 / 0.15) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {area.alerts.map((alert) => (
          <MapMarker
            key={alert.id}
            alert={alert}
            active={alert.id === selectedId}
            onSelect={onSelect}
          />
        ))}

        <div className="absolute bottom-3 left-3 rounded-md bg-background/70 px-2.5 py-1.5 font-mono text-[10px] text-muted-foreground backdrop-blur">
          {area.mapCaption}
        </div>
      </div>
    </section>
  )
}

function MapMarker({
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
  const isUrgent = level === "critico" || level === "alto"

  return (
    <button
      type="button"
      onClick={() => onSelect(alert.id)}
      aria-label={`${alert.id} — ${alert.sector}, urgência ${alert.urgency}`}
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${alert.x}%`, top: `${alert.y}%` }}
    >
      {isUrgent && (
        <span
          className={`absolute inset-0 -z-10 m-auto size-9 animate-ping rounded-full ${styles.bar} opacity-30`}
        />
      )}
      <span
        className={`flex size-8 items-center justify-center rounded-full border ${styles.border} ${styles.bg} backdrop-blur transition-transform ${
          active ? `scale-125 ring-2 ${styles.ring}` : "hover:scale-110"
        }`}
      >
        <Icon className={`size-4 ${styles.text}`} aria-hidden="true" />
      </span>
      {active && (
        <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-background/90 px-1.5 py-0.5 font-mono text-[10px] backdrop-blur">
          {alert.id} · {alert.urgency}
        </span>
      )}
    </button>
  )
}
