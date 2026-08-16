import { NextResponse } from "next/server"

// GET /api/health
// Endpoint simples e barato de verificar. Não consulta dados nem faz
// nenhum trabalho pesado — só confirma que o processo Next.js está de pé
// e respondendo. É este endpoint que o Dockerfile (HEALTHCHECK) e o
// workflow de GitHub Actions (smoke test pós-deploy) vão chamar.
export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "sima-dashboard",
    timestamp: new Date().toISOString(),
  })
}
