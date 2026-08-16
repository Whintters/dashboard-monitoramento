# Infraestrutura como código — SIMA Dashboard

Este documento acompanha a entrega "Código e Validação (Dia 14)". Registra as
decisões tomadas ao transformar o front-end estático gerado pelo v0.dev em
uma aplicação com backend próprio, containerizada e com pipeline de CI/CD.

## O que mudou em relação ao export do v0.dev

O projeto original tinha todos os dados (alertas, pipelines, fontes de
dados) hardcoded em `lib/monitoring-data.ts` e importados direto pelos
componentes de front-end — não existia nenhum backend, nenhuma chamada de
rede.

1. **`lib/mock-db.ts`** (novo, `server-only`) — passou a concentrar os dados
   e as funções de acesso (`getAllAreas`, `getAreaById`). O pacote
   `server-only` impede, em tempo de build, que qualquer componente de
   cliente importe este arquivo por engano — força os dados a só saírem via
   API.
2. **`lib/monitoring-data.ts`** — ficou só com tipos TypeScript e funções
   puras (`urgencyLevel`, `urgencyLabels`, `pickAreaById`), que continuam
   sendo usados livremente pelos componentes de UI.
3. **`app/api/areas/route.ts`**, **`app/api/areas/[id]/route.ts`** — API REST
   que expõe os mesmos dados que antes só existiam dentro do bundle do
   front-end.
4. **`app/api/health/route.ts`** — endpoint de health check, usado pelo
   `HEALTHCHECK` do Dockerfile e pelo job de validação do GitHub Actions.
5. **`app/page.tsx`** — virou um Server Component assíncrono que busca os
   dados direto de `lib/mock-db.ts` (sem HTTP interno) e repassa prontos
   para `<AreaProvider>`, evitando um loading extra na primeira pintura da
   tela.
6. **`eslint.config.mjs` + devDependency `eslint`/`eslint-config-next`** — o
   projeto exportado tinha o script `npm run lint` mas nunca instalou o
   ESLint. Foi corrigido para o pipeline de CI não quebrar.

## Rodando localmente com Docker

```bash
docker build -t sima-dashboard .
docker run -p 3000:3000 sima-dashboard
curl http://localhost:3000/api/health
curl http://localhost:3000/api/areas
```

## Pipeline de CI/CD (`.github/workflows/ci-cd.yml`)

| Job | Quando roda | O que faz |
|---|---|---|
| `build-and-test` | todo push e PR na `main` | instala dependências, checa tipos, roda lint, builda o projeto |
| `docker-build-push` | só em push na `main` | builda a imagem Docker e publica no GitHub Container Registry (`ghcr.io`), usando o token automático do próprio workflow — nenhuma conta de nuvem externa é necessária |
| `deploy-simulado` | após o push da imagem | baixa a imagem recém-publicada, sobe um container a partir dela (simulando uma nuvem recebendo o deploy) e valida via `/api/health` e `/api/areas` que o serviço está de fato no ar — esta é a etapa de "validação" |

Depois do primeiro push para o GitHub, a imagem fica publicada em:
`ghcr.io/<seu-usuário>/<seu-repositório>:latest`
