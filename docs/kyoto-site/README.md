# Kyoto Funilaria & Pintura — Kit mestre do projeto

Este diretório é a fonte de verdade para construir o site institucional da Kyoto em Next.js. Ele transforma o mockup aprovado em regras de marca, conteúdo, experiência, arquitetura técnica e critérios de aceite.

## Resultado esperado

O projeto deve posicionar a Kyoto como uma empresa automotiva completa, e não apenas como uma página de drift ou uma oficina genérica. A experiência precisa conectar três territórios:

1. **Oficina:** funilaria, pintura automotiva, martelinho de ouro e polimento técnico.
2. **Transformação:** provas visuais do antes e depois, explicando problema, solução e resultado.
3. **Pista e comunidade:** equipe Kyoto Drift, pilotos e eventos.

O visitante precisa entender rapidamente o que a Kyoto faz, confiar na capacidade técnica e conseguir pedir uma avaliação pelo WhatsApp.

## Como usar este kit no Codex

1. Coloque a referência desktop aprovada e a referência mobile em `docs/kyoto-site/references/` ou informe seus caminhos no primeiro prompt.
2. Entregue ao Codex o arquivo `08-PROMPT-MESTRE-CODEX.md` junto com todo este diretório.
3. Peça para ele executar uma fase por vez, seguindo `07-PLANO-DE-IMPLEMENTACAO.md`.
4. Ao final de cada fase, exija build, lint, testes aplicáveis e inspeção visual em desktop e mobile.
5. Não permita que placeholders sejam publicados como se fossem fatos.

## Ordem de leitura obrigatória

1. `00-STATUS-E-FONTE-DA-VERDADE.md`
2. `01-BRIEFING-DA-MARCA.md`
3. `02-ARQUITETURA-DE-INFORMACAO-E-CONTEUDO.md`
4. `03-DESIGN-SYSTEM-E-RESPONSIVIDADE.md`
5. `04-MOTION-E-INTERACOES.md`
6. `05-ARQUITETURA-NEXTJS-E-DADOS.md`
7. `06-SEO-PERFORMANCE-ACESSIBILIDADE-ANALYTICS.md`
8. `07-PLANO-DE-IMPLEMENTACAO.md`
9. `08-PROMPT-MESTRE-CODEX.md`
10. `09-CHECKLIST-DE-MIDIA-E-CONTEUDO.md`

## Stack recomendada

- Next.js com App Router e TypeScript.
- React Server Components por padrão; Client Components somente para interação.
- Tailwind CSS para layout e tokens, com CSS customizado para efeitos específicos.
- Motion para React para entradas, scroll, modais e microinterações.
- Radix UI apenas nos componentes que exigem comportamento acessível complexo, como dialog e accordion.
- Lucide React para ícones utilitários; ícones de marca do WhatsApp e Instagram em SVG oficial/licenciado.
- Conteúdo local tipado em TypeScript na primeira versão, preparado para um CMS futuro.
- Vercel Analytics ou PostHog apenas com consentimento e configuração explícita.

## Decisões que não podem ser alteradas silenciosamente

- Idioma inicial: português brasileiro.
- Rotas separadas para serviços, transformações, equipe/pilotos, eventos, empresa e contato.
- A home é uma visão editorial dos conteúdos, não a única página do site.
- Os serviços são capacidades independentes; não formam um passo a passo obrigatório.
- Pinão Jr. e Hélio Furukawa aparecem como os dois pilotos principais.
- Próximo evento nunca pode ser inventado. Sem confirmação, mostrar “Agenda em atualização”.
- Cupom aparece somente quando existir e tiver sido confirmado.
- Botão “Comprar ingresso” aparece somente em evento próprio com URL válida.
- WhatsApp e Instagram precisam estar disponíveis nos pontos de maior intenção, sem virar spam visual.
- Animação nunca deve prejudicar leitura, acessibilidade ou desempenho.

## Referências visuais do projeto

- Desktop aprovado, partindo da raiz atual do workspace: `generated_images/exec-3c86d822-c009-40d5-8aa0-c0ce786956fa.png`.
- Mobile conceitual, partindo da raiz atual do workspace: `generated_images/exec-64a19a7b-c6d5-46ce-9529-a4ba30ce3dd1.png`.

As imagens orientam atmosfera, hierarquia e composição. O código deve criar uma interface responsiva real, e não desenhar uma captura estática com posições absolutas.

## Definição de pronto do projeto inteiro

- Todas as rotas principais implementadas e navegáveis.
- Conteúdo real substitui placeholders críticos.
- Home funciona de 320 px a telas grandes sem overflow.
- Animações respeitam `prefers-reduced-motion`.
- Vídeos têm poster, legenda quando houver fala e não iniciam com áudio.
- Imagens usam proporções consistentes, tamanhos responsivos e alt text.
- WhatsApp abre com mensagem pré-preenchida e origem rastreável.
- Formulário, se implementado, tem validação, antispam, feedback e política de privacidade.
- Metadados, sitemap, robots, JSON-LD e OG images configurados.
- Lighthouse de produção sem falhas críticas de acessibilidade, SEO ou boas práticas.
- Build, lint e testes passam.
- Nenhum dado fictício está publicado.
