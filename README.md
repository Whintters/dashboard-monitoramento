# SIMA Dashboard

Dashboard de monitoramento de áreas protegidas: acompanha alertas de incêndio e
desmatamento, o status das fontes de captura de dados (imagem, sensores) e a
saúde dos pipelines que processam esses dados até virarem um score de urgência
por evento.

Aplicação [Next.js](https://nextjs.org) (App Router) com um pequeno backend
próprio (API Routes) que serve os mesmos dados usados pela interface.

## Rodando localmente

Pré-requisitos: Node 22+ e um gerenciador de pacotes (o projeto tem lockfile
tanto de `npm` quanto de `pnpm`).

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

Scripts disponíveis (`package.json`):

| Script | O que faz |
|---|---|
| `npm run dev` | sobe o servidor de desenvolvimento |
| `npm run build` | build de produção |
| `npm run start` | serve o build de produção |
| `npm run lint` | roda o ESLint |

## Estrutura

- `app/page.tsx` — página principal (Server Component), busca os dados e monta o dashboard.
- `app/api/areas`, `app/api/areas/[id]` — API REST que expõe as áreas monitoradas, seus alertas, pipelines e fontes de dados.
- `app/api/health` — health check usado pelo Docker e pelo CI/CD.
- `components/` — componentes de UI do dashboard (mapa de detecções, painel de alertas, status de pipelines/fontes, etc.) e primitivos de UI em `components/ui/`.
- `lib/mock-db.ts` (`server-only`) — os dados em si e as funções de acesso (`getAllAreas`, `getAreaById`); só pode ser importado no servidor.
- `lib/monitoring-data.ts` — tipos TypeScript e funções puras (`urgencyLevel`, `urgencyLabels`), seguros para uso em componentes de cliente.

## Docker e CI/CD

O projeto é containerizado (`Dockerfile` multi-stage) e tem um pipeline de
CI/CD em `.github/workflows/ci-cd.yml` que builda, testa, publica a imagem no
GitHub Container Registry e valida um deploy simulado via `/api/health`.
Detalhes e decisões de arquitetura estão em [`DEPLOY.md`](./DEPLOY.md).

```bash
docker build -t sima-dashboard .
docker run -p 3000:3000 sima-dashboard
```
