import { NextResponse } from "next/server"
import { getAllAreas } from "@/lib/mock-db"

// GET /api/areas
// Retorna a lista de todas as áreas protegidas monitoradas, com seus
// alertas, pipelines e fontes de dados. Usado pelo dashboard como fonte
// única de verdade — mas qualquer outro cliente HTTP (curl, Postman,
// outro serviço) também pode consumir este mesmo endpoint.
export async function GET() {
  const areas = await getAllAreas()
  return NextResponse.json(areas, {
    headers: { "Cache-Control": "no-store" },
  })
}
