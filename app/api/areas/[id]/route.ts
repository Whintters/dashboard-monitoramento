import { NextResponse } from "next/server"
import { getAreaById } from "@/lib/mock-db"

// GET /api/areas/:id
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const area = await getAreaById(id)

  if (!area) {
    return NextResponse.json({ error: `Área "${id}" não encontrada` }, { status: 404 })
  }

  return NextResponse.json(area, {
    headers: { "Cache-Control": "no-store" },
  })
}
