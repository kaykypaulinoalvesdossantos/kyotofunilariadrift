# Plano de implementação por fases

O Codex deve concluir e validar uma fase antes de avançar. Evitar tentar construir todas as páginas e animações numa única alteração.

## Fase 0 — auditoria e decisões

### Entregas

- Inspecionar repositório existente, package manager e instruções locais.
- Não sobrescrever mudanças do usuário.
- Confirmar caminhos das referências visuais.
- Criar `CONTENT_STATUS.md` no projeto, listando real, placeholder e pendente.
- Definir domínio provisório e variáveis de ambiente.
- Verificar versões estáveis atuais das dependências.

### Aceite

- Plano técnico registrado.
- Nenhuma suposição crítica escondida.
- Dados incertos sinalizados.

## Fase 1 — fundação

### Entregas

- Next.js App Router + TypeScript strict.
- Tailwind/CSS tokens.
- Fontes via `next/font`.
- Estrutura de pastas.
- `siteConfig`, navigation e tipos.
- Layout global, skip link, header, mobile nav e footer.
- Button, Container, SectionHeading, Badge e Media components.
- Story/test page opcional para componentes.

### Aceite

- Build e lint passam.
- Header/footer responsivos.
- Foco e navegação por teclado funcionam.

## Fase 2 — home estática fiel

### Entregas

- Todas as seções da home na ordem aprovada.
- Conteúdo em arquivos tipados, não hardcoded de forma dispersa.
- Imagens com placeholders claramente identificados.
- Responsividade completa sem animações avançadas.

### Aceite

- Comparação visual desktop e mobile.
- Sem overflow horizontal.
- Hierarquia e respiro correspondem ao briefing.
- Nada parece slide, folheto ou Linktree.

## Fase 3 — interações e motion

### Entregas

- Hero video dialog.
- Before/after slider acessível.
- Service explorer desktop/mobile.
- Motion de entrada e scroll.
- Estados de header.
- Feedback de cupom futuro e CTAs.
- Reduced motion.

### Aceite

- Interações por mouse, teclado e touch.
- Sem hydration errors.
- Sem animação bloqueando LCP/scroll.

## Fase 4 — páginas internas

### Entregas

- Transformações e detalhes.
- Serviços e detalhes.
- Equipe.
- Pilotos.
- Eventos e detalhes.
- A Kyoto.
- Contato.
- 404, política e termos.

### Aceite

- Navegação completa.
- Páginas draft não indexadas.
- Rotas dinâmicas usam conteúdo tipado e 404 real.

## Fase 5 — conversão e dados

### Entregas

- Links WhatsApp com mensagens/origens.
- Mapa/rota.
- Analytics consentido.
- Formulário opcional seguro.
- Estados de evento condicionais.

### Aceite

- Nenhum PII em analytics.
- Cupom/ingresso obedecem regras.
- Erros e loading têm feedback.

## Fase 6 — SEO, performance e acessibilidade

### Entregas

- Metadata.
- OG images.
- Sitemap e robots.
- JSON-LD.
- Otimização de imagens/vídeos/fontes.
- Auditoria de acessibilidade.
- Testes unitários e E2E críticos.

### Aceite

- Build/lint/test passam.
- Lighthouse sem falhas críticas.
- Core Web Vitals dentro das metas em ambiente de produção quando possível.
- Rich Results validado.

## Fase 7 — entrada de conteúdo real e lançamento

### Entregas

- Substituir fotos geradas/placeholders.
- Revisão final de copy e dados.
- Autorizações de imagem.
- Domínio, Search Console e analytics.
- Smoke test em produção.
- Plano de atualização de evento/projetos.

### Aceite

- Checklist de conteúdo zerado ou com bloqueios explícitos aceitos pelo cliente.
- Nenhum fato inventado.
- Backup/rollback de deploy disponível.

## Backlog futuro

- CMS para projetos/eventos.
- Área de patrocinadores.
- Calendário com lembrete.
- Galeria 3D dos carros, apenas com assets reais e orçamento de performance.
- Página comercial para patrocínio.
- Automação de lead/CRM com consentimento.
- Versão em inglês, apenas se houver objetivo comercial real.

## Comandos de verificação esperados

O Codex deve usar os scripts reais do projeto; nomes típicos:

```bash
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run build
```

Se algum script não existir, criar o necessário ou registrar claramente a ausência. Não declarar sucesso sem executar.

