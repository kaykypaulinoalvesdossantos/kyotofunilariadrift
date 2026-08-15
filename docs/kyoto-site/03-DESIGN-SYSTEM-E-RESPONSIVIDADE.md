# Design system e responsividade

## 1. Princípio visual

O design deve parecer uma publicação automotiva premium transformada em produto digital. As imagens carregam emoção; tipografia, grid e bordas carregam precisão. O azul sinaliza ação e informação. O verde-lima pertence ao território de drift/evento, nunca ao fluxo comercial principal.

## 2. Tokens de cor

Implementar como CSS variables e expor no tema do Tailwind.

```css
:root {
  --color-black: #020609;
  --color-bg: #050a0e;
  --color-surface-1: #091117;
  --color-surface-2: #0d171e;
  --color-surface-3: #111d25;
  --color-line: rgba(176, 220, 240, 0.16);
  --color-line-strong: rgba(0, 174, 239, 0.52);
  --color-text: #f4f8fa;
  --color-text-muted: #a7b2b9;
  --color-text-subtle: #6f7b82;
  --color-blue: #00aeef;
  --color-blue-hover: #25c2ff;
  --color-blue-active: #008ec5;
  --color-blue-soft: rgba(0, 174, 239, 0.12);
  --color-lime: #b7ef22;
  --color-danger: #ff5c5c;
  --color-success: #49d17d;
  --color-focus: #7ddcff;
}
```

Requisitos de contraste:

- Texto normal: alvo mínimo WCAG AA de 4.5:1.
- Texto grande: mínimo 3:1.
- Não usar azul pequeno sobre preto sem validar contraste.
- Verde-lima nunca é a única indicação de estado.

## 3. Tipografia

### Família de títulos

Preferência: fonte condensada inclinada licenciada e fornecida pela marca. Enquanto não houver, usar `Barlow Condensed` ou `Roboto Condensed` como fallback de desenvolvimento. Aplicar `font-style: italic` apenas nos títulos editoriais, não em textos longos.

### Família de interface e corpo

`Barlow`, `Inter` ou equivalente sem serifa, com excelente legibilidade. Carregar via `next/font` para self-host e evitar layout shift.

### Escala fluida sugerida

```css
--text-xs: clamp(0.72rem, 0.70rem + 0.10vw, 0.78rem);
--text-sm: clamp(0.82rem, 0.79rem + 0.14vw, 0.92rem);
--text-base: clamp(1rem, 0.96rem + 0.18vw, 1.10rem);
--text-lg: clamp(1.18rem, 1.08rem + 0.42vw, 1.45rem);
--text-xl: clamp(1.55rem, 1.30rem + 1.00vw, 2.20rem);
--text-2xl: clamp(2.10rem, 1.50rem + 2.40vw, 3.80rem);
--text-hero: clamp(3.50rem, 2.10rem + 5.80vw, 8.00rem);
```

H1 pode usar caixa alta. Parágrafos nunca devem ficar todos em caixa alta. Manter largura de leitura entre 45 e 72 caracteres.

## 4. Espaçamento

Base de 4 px:

- `1`: 4 px.
- `2`: 8 px.
- `3`: 12 px.
- `4`: 16 px.
- `5`: 20 px.
- `6`: 24 px.
- `8`: 32 px.
- `10`: 40 px.
- `12`: 48 px.
- `16`: 64 px.
- `20`: 80 px.
- `24`: 96 px.
- `32`: 128 px.

Espaçamento vertical de seção: `clamp(72px, 9vw, 144px)`. No mobile: 64–88 px. Seções nunca devem parecer coladas.

## 5. Grid

### Desktop grande

- Container máximo: 1440 px.
- 12 colunas.
- Gutter: 24–32 px.
- Margem lateral: mínimo 40 px.

### Laptop/tablet paisagem

- 12 ou 8 colunas.
- Margem: 28–40 px.
- Imagens e textos podem mudar de proporção antes de empilhar.

### Tablet retrato

- 8 colunas.
- Margem: 24–32 px.

### Mobile

- 4 colunas conceituais.
- Margem: 20 px; 16 px apenas em 320–359 px.
- Gutter: 16 px.
- Um único fluxo vertical; evitar duas colunas de conteúdo crítico.

Breakpoints recomendados: 360, 640, 768, 1024, 1280 e 1536 px. Projetar de forma fluida; não resolver tudo apenas nesses cortes.

## 6. Formas e superfícies

