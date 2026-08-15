# Kyoto — plano técnico das Fases 0 e 1

## Auditoria

- Repositório iniciado sem commits e com npm como gerenciador de pacotes.
- Stack atual: Next.js 16.3, React 19.2, App Router, TypeScript estrito e ESLint.
- Instruções locais: `AGENTS.md`, gerado pelo Next.js, e `CLAUDE.md` apontando para ele.
- Referências confirmadas em `docs/kyoto-site/references/desktop.png` e `mobile.png`.
- Domínio provisório: `http://localhost:3000`, configurável por `NEXT_PUBLIC_SITE_URL`.

## Escopo implementado

1. Configuração global, tipos de domínio e navegação central.
2. Tokens de cor, tipografia, espaçamento, movimento e responsividade.
3. Layout raiz com fontes self-hosted pelo `next/font`, skip link, header e footer.
4. Menu mobile como ilha client isolada, com foco, Escape e bloqueio de scroll.
5. Componentes básicos reutilizáveis e página de demonstração da fundação.

## Limites deliberados

- Rotas editoriais permanecem planejadas, mas seu conteúdo entra apenas nas fases posteriores.
- Não há formulário, analytics, mapa, CMS, evento, cupom ou ingresso nesta fase.
- Não há mídia conceitual publicada como se fosse material real da Kyoto.

## Bloqueio documental

O índice do kit exige três arquivos que não foram fornecidos: `00-STATUS-E-FONTE-DA-VERDADE.md`, `02-ARQUITETURA-DE-INFORMACAO-E-CONTEUDO.md` e `08-PROMPT-MESTRE-CODEX.md`. A implementação usa somente os documentos disponíveis e registra essa ausência em `CONTENT_STATUS.md`.
