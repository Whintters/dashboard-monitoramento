"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronsUpDown, Check, TreePine, MapPin } from "lucide-react"
import { urgencyLevel } from "@/lib/monitoring-data"
import { useArea } from "@/components/area-provider"

export function AreaSelector() {
  const { area, areas, setAreaId } = useArea()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    function onPointer(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", onPointer)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onPointer)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex w-full items-center gap-3 rounded-md border border-border bg-secondary/50 px-3 py-2 text-left transition-colors hover:bg-secondary"
      >
        <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/15 text-primary ring-1 ring-primary/30">
          <TreePine className="size-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold leading-tight">{area.name}</p>
          <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
            <MapPin className="size-3 shrink-0" aria-hidden="true" />
            {area.biome} · {area.location}
          </p>
        </div>
        <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute left-0 top-full z-20 mt-2 w-[min(92vw,22rem)] overflow-hidden rounded-lg border border-border bg-popover shadow-xl"
        >
          {areas.map((a) => {
            const active = a.id === area.id
            const criticos = a.alerts.filter((al) => urgencyLevel(al.urgency) === "critico").length
            return (
              <li key={a.id} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => {
                    setAreaId(a.id)
                    setOpen(false)
                  }}
                  className={`flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-accent ${
                    active ? "bg-accent" : ""
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{a.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {a.biome} · {a.location} · {a.extent}
                    </p>
                  </div>
                  {criticos > 0 && (
                    <span className="shrink-0 rounded-full bg-critical/15 px-2 py-0.5 font-mono text-[10px] font-medium text-critical">
                      {criticos} crítico{criticos === 1 ? "" : "s"}
                    </span>
                  )}
                  {active && <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
