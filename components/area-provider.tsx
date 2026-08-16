"use client"

import { createContext, useContext, useMemo, useState } from "react"
import { pickAreaById, type ProtectedArea } from "@/lib/monitoring-data"

interface AreaContextValue {
  area: ProtectedArea
  areaId: string
  setAreaId: (id: string) => void
  areas: ProtectedArea[]
}

const AreaContext = createContext<AreaContextValue | null>(null)

// `initialAreas` chega pronto do Server Component (app/page.tsx), que já
// buscou os dados via lib/mock-db.ts antes de renderizar a página. Isso
// evita uma segunda ida-e-volta de rede (loading spinner) só para pintar a
// primeira tela — a troca de área continua 100% client-side, reaproveitando
// a lista que já está em memória.
export function AreaProvider({
  children,
  initialAreas,
}: {
  children: React.ReactNode
  initialAreas: ProtectedArea[]
}) {
  const [areaId, setAreaId] = useState(initialAreas[0].id)
  const area = useMemo(() => pickAreaById(initialAreas, areaId), [initialAreas, areaId])

  const value = useMemo<AreaContextValue>(
    () => ({ area, areaId, setAreaId, areas: initialAreas }),
    [area, areaId, initialAreas],
  )

  return <AreaContext.Provider value={value}>{children}</AreaContext.Provider>
}

export function useArea() {
  const ctx = useContext(AreaContext)
  if (!ctx) throw new Error("useArea deve ser usado dentro de <AreaProvider>")
  return ctx
}
