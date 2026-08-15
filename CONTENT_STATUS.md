# Kyoto — status de conteúdo

Atualizado em 2026-08-12, durante as Fases 0 e 1. Este arquivo evita que dados indicados no kit sejam confundidos com conteúdo já aprovado para publicação.

## Confirmado no kit de projeto

- Nome: Kyoto Funilaria & Pintura.
- Assinatura: `DA CHAPA À PISTA.`
- Territórios: oficina, transformações, pista e comunidade.
- Serviços citados: funilaria, pintura automotiva, martelinho de ouro e polimento técnico.
- Pilotos citados: Pinão Jr. e Hélio Furukawa.
- Localidade informada: Cotia, São Paulo.
- Referências visuais: `docs/kyoto-site/references/desktop.png` e `mobile.png`.

## Informado no kit, aguardando confirmação final

- Telefone, endereço postal, horário e Instagram presentes no documento de arquitetura.
- Uso público da marca, logo e assinatura.
- Nomes, funções, perfis e autorizações de equipe/pilotos.

## Placeholder ou pendente

- Logo e símbolo oficiais em SVG, versões e regras de uso.
- Fontes licenciadas da marca.
- Fotos e vídeos reais da oficina, projetos, pilotos e eventos.
- Projetos reais com antes/depois, descrições, autorizações e placas tratadas.
- Próximo evento, data, local, acesso, ingresso e cupom.
- Link oficial de mapa/rota, coordenadas e e-mail comercial.
- Dados legais, política de privacidade, termos, analytics e consentimentos.
- Prazos, garantias, pagamentos e qualquer promessa comercial.

## Documentos ausentes do kit

- `00-STATUS-E-FONTE-DA-VERDADE.md`.
- `02-ARQUITETURA-DE-INFORMACAO-E-CONTEUDO.md`.
- `08-PROMPT-MESTRE-CODEX.md`.

Essas ausências limitam decisões de conteúdo e arquitetura de informação das fases seguintes. Não foram reconstruídas por inferência.

## Decisões técnicas provisórias

- Domínio local: `http://localhost:3000`, substituível por `NEXT_PUBLIC_SITE_URL`.
- Fontes de desenvolvimento: Barlow e Barlow Condensed via `next/font` até a entrega das fontes licenciadas.
- Lockup textual e monograma `K`: placeholder explícito até a entrega do logo oficial em SVG.
- Dados de contato permanecem centralizados em `siteConfig`, mas não devem ser tratados como validados externamente.

## Mídia conceitual gerada

- `public/images/concept/concept-hero.webp`.
- `public/images/concept/concept-transformation.webp`.
- `public/images/concept/concept-service.webp`.
- `public/images/concept/concept-pilots.webp`.
- `public/images/concept/concept-event.webp`.
- `public/og.png` (card social conceitual).

Esses arquivos são placeholders de direção de arte. Não representam carros, trabalhos, pilotos, eventos ou instalações reais da Kyoto e devem ser substituídos antes do lançamento público.

Nenhum item pendente deve ser publicado como fato. A home e as rotas institucionais estão implementadas com estados honestos; mídia e dados reais continuam obrigatórios antes do lançamento público.
