import { DashboardHeader } from "@/components/dashboard-header"
import { StatCards } from "@/components/stat-cards"
import { MonitoringDashboard } from "@/components/monitoring-dashboard"
import { PipelineStatus } from "@/components/pipeline-status"
import { SourceStatus } from "@/components/source-status"
import { AreaProvider } from "@/components/area-provider"
import { getAllAreas } from "@/lib/mock-db"

// Server Component: roda no servidor, então pode importar lib/mock-db.ts
// (server-only) diretamente. A mesma função getAllAreas() que alimenta esta
// página também alimenta o endpoint GET /api/areas — uma única fonte de
// dados, dois consumidores (a página em si, e qualquer cliente HTTP externo
// que queira os dados brutos).
export default async function Page() {
  const areas = await getAllAreas()

  return (
    <AreaProvider initialAreas={areas}>
      <main className="mx-auto flex max-w-[1600px] flex-col gap-4 p-4 sm:p-6">
        <DashboardHeader />
        <StatCards />
        <MonitoringDashboard />
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <PipelineStatus />
          </div>
          <div className="lg:col-span-4">
            <SourceStatus />
          </div>
        </div>
      </main>
    </AreaProvider>
  )
}
