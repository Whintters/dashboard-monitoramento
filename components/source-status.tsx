"use client"

import { Satellite, Plane, RadioTower, Thermometer } from "lucide-react"
import { sourceStatusStyles } from "@/lib/status-styles"
import { useArea } from "@/components/area-provider"

const sourceIcon: Record<string, React.ComponentType<{ className?: string }>> = {
  sat: Satellite,
  drone: Plane,
  torres: RadioTower,
  sensores: Thermometer,
}

export function SourceStatus() {
  const { area } = useArea()
  return (
    <section
      aria-label="Fontes de captura de dados"
      className="flex flex-col rounded-lg border border-border bg-card"
    >
      <div className="border-b border-border px-4 py-3">
        <h2 className="text-sm font-semibold">Fontes de captura</h2>
        <p className="text-xs text-muted-foreground">Aquisição de dados brutos em campo</p>
      </div>
      <ul className="flex flex-col divide-y divide-border">
        {area.dataSources.map((source) => {
          const Icon = sourceIcon[source.id] ?? Satellite
          const status = sourceStatusStyles[source.status]
          return (
            <li key={source.id} className="flex items-center gap-3 px-4 py-3">
              <div className="flex size-8 items-center justify-center rounded-md bg-accent text-foreground">
                <Icon className="size-4" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{source.label}</p>
                <p className="truncate text-xs text-muted-foreground">{source.detail}</p>
              </div>
              <span className={`flex items-center gap-1.5 text-xs font-medium ${status.text}`}>
                <span className={`size-2 rounded-full ${status.dot}`} />
                {status.label}
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
