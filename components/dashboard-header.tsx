"use client"

import { useEffect, useState } from "react"
import { Activity, ShieldCheck } from "lucide-react"
import { AreaSelector } from "@/components/area-selector"

export function DashboardHeader() {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    // Padrão intencional: o estado inicial é `null` para o HTML renderizado
    // no servidor e no cliente baterem (evita erro de hidratação). Este
    // setState síncrono só roda uma vez, no mount, para preencher o relógio
    // imediatamente em vez de esperar 1s pelo primeiro tick do interval.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(new Date())
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const time = now
    ? now.toLocaleTimeString("pt-BR", { hour12: false })
    : "--:--:--"
  const date = now
    ? now.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" })
    : "—"

  return (
    <header className="flex flex-col gap-4 border-b border-border pb-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-md bg-primary/15 text-primary ring-1 ring-primary/30">
            <ShieldCheck className="size-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-balance">
              SIMA · Sistema Integrado de Monitoramento de Áreas Protegidas
            </h1>
            <p className="text-xs text-muted-foreground">
              Detecção de desmatamento e incêndio com IA · fusão de imagem e sensores
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-safe opacity-70" />
              <span className="relative inline-flex size-2.5 rounded-full bg-safe" />
            </span>
            <span className="flex items-center gap-1.5 text-xs font-medium text-safe">
              <Activity className="size-3.5" aria-hidden="true" />
              Sistema operacional
            </span>
          </div>
          <div className="text-right">
            <p className="font-mono text-lg leading-none tabular-nums">{time}</p>
            <p className="text-xs text-muted-foreground">{date} · BRT</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-muted-foreground">Área protegida monitorada</label>
        <div className="max-w-md">
          <AreaSelector />
        </div>
      </div>
    </header>
  )
}
