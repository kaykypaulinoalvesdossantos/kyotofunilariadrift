# Motion e interações

## 1. Objetivo

Movimento deve comunicar precisão, transformação e velocidade controlada. A sensação não é de videogame; é de filme automotivo e interface técnica. Toda animação deve ter uma função: orientar, revelar, comparar, confirmar ou conectar seções.

## 2. Princípios

1. A página permanece completa e compreensível sem animação.
2. Não bloquear scroll com sequências longas.
3. Não animar tudo ao mesmo tempo.
4. Preferir `transform` e `opacity`.
5. Evitar blur animado pesado, filtros contínuos e vídeos gigantes.
6. Respeitar `prefers-reduced-motion` em todos os componentes.
7. Animações de entrada normalmente acontecem uma vez.
8. Touch, teclado e mouse recebem comportamento equivalente.

## 3. Biblioteca e estratégia

Usar Motion para React com `LazyMotion` e recursos mínimos. CSS transitions servem para hover, focus e mudanças simples. Não instalar GSAP, Lenis, Three.js ou WebGL na primeira versão. Só adicionar depois de medir necessidade e custo.

Server Components permanecem responsáveis por conteúdo/layout; ilhas Client cuidam das interações:

- `SiteHeaderClient`.
- `HeroVideoDialog`.
- `BeforeAfterSlider`.
- `ServiceExplorer`.
- `EventCouponCopy`.
- `MobileNav`.
- `ScrollProgress`, se mantido.

## 4. Tokens de movimento

```ts
export const motionTokens = {
  duration: {
    instant: 0.12,
    fast: 0.2,
    base: 0.38,
    slow: 0.65,
    cinematic: 0.9,
  },
  ease: {
    standard: [0.22, 1, 0.36, 1],
    enter: [0.16, 1, 0.3, 1],
    exit: [0.7, 0, 0.84, 0],
  },
  distance: {
    small: 8,
    base: 20,
    large: 40,
  },
}
```

## 5. Coreografia da home

### Carregamento inicial

- Não criar preloader artificial longo.
- Logo pode aparecer com fade de 180–240 ms.
- Header entra em 250 ms.
- Hero inicia imediatamente com poster visível.

### Hero

1. Eyebrow: fade + 12 px para cima.
2. H1: duas linhas com máscara/reveal, stagger de 80 ms.
3. Copy: fade.
4. CTAs: stagger curto.
5. Play: desenhar borda/ícone sutilmente.
6. Mídia: scale 1.025 → 1 em 900 ms.

Não atrasar interação por mais de 700 ms.

### Transição hero → transformação

Uma linha azul ou marcador de progresso cruza discretamente a borda da seção. Pode reagir aos últimos 10–15% do hero no scroll. Sem pinning obrigatório.

### Before/after

- Arrastar handle atualiza clip-path em tempo real.
- Hover/touch inicial pode fazer um “nudge” de 4 px uma vez para indicar interação.
- Ao entrar na viewport, handle pode ir de 45% para 50% em 400 ms.
- Rótulos não somem.
- Ao reduzir movimento, nenhuma introdução automática.

### Serviços

- Mudança de aba: texto sai/entra com 8 px e fade de 180–260 ms.
- Imagem usa crossfade de 300–400 ms.
- Linha ativa desliza entre opções.
- Não animar altura de forma imprevisível; no mobile, accordion usa transição curta ou nativa.

### Pilotos

- Cards entram com stagger de 100 ms.
- Hover: imagem escala no máximo 1.03; overlay clareia.
- Uma faixa de luz azul pode atravessar borda em 450 ms.
- Sem rotação 3D ou inclinação excessiva.

### Evento

- Campos entram em sequência curta.
- Badge de agenda não pulsa continuamente.
- Quando houver cupom, botão copiar exibe `CUPOM COPIADO` e live region.
- Não usar countdown se a data não for confirmada. Quando houver, renderizar no servidor e garantir que não produza hydration mismatch.

### CTA e localização

- Carro/ambiente com parallax máximo de 2%.
- Botões têm resposta de press de 0.98 por 100 ms.
- Pin do mapa pode surgir uma vez, sem loop.

## 6. Navegação e transições de página

- Navegação deve ser rápida; não segurar a troca por animação.
- Link ativo recebe linha azul.
- Pode haver progress bar fino no topo durante navegação, se implementado sem flicker.
- Transição de rota: fade/translate curto somente no conteúdo principal.
- Deep links e botão voltar devem manter comportamento natural.

## 7. Cursor e efeitos avançados

Não substituir o cursor padrão globalmente. Em imagens comparativas, usar cursor `ew-resize`. Efeitos magnéticos em botão são opcionais e só em dispositivos com ponteiro preciso, com deslocamento máximo de 4 px.

## 8. Reduced motion

Quando `useReducedMotion()` ou media query indicarem redução:

- Remover parallax, pinning, máscaras longas e stagger.
- Exibir elementos no estado final.
- Crossfades podem virar troca instantânea ou fade de até 120 ms.
- Vídeo não deve autoplay por padrão; mostrar poster e play.
- Manter feedback de foco/press sem movimento desnecessário.

## 9. Orçamento de desempenho

- Nenhuma animação deve causar layout shift intencional.
- Parallax deve trabalhar com elementos já dimensionados.
- Evitar listener de scroll manual; usar Motion/IntersectionObserver.
- Pausar vídeos fora da viewport.
- Não carregar vídeos de pilotos/eventos antes de interação ou proximidade.
- Medir FPS em aparelho Android intermediário e iPhone de algumas gerações atrás.

## 10. Critérios de aceite de motion

- Sem enjoo, scroll travado ou conteúdo invisível.
- Teclado consegue acessar e operar tudo.
- Reduced motion funciona.
- Animações não atrasam LCP.
- Slider é fluido no touch.
- Modal restaura foco ao botão que o abriu.
- Não existe loop chamativo permanente.
- Todas as transições têm duração e easing consistentes.

