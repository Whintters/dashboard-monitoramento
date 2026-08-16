/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // "standalone" faz o Next.js copiar, durante o build, só os arquivos e as
  // dependências de node_modules que o servidor realmente usa em produção
  // para dentro de .next/standalone. Sem isso, a imagem Docker precisaria
  // levar o node_modules inteiro (centenas de MB); com isso, a imagem final
  // fica bem menor e sobe mais rápido no deploy.
  output: "standalone",
}

export default nextConfig
