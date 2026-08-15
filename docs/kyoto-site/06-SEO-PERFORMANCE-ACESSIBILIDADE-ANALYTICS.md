# SEO, performance, acessibilidade e analytics

## 1. SEO estratégico

### Intenção local/comercial

O site deve ser útil para buscas relacionadas a:

- funilaria em Cotia;
- pintura automotiva em Cotia;
- martelinho de ouro em Cotia;
- polimento automotivo/técnico em Cotia;
- recuperação de carro após colisão na região;
- Kyoto Funilaria;
- Kyoto Drift e Kyoto Drift Fest.

Não repetir palavras-chave artificialmente. Cada página de serviço deve explicar o serviço de verdade, responder dúvidas e levar à avaliação.

### Títulos sugeridos

- Home: `Kyoto Funilaria e Pintura em Cotia | Da Chapa à Pista`.
- Transformações: `Transformações Automotivas | Kyoto Funilaria`.
- Serviços: `Funilaria, Pintura, Martelinho e Polimento em Cotia | Kyoto`.
- Funilaria: `Funilaria em Cotia | Kyoto Funilaria e Pintura`.
- Pintura: `Pintura Automotiva em Cotia | Kyoto`.
- Martelinho: `Martelinho de Ouro em Cotia | Kyoto`.
- Polimento: `Polimento Técnico em Cotia | Kyoto`.
- Equipe: `Equipe e Pilotos | Kyoto Drift`.
- Eventos: `Agenda e Eventos de Drift | Kyoto`.
- Contato: `Contato e Localização | Kyoto Funilaria em Cotia`.

Revisar títulos com conteúdo real e evitar ultrapassar o necessário.

## 2. Metadata do Next.js

- `metadataBase` configurada com domínio final.
- Template de título no layout.
- Canonical por página.
- Description única.
- Open Graph e Twitter card.
- OG dinâmica para projetos, pilotos e eventos quando houver conteúdo real.
- Icons oficiais.
- `robots.ts` e `sitemap.ts`.
- Rotas draft ou incompletas com `noindex`.

Metadados dinâmicos devem ser gerados em Server Components via `generateMetadata`.

## 3. Dados estruturados

### Home/A Kyoto/Contato

JSON-LD de `LocalBusiness` ou subtipo mais específico aplicável, com:

- nome;
- URL;
- logo/imagem;
- telefone E.164;
- endereço completo;
- horários confirmados;
- redes oficiais em `sameAs`;
- coordenadas somente após validação;
- faixa de preço apenas se a empresa quiser e puder informar corretamente.

### Eventos

`Event` somente para evento real, aprovado e com dados suficientes. Não criar schema de evento para o estado “em breve”. Usar status, organizer, location, startDate e offers conforme documentação e realidade.

### Breadcrumbs

Usar `BreadcrumbList` nas páginas internas e detalhes.

### Regras

- Structured data deve refletir conteúdo visível.
- Não marcar avaliações que não existam no site.
- Testar no Rich Results Test e Schema Markup Validator.

## 4. Conteúdo técnico por serviço

Cada página deve ter:

- definição simples;
- quando costuma ser indicado;
- situações que exigem avaliação;
- limitações;
- exemplos reais;
- perguntas frequentes validadas;
- CTA para enviar fotos.

FAQ schema não deve ser usado automaticamente; validar as regras atuais do Google no momento da publicação.

## 5. SEO local fora do código

- Conferir consistência de nome, endereço e telefone no site, Google Business Profile, Instagram e diretórios.
- Atualizar fotos da oficina no perfil do Google.
- Vincular site ao perfil da empresa.
- Criar links de rota corretos.
- Solicitar avaliações honestas depois do atendimento; não inventar ou importar sem permissão.
- Configurar Search Console e sitemap após domínio estar no ar.

## 6. Orçamento de performance

Metas de experiência em produção, avaliadas em mobile real e conexão moderada:

- LCP alvo: até 2.5 s no percentil 75.
- CLS alvo: até 0.1.
- INP alvo: até 200 ms.
- JS inicial da home: manter o menor possível; interações carregadas por ilha.
- Imagem hero: poster responsivo preferencialmente abaixo de ~300 KB no mobile, sem destruir qualidade.
- Nenhum vídeo deve disputar rede com o LCP antes de necessário.