- Bordas de 1 px com `--color-line`.
- Radius predominante: 0–4 px para manter caráter técnico.
- Botões podem ter 2 px; pills/badges usam raio alto.
- Sombras discretas e frias; evitar cartões flutuantes genéricos.
- Gradientes servem para legibilidade sobre foto, nunca como decoração dominante.
- Textura de ruído opcional em baixa opacidade, sem comprometer compressão.

## 7. Componentes visuais

### Botões

Variantes:

- Primary: fundo azul, texto escuro ou branco conforme contraste.
- Secondary: transparente, borda azul.
- Ghost: texto branco/cinza, sublinhado ou seta.
- Social: ícone + label.
- Event lime: apenas dentro de contexto de evento confirmado.

Estados: default, hover, active, focus-visible, loading e disabled. Altura mínima 44 px; preferível 48–52 px. Nunca remover outline sem substituto visível.

### Eyebrow

Texto pequeno, tracking amplo, azul, com opcional índice editorial. Não numerar serviços de forma que pareçam passos.

### Section heading

Eyebrow opcional, H2 condensado e apoio curto. Pode alinhar à esquerda ou centralizar apenas em seções específicas.

### Service explorer

Tabs semânticas no desktop; accordion semântico no mobile. O painel ativo atualiza foto, texto e lista. A mudança deve manter altura previsível para evitar salto excessivo.

### Before/after slider

- Imagens sobrepostas.
- Range input ou controle acessível equivalente.
- Handle de 44 px.
- Labels permanentes “Antes” e “Depois”.
- Teclas de seta ajustam posição.
- Valor inicial 50%.
- Sem JS, mostrar as duas imagens lado a lado.

### Pilot card

- Foto 16:9 ou 4:3.
- Gradiente para texto.
- Nome e função sempre visíveis.
- Hover revela CTA, mas CTA continua disponível por teclado e no touch.

### Event card

Varia por estado, mas mantém estrutura de campos. Badge, título, resumo, data, local, acesso, pilotos, cupom/ingresso e CTA.

### Media dialog

Modal 16:9, fundo preto, botão fechar, focus trap, Escape, título acessível e legenda/transcrição quando houver fala.

## 8. Fotografia e vídeo

### Fotografia da oficina

- Pessoas trabalhando de verdade.
- Detalhes de ferramentas, preparação, máscara, pintura e acabamento.
- Ambiente organizado, sem encenar procedimento inseguro.
- Evitar banco de imagem genérico com oficina estrangeira.

### Transformações

- Repetir ângulo, distância focal e iluminação entre antes/depois quando possível.
- Capturar plano geral, 45 graus, lateral e detalhes.
- Remover/ocultar placas e dados pessoais quando necessário.

### Pilotos

- Um retrato/box horizontal.
- Uma ação em pista.
- Um retrato vertical para página individual/social.
- Autorização de uso e crédito registrados.

### Eventos

- Público, pista, carros, boxes e atmosfera.
- Diferenciar visualmente edição passada e próximo evento.

### Tratamento

- Temperatura fria, pretos preservados e highlights azuis.
- Não esmagar sombras a ponto de perder informação.
- Não alterar cor real de serviços apresentados.

## 9. Responsividade por seção

| Seção | Desktop | Mobile |
| --- | --- | --- |
| Header | Menu completo + CTA | Logo + CTA + drawer |
| Hero | Texto à esquerda, carro/vídeo amplo | Texto em bloco superior, mídia como background controlado |
| Transformação | Slider 8 colunas + ficha 4 | Slider full-width, ficha e CTAs abaixo |
| Serviços | Tabs + imagem + detalhes | Accordion; imagem dentro do item ativo |
| Pilotos | 2 cards lado a lado | Cards empilhados |
| Evento | Card principal + arquivo lateral | Cards empilhados |
| CTA | Texto + carro dividido | Texto, mídia e botões full-width |
| Localização | Fachada + mapa + dados | Fachada, mapa e dados em sequência |
| Footer | 4–5 colunas | Accordion ou colunas compactas |

## 10. Referência mobile

A referência gerada mostra a ordem e o peso visual, mas o código deve melhorar os seguintes pontos:

- Corpo mínimo de 16 px para leitura principal.
- Header e CTAs com áreas de toque reais.
- Mais espaço entre seções do que numa captura comprimida.
- Mapa e imagens com carregamento otimizado.
- Footer com leitura confortável, não miniaturizado.
- O comprimento final da página é consequência do conteúdo; não deve ser forçado a caber em uma única captura.

