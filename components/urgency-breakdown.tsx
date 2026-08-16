"use client"

import { Flame, TreePine, Satellite, Radio, Gauge } from "lucide-react"
import { urgencyLevel, urgencyLabels } from "@/lib/monitoring-data"
import { levelStyles } from "@/lib/status-styles"
import { useArea } from "@/components/area-provider"

export function UrgencyBreakdown({ selectedId }: { selectedId: string }) {
  const { area } = useArea()
  const alerts = area.alerts
  const alert = alerts.find((a) => a.id === selectedId) ?? alerts[0]
  const level = urgencyLevel(alert.urgency)
  const styles = levelStyles[level]
  const Icon = alert.type === "incendio" ? Flame : TreePine
  const typeLabel = alert.type === "incendio" ? "Incêndio" : "Desmatamento"

  return (
    <section
      aria-label="Motor de classificação de urgência"
      className="flex flex-col rounded-lg border border-border bg-card"
    >
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <Gauge className="size-4 text-primary" aria-hidden="true" />
        <h2 className="text-sm font-semibold">Motor de urgência</h2>
      </div>

      <div className="flex flex-col gap-4 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className={`flex size-9 items-center justify-center rounded-md ${styles.bg}`}>
              <Icon className={`size-5 ${styles.text}`} aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-medium">{typeLabel}</p>
              <p className="font-mono text-xs text-muted-foreground">{alert.id}</p>
            </div>
          </div>
          <div className="text-right">
            <p className={`font-mono text-3xl font-semibold leading-none tabular-nums ${styles.text}`}>
              {alert.urgency}
            </p>
            <p className={`text-xs font-medium ${styles.text}`}>{urgencyLabels[level]}</p>
          </div>
        </div>

        {/* Consolidated pipeline scores */}
        <div className="grid grid-cols-2 gap-3">
          <ScorePill
            icon={Satellite}
            label="Score de imagem"
            value={alert.imageScore}
          />
          <ScorePill icon={Radio} label="Score de sensor" value={alert.sensorScore} />
        </div>

        {/* Contextual factors */}
        <div className="flex flex-col gap-2.5">
          <p className="text-xs font-medium text-muted-foreground">
            Fatores contextuais {alert.type === "incendio" ? "(inclui propagação)" : ""}
          </p>
          {alert.factors.map((f) => (
            <div key={f.label} className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{f.label}</span>
                <span className="font-mono tabular-nums">{f.value}</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full rounded-full ${styles.bar}`}
                  style={{ width: `${f.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ScorePill({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: number
}) {
  return (
    <div className="rounded-md border border-border bg-secondary/40 p-3">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Icon className="size-3.5" aria-hidden="true" />
        {label}
      </div>
      <p className="mt-1 font-mono text-xl font-semibold tabular-nums">{value}</p>
    </div>
  )
}
