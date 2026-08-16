"use client"

import { useState } from "react"
import { DetectionMap } from "@/components/detection-map"
import { UrgentAlertsPanel } from "@/components/urgent-alerts-panel"
import { UrgencyBreakdown } from "@/components/urgency-breakdown"
import { useArea } from "@/components/area-provider"

export function MonitoringDashboard() {
  const { area } = useArea()

  // most urgent alert of the active area
  const defaultId = [...area.alerts].sort((a, b) => b.urgency - a.urgency)[0].id
  const [selectedByArea, setSelectedByArea] = useState<Record<string, string>>({})

  const selectedId = selectedByArea[area.id] ?? defaultId
  const setSelectedId = (id: string) =>
    setSelectedByArea((prev) => ({ ...prev, [area.id]: id }))

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="lg:col-span-5 xl:col-span-4">
        <UrgentAlertsPanel selectedId={selectedId} onSelect={setSelectedId} />
      </div>
      <div className="flex flex-col gap-4 lg:col-span-7 xl:col-span-8">
        <DetectionMap selectedId={selectedId} onSelect={setSelectedId} />
        <UrgencyBreakdown selectedId={selectedId} />
      </div>
    </div>
  )
}