Os valores de tamanho são orçamento, não justificativa para degradar demais a imagem. Medir e ajustar.

## 7. Estratégia de carregamento

- Renderizar conteúdo principal no servidor.
- Priorizar somente logo e mídia LCP.
- Lazy-load galerias, mapa, vídeo completo e embeds.
- Não embutir feed do Instagram no carregamento inicial.
- Mapa interativo após clique.
- Preconnect somente para origens realmente usadas.
- Fontes via `next/font`, subconjuntos e pesos limitados.
- Pausar vídeo fora da viewport e em aba oculta.
- Usar poster em reduced motion e economia de dados.

## 8. Acessibilidade estrutural

- `lang="pt-BR"`.
- Skip link `Pular para o conteúdo`.
- Um H1 por página e hierarquia correta.
- Landmarks: header, nav, main, sections rotuladas, footer.
- Texto alternativo descritivo, sem repetir legenda.
- Imagens decorativas com alt vazio.
- Foco visível e ordem lógica.
- Área de toque mínima 44×44 px.
- Cor nunca é o único indicador.
- Não justificar parágrafos.
- Zoom de 200% sem perda de função.

## 9. Acessibilidade dos componentes especiais

### Before/after

- Controle rotulado.
- Operável por setas.
- Valor/estado compreensível.
- Fallback lado a lado.

### Tabs/accordion

- Semântica e teclado conforme padrão ARIA.
- O conteúdo existe no DOM/HTML útil para SEO quando adequado.

### Dialog de vídeo

- Título acessível.
- Focus trap.
- Escape fecha.
- Foco retorna ao gatilho.
- Legenda/transcrição para conteúdo falado.

### Menu mobile

- `aria-expanded` e `aria-controls`.
- Bloqueio de scroll correto.
- Fecha ao navegar.

### Status e formulários

- Erros associados aos campos.
- Mensagens em live region.
- Não depender de placeholder como label.

## 10. Analytics

Começar com poucos eventos úteis:

| Evento | Quando | Propriedades |
| --- | --- | --- |
| `whatsapp_click` | Clique em qualquer WhatsApp | `source`, `route`, `service`, `project` |
| `instagram_click` | Saída para Instagram | `source`, `route`, `pilot` |
| `hero_video_open` | Abrir filme | `route` |
| `hero_video_complete` | Assistir até marco definido | `duration` |
| `before_after_interaction` | Primeiro movimento do slider | `project_slug` |
| `service_select` | Trocar serviço | `service_slug`, `route` |
| `project_open` | Abrir transformação | `project_slug` |
| `pilot_open` | Abrir piloto | `pilot_slug` |
| `event_cta_click` | Clicar em evento | `event_slug`, `action_kind` |
| `route_click` | Abrir mapa | `source` |
| `contact_submit` | Envio concluído | sem conteúdo pessoal |

Nunca enviar telefone, nome, mensagem ou placa para analytics.

## 11. Conversões

Conversão principal: clique no WhatsApp com intenção de orçamento.

Conversões secundárias:

- envio bem-sucedido de formulário;
- abertura de rota;
- clique em evento/ingresso;
- clique no Instagram de piloto ou empresa;
- visualização de projeto completo.

UTMs podem ser preservadas na sessão e anexadas como dados internos permitidos, mas nunca tornar a mensagem do WhatsApp feia para o usuário.

## 12. QA obrigatório

- Chrome, Safari e Firefox atuais.
- Android intermediário e iPhone real ou emulação fiel.
- Viewports 320, 360, 390, 768, 1024, 1280, 1440 e ultrawide.
- Teclado completo.
- Leitor de tela em fluxo básico.
- Reduced motion.
- Conexão lenta/CPU limitada.
- Sem JavaScript: conteúdo e CTAs básicos permanecem úteis.
- Links, telefone, mapa, Instagram e WhatsApp revisados.
- Rich Results Test e validação de sitemap/robots.

