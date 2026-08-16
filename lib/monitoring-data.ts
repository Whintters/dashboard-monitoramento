// Tipos e funções puras — seguro para ser importado por componentes de
// cliente. Os dados de verdade vivem em lib/mock-db.ts (server-only) e só
// chegam ao front via API (app/api/**).

export type EventType = "incendio" | "desmatamento"
export type UrgencyLevel = "critico" | "alto" | "moderado" | "baixo"

export interface UrgencyFactor {
  label: string
  value: number // 0-100 contribution
}

export interface AlertEvent {
  id: string
  type: EventType
  sector: string
  coords: string
  // position on the map, percentage-based
  x: number
  y: number
  urgency: number // 0-100 consolidated urgency score
  imageScore: number // 0-100 CNN image pipeline score
  sensorScore: number // 0-100 sensor pipeline score
  factors: UrgencyFactor[]
  detectedAt: string
  area: string // affected area
}

export interface DataSource {
  id: string
  label: string
  detail: string
  status: "online" | "degradado" | "offline"
  category: "captura"
}

export interface PipelineStage {
  label: string
  detail: string
}

export interface Pipeline {
  id: string
  name: string
  kind: "imagem" | "sensor" | "fusao"
  throughput: string
  latency: string
  health: number // 0-100
  stages: PipelineStage[]
}

export interface ProtectedArea {
  id: string
  name: string // full official name
  shortName: string // used in the header title
  location: string // state / country
  biome: string
  extent: string // total protected extent
  mapImage: string
  mapAlt: string
  mapCaption: string // footer overlaid on the map
  alerts: AlertEvent[]
  dataSources: DataSource[]
  pipelines: Pipeline[]
}

export function urgencyLevel(score: number): UrgencyLevel {
  if (score >= 80) return "critico"
  if (score >= 60) return "alto"
  if (score >= 35) return "moderado"
  return "baixo"
}

export const urgencyLabels: Record<UrgencyLevel, string> = {
  critico: "Crítico",
  alto: "Alto",
  moderado: "Moderado",
  baixo: "Baixo",
}

// Helper genérico e puro (sem acesso a dados): dado um array de áreas já
// carregado no cliente, encontra uma pelo id. Usado pelo AreaProvider para
// trocar de área sem precisar de uma nova chamada de rede.
export function pickAreaById(areas: ProtectedArea[], id: string): ProtectedArea {
  return areas.find((a) => a.id === id) ?? areas[0]
}
