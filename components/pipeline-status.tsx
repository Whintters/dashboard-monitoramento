"use client"

import { Satellite, Radio, GitMerge, Check, Loader } from "lucide-react"
import { type Pipeline } from "@/lib/monitoring-data"
import { useArea } from "@/components/area-provider"

const kindIcon = {
  imagem: Satellite,
  sensor: Radio,
  fusao: GitMerge,
}

export function PipelineStatus() {
  const { area } = useArea()
  return (
    <section
      aria-label="Status dos pipelines de processamento"
      className="rounded-lg border border-border bg-card"
    >
      <div className="border-b border-border px-4 py-3">
        <h2 className="text-sm font-semibold">Pipelines de processamento</h2>
        <p className="text-xs text-muted-foreground">Fluxos de imagem e sensor até a fusão</p>
      </div>
      <div className="grid gap-px bg-border md:grid-cols-3">
        {area.pipelines.map((p) => (
          <PipelineCard key={p.id} pipeline={p} />
        ))}
      </div>
    </section>
  )
}

function PipelineCard({ pipeline }: { pipeline: Pipeline }) {
  const Icon = kindIcon[pipeline.kind]
  const healthy = pipeline.health >= 95

  return (
    <div className="flex flex-col gap-3 bg-card p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-md bg-primary/10 text-primary">
            <Icon className="size-4" aria-hidden="true" />
          </div>
          <span className="text-sm font-medium">{pipeline.name}</span>
        </div>
      </div>

      <div className="flex items-center gap-4 font-mono text-xs text-muted-foreground">
        <span>{pipeline.throughput}</span>
        <span className="flex items-center gap-1">
          <span className={`size-1.5 rounded-full ${healthy ? "bg-safe" : "bg-warning"}`} />
          {pipeline.latency}
        </span>
      </div>

      <ul className="flex flex-col gap-1.5">
        {pipeline.stages.map((stage) => {
          const running = stage.detail !== "OK"
          return (
            <li key={stage.label} className="flex items-center gap-2 text-xs">
              {running ? (
                <Loader className="size-3.5 shrink-0 animate-spin text-warning" aria-hidden="true" />
              ) : (
                <Check className="size-3.5 shrink-0 text-safe" aria-hidden="true" />
              )}
              <span className="flex-1 text-muted-foreground">{stage.label}</span>
              <span className={running ? "text-warning" : "text-safe"}>{stage.detail}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
