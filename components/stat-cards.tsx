"use client"

import { AlertTriangle, Flame, TreePine, Radar } from "lucide-react"
import { urgencyLevel } from "@/lib/monitoring-data"
import { useArea } from "@/components/area-provider"

export function StatCards() {
  const { area } = useArea()
  const alerts = area.alerts
  const critical = alerts.filter((a) => urgencyLevel(a.urgency) === "critico").length
  const fires = alerts.filter((a) => a.type === "incendio").length
  const deforestation = alerts.filter((a) => a.type === "desmatamento").length
  const affected = alerts
    .reduce((sum, a) => sum + Number.parseFloat(a.area.replace(",", ".")), 0)
    .toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })

  const stats = [
    {
      label: "Alertas críticos",
      value: String(critical),
      hint: "Requerem ação imediata",
      icon: AlertTriangle,
      accent: "text-critical",
      accentBg: "bg-critical/10 ring-critical/25",
    },
    {
      label: "Focos de incêndio",
      value: String(fires),
      hint: "Em monitoramento ativo",
      icon: Flame,
      accent: "text-warning",
      accentBg: "bg-warning/10 ring-warning/25",
    },
    {
      label: "Desmatamento",
      value: String(deforestation),
      hint: "Supressões detectadas",
      icon: TreePine,
      accent: "text-primary",
      accentBg: "bg-primary/10 ring-primary/25",
    },
    {
      label: "Área afetada",
      value: `${affected} ha`,
      hint: "Somatório das ocorrências",
      icon: Radar,
      accent: "text-chart-4",
      accentBg: "bg-chart-4/10 ring-chart-4/25",
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((s) => (
        <div
          key={s.label}
          className="flex items-start justify-between rounded-lg border border-border bg-card p-4"
        >
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">{s.label}</span>
            <span className="font-mono text-2xl font-semibold tabular-nums">{s.value}</span>
            <span className="text-xs text-muted-foreground">{s.hint}</span>
          </div>
          <div className={`flex size-9 items-center justify-center rounded-md ring-1 ${s.accentBg}`}>
            <s.icon className={`size-5 ${s.accent}`} aria-hidden="true" />
          </div>
        </div>
      ))}
    </div>
  )
}
