# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: site-motion.spec.ts >> controle ativa movimento mesmo quando o sistema pede redução
- Location: tests\e2e\site-motion.spec.ts:99:5

# Error details

```
Test timeout of 45000ms exceeded.
```

```
Error: locator.click: Test timeout of 45000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Ativar animações' })
    - locator resolved to <button type="button" aria-pressed="false" class="motion-toggle" title="Ativar animações" aria-label="Ativar animações">…</button>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <img loading="lazy" decoding="async" data-nimg="fill" sizes="(max-width: 760px) 100vw, 48vw" alt="Dois carros conceituais de drift em uma pista fechada durante a noite" src="/_next/image?url=%2Fimages%2Fconcept%2Fconcept-event.webp&w=3840&q=75" srcset="/_next/image?url=%2Fimages%2Fconcept%2Fconcept-event.webp&w=384&q=75 384w, /_next/image?url=%2Fimages%2Fconcept%2Fconcept-event.webp&w=640&q=75 640w, /_next/image?url=%2Fimages%2Fconcept%2Fconcept-event.webp&w=750&q=75 750w, /_next/image?url=%2Fimage…/> from <main id="conteudo">…</main> subtree intercepts pointer events
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is visible, enabled and stable
      - scrolling into view if needed
      - done scrolling
      - <img loading="lazy" decoding="async" data-nimg="fill" sizes="(max-width: 760px) 100vw, 48vw" alt="Dois carros conceituais de drift em uma pista fechada durante a noite" src="/_next/image?url=%2Fimages%2Fconcept%2Fconcept-event.webp&w=3840&q=75" srcset="/_next/image?url=%2Fimages%2Fconcept%2Fconcept-event.webp&w=384&q=75 384w, /_next/image?url=%2Fimages%2Fconcept%2Fconcept-event.webp&w=640&q=75 640w, /_next/image?url=%2Fimages%2Fconcept%2Fconcept-event.webp&w=750&q=75 750w, /_next/image?url=%2Fimage…/> from <main id="conteudo">…</main> subtree intercepts pointer events
    - retrying click action
      - waiting 100ms
    89 × waiting for element to be visible, enabled and stable
       - element is visible, enabled and stable
       - scrolling into view if needed
       - done scrolling
       - <img loading="lazy" decoding="async" data-nimg="fill" sizes="(max-width: 760px) 100vw, 48vw" alt="Dois carros conceituais de drift em uma pista fechada durante a noite" src="/_next/image?url=%2Fimages%2Fconcept%2Fconcept-event.webp&w=3840&q=75" srcset="/_next/image?url=%2Fimages%2Fconcept%2Fconcept-event.webp&w=384&q=75 384w, /_next/image?url=%2Fimages%2Fconcept%2Fconcept-event.webp&w=640&q=75 640w, /_next/image?url=%2Fimages%2Fconcept%2Fconcept-event.webp&w=750&q=75 750w, /_next/image?url=%2Fimage…/> from <main id="conteudo">…</main> subtree intercepts pointer events
     - retrying click action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - link "Pular para o conteúdo" [ref=e2] [cursor=pointer]:
    - /url: "#conteudo"
  - banner [ref=e3]:
    - generic [ref=e4]:
      - link "Kyoto Funilaria e Pintura — início" [ref=e5] [cursor=pointer]:
        - /url: /
        - text: K
        - generic [ref=e6]:
          - strong [ref=e7]: KYOTO
          - text: FUNILARIA · PINTURA
      - navigation "Navegação principal" [ref=e8]:
        - link "Início" [ref=e9] [cursor=pointer]:
          - /url: /
        - link "Transformações" [ref=e10] [cursor=pointer]:
          - /url: /transformacoes
        - link "Serviços" [ref=e11] [cursor=pointer]:
          - /url: /servicos
        - link "Equipe" [ref=e12] [cursor=pointer]:
          - /url: /equipe
        - link "Eventos" [ref=e13] [cursor=pointer]:
          - /url: /eventos
        - link "A Kyoto" [ref=e14] [cursor=pointer]:
          - /url: /a-kyoto
        - link "Contato" [ref=e15] [cursor=pointer]:
          - /url: /contato
      - generic [ref=e16]:
        - button "Ativar animações" [ref=e17]
        - link "Solicitar orçamentoOrçamento" [ref=e20] [cursor=pointer]:
          - /url: /contato
        - button "Abrir menu" [ref=e22]
  - main [ref=e24]:
    - region [ref=e25]:
      - img "Cupê azul em uma cabine de pintura escura e iluminada" [ref=e26]
      - generic [ref=e27]:
        - paragraph [ref=e28]: Funilaria, pintura & cultura automotiva
        - heading "Da chapaÀ pista." [level=1] [ref=e29]
        - paragraph [ref=e30]: Recuperação e acabamento automotivo feitos por uma equipe que vive carros dentro e fora da oficina.
        - generic [ref=e31]:
          - link "Conheça nosso trabalho" [ref=e32] [cursor=pointer]:
            - /url: /transformacoes
          - link "Solicitar avaliação" [ref=e33] [cursor=pointer]:
            - /url: /contato
      - text: Imagem conceitual · substituir antes da publicação
    - region [ref=e34]:
      - generic [ref=e36]:
        - generic [ref=e37]:
          - heading "Transformações que falam por si." [level=2] [ref=e38]
          - paragraph [ref=e39]: O resultado precisa ser mostrado. O primeiro projeto real será publicado após aprovação e autorização de imagem.
        - generic [ref=e40]:
          - generic [ref=e41]:
            - generic [ref=e42]:
              - img "Estado conceitual antes do reparo" [ref=e44]
              - img "Estado conceitual depois do reparo" [ref=e46]
              - text: AntesDepois
              - slider "Comparar estado antes e depois" [ref=e51]: "50"
            - text: Imagem conceitual · substituir antes da publicação
          - article [ref=e52]:
            - paragraph [ref=e53]: Demonstração conceitual
            - heading "Recuperação de carroceria" [level=3] [ref=e54]
            - generic [ref=e55]: FunilariaPinturaAcabamento
            - paragraph [ref=e56]: Este bloco demonstra como problema, decisão técnica e resultado serão apresentados quando o primeiro projeto real for aprovado.
            - link "Ver transformações" [ref=e57] [cursor=pointer]:
              - /url: /transformacoes
    - region [ref=e58]:
      - generic [ref=e60]:
        - generic [ref=e61]:
          - heading "Tudo o que seu carro precisa. Em um só lugar." [level=2] [ref=e62]
          - paragraph [ref=e63]: Desça para conhecer cada possibilidade. A cena permanece na tela enquanto método, escopo e contato trocam um por um.
        - generic [ref=e64]:
          - article [ref=e65]:
            - generic [ref=e66]:
              - img "Comparação conceitual de um sedã preto antes e depois de reparo de carroceria" [ref=e67]
              - text: Imagem conceitual · substituir antes da publicação
            - generic [ref=e68]:
              - paragraph [ref=e69]: Kyoto / serviços
              - heading "Funilaria" [level=3] [ref=e70]
              - paragraph [ref=e71]: Recuperação de peças e alinhamento visual após avaliação do dano.
              - link "Falar com um especialista" [ref=e72] [cursor=pointer]:
                - /url: https://wa.me/5511999686677?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20Kyoto%20e%20gostaria%20de%20solicitar%20uma%20avalia%C3%A7%C3%A3o%20sobre%20Funilaria.
          - article [ref=e73]:
            - generic [ref=e74]:
              - img "Cupê azul em uma cabine de pintura escura e iluminada" [ref=e75]
              - text: Imagem conceitual · substituir antes da publicação
            - generic [ref=e76]:
              - paragraph [ref=e77]: Kyoto / serviços
              - heading "Pintura automotiva" [level=3] [ref=e78]
              - paragraph [ref=e79]: Pintura parcial ou completa com preparação e acabamento adequados ao projeto.
              - link "Falar com um especialista" [ref=e80] [cursor=pointer]:
                - /url: https://wa.me/5511999686677?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20Kyoto%20e%20gostaria%20de%20solicitar%20uma%20avalia%C3%A7%C3%A3o%20sobre%20Pintura%20automotiva.
          - article [ref=e81]:
            - generic [ref=e82]:
              - img "Mãos com luvas operando uma ferramenta de reparo em um painel automotivo" [ref=e83]
              - text: Imagem conceitual · substituir antes da publicação
            - generic [ref=e84]:
              - paragraph [ref=e85]: Kyoto / serviços
              - heading "Martelinho de ouro" [level=3] [ref=e86]
              - paragraph [ref=e87]: Remoção de pequenos amassados sem pintura, quando tecnicamente possível.
              - link "Falar com um especialista" [ref=e88] [cursor=pointer]:
                - /url: https://wa.me/5511999686677?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20Kyoto%20e%20gostaria%20de%20solicitar%20uma%20avalia%C3%A7%C3%A3o%20sobre%20Martelinho%20de%20ouro.
          - article [ref=e89]:
            - generic [ref=e90]:
              - img "Dois carros conceituais de drift em uma pista fechada durante a noite" [ref=e91]
              - text: Imagem conceitual · substituir antes da publicação
            - generic [ref=e92]:
              - paragraph [ref=e93]: Kyoto / serviços
              - heading "Polimento técnico" [level=3] [ref=e94]
              - paragraph [ref=e95]: Correção de marcas superficiais e recuperação de brilho após avaliação da pintura.
              - link "Falar com um especialista" [ref=e96] [cursor=pointer]:
                - /url: https://wa.me/5511999686677?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20Kyoto%20e%20gostaria%20de%20solicitar%20uma%20avalia%C3%A7%C3%A3o%20sobre%20Polimento%20t%C3%A9cnico.
    - region [ref=e97]:
      - generic [ref=e99]:
        - generic [ref=e100]:
          - heading "Quem vive a pista entrega outro nível na oficina." [level=2] [ref=e101]
          - paragraph [ref=e102]: A experiência do drift inspira precisão, controle e atenção aos detalhes. As fotos abaixo são conceituais.
        - generic [ref=e103]:
          - article [ref=e104]:
            - img "Retrato conceitual; não representa o piloto real" [ref=e105]
            - generic [ref=e106]:
              - text: Imagem conceitual · substituir antes da publicação
              - heading "Pinão Jr." [level=3] [ref=e107]
              - paragraph [ref=e108]: Piloto Kyoto Drift
              - link "Perfil aguardando conteúdo" [ref=e109] [cursor=pointer]:
                - /url: /equipe
          - article [ref=e112]:
            - img "Retrato conceitual; não representa o piloto real" [ref=e113]
            - generic [ref=e114]:
              - text: Imagem conceitual · substituir antes da publicação
              - heading "Hélio Furukawa" [level=3] [ref=e115]
              - paragraph [ref=e116]: Piloto Kyoto Drift
              - link "Perfil aguardando conteúdo" [ref=e117] [cursor=pointer]:
                - /url: /equipe
        - generic [ref=e120]: OficinaEquipePista
    - region [ref=e121]:
      - generic [ref=e123]:
        - heading "Próxima parada." [level=2] [ref=e125]
        - article [ref=e126]:
          - img "Dois carros conceituais de drift em uma pista fechada durante a noite" [ref=e128]
          - generic [ref=e129]:
            - text: Agenda em atualização
            - heading "Próxima data em breve" [level=3] [ref=e130]
            - paragraph [ref=e131]: Quando a próxima participação for confirmada, data, local, acesso e pilotos aparecerão aqui.
            - generic [ref=e132]:
              - generic [ref=e133]:
                - term [ref=e134]: Data
                - definition [ref=e137]: Em breve
              - generic [ref=e138]:
                - term [ref=e139]: Local
                - definition [ref=e143]: Em breve
              - generic [ref=e144]:
                - term [ref=e145]: Acesso
                - definition [ref=e149]: A confirmar
            - button "Agenda ainda não confirmada" [disabled] [ref=e150]
    - region [ref=e151]:
      - generic [ref=e152]:
        - paragraph [ref=e153]: Avaliação
        - heading "Seu carro pode ser o próximo." [level=2] [ref=e154]
        - paragraph [ref=e155]: Conte o que aconteceu e prepare fotos do veículo para uma avaliação inicial quando o canal comercial for confirmado.
        - generic [ref=e156]:
          - link "Preparar solicitação" [ref=e157] [cursor=pointer]:
            - /url: /contato
          - link "Ver trabalhos" [ref=e158] [cursor=pointer]:
            - /url: /transformacoes
    - region [ref=e159]:
      - generic [ref=e162]:
        - generic [ref=e163]:
          - iframe [ref=e164]
          - generic [ref=e169]: CotiaSP
          - text: Imagem conceitual · substituir antes da publicação
        - generic [ref=e170]:
          - paragraph [ref=e171]: Localização
          - heading "A oficina está em Cotia." [level=2] [ref=e172]
          - paragraph [ref=e173]: Av. Professor Manoel José Pedroso, 853, Parque Bahia, Cotia — SP
          - generic [ref=e174]: Canal comercial em confirmação
          - link "Abrir rota no Maps" [ref=e177] [cursor=pointer]:
            - /url: https://www.google.com/maps/search/?api=1&query=Av.%20Professor%20Manoel%20Jos%C3%A9%20Pedroso%2C%20853%2C%20Parque%20Bahia%2C%20Cotia%20-%20SP
  - contentinfo [ref=e178]:
    - generic [ref=e179]:
      - generic [ref=e180]:
        - link "Kyoto — início" [ref=e181] [cursor=pointer]:
          - /url: /
          - text: K
          - generic [ref=e182]:
            - strong [ref=e183]: KYOTO
            - text: FUNILARIA · PINTURA
        - paragraph [ref=e184]: Da chapa à pista.
      - generic [ref=e185]:
        - paragraph [ref=e186]: Navegação
        - navigation "Navegação de rodapé" [ref=e187]:
          - link "Início" [ref=e188] [cursor=pointer]:
            - /url: /
          - link "Transformações" [ref=e189] [cursor=pointer]:
            - /url: /transformacoes
          - link "Serviços" [ref=e190] [cursor=pointer]:
            - /url: /servicos
          - link "Equipe" [ref=e191] [cursor=pointer]:
            - /url: /equipe
      - generic [ref=e192]:
        - paragraph [ref=e193]: Serviços
        - list [ref=e194]:
          - listitem [ref=e195]: Funilaria
          - listitem [ref=e196]: Pintura automotiva
          - listitem [ref=e197]: Martelinho de ouro
          - listitem [ref=e198]: Polimento técnico
      - generic [ref=e199]:
        - paragraph [ref=e200]: Contato
        - paragraph [ref=e201]: Cotia – SPTelefone e canais aguardando confirmação final.
    - generic [ref=e202]:
      - generic [ref=e203]: © 2026 Kyoto
      - generic [ref=e204]:
        - link "Privacidade" [ref=e205] [cursor=pointer]:
          - /url: /politica-de-privacidade
        - link "Termos de uso" [ref=e206] [cursor=pointer]:
          - /url: /termos-de-uso
```

# Test source

```ts
  8   | 
  9   | test('movimento completo anima hero, reveals e interações da home', async ({
  10  |   page,
  11  | }) => {
  12  |   await page.addInitScript(() => {
  13  |     window.localStorage.setItem('kyoto-motion-preference', 'full')
  14  |   })
  15  |   await page.emulateMedia({ reducedMotion: 'reduce' })
  16  |   await page.goto('/')
  17  | 
  18  |   await expect(page.locator('html')).toHaveAttribute('data-motion', 'full')
  19  |   expect(await animationName(page, '.site-header__inner')).toContain(
  20  |     'kyoto-header-enter',
  21  |   )
  22  |   expect(await animationName(page, '.home-hero__image')).toContain(
  23  |     'kyoto-hero-media',
  24  |   )
  25  |   expect(await animationName(page, '.home-hero h1 span:first-child')).toContain(
  26  |     'kyoto-title-reveal',
  27  |   )
  28  | 
  29  |   const transformation = page.locator('#transformacoes [data-reveal]')
  30  |   await transformation.scrollIntoViewIfNeeded()
  31  |   await expect(transformation).toHaveAttribute('data-reveal-active', 'true')
  32  |   await expect
  33  |     .poll(() =>
  34  |       transformation.evaluate((element) => getComputedStyle(element).opacity),
  35  |     )
  36  |     .toBe('1')
  37  |   expect(
  38  |     await transformation.evaluate(
  39  |       (element) => getComputedStyle(element).transitionDuration,
  40  |     ),
  41  |   ).toContain('0.82s')
  42  |   expect(
  43  |     await animationName(page, '#transformacoes .comparison__handle'),
  44  |   ).toContain('kyoto-handle-nudge')
  45  | 
  46  |   const range = page.locator('.comparison__range')
  47  |   await range.evaluate((element) => {
  48  |     const input = element as HTMLInputElement
  49  |     input.value = '70'
  50  |     input.dispatchEvent(new Event('input', { bubbles: true }))
  51  |   })
  52  |   await expect
  53  |     .poll(() =>
  54  |       page
  55  |         .locator('.comparison')
  56  |         .evaluate((element) =>
  57  |           element.style.getPropertyValue('--comparison-position'),
  58  |         ),
  59  |     )
  60  |     .toBe('70%')
  61  | 
  62  |   await page.locator('#servicos').scrollIntoViewIfNeeded()
  63  |   await expect(page.locator('[data-services-scroll]')).toHaveCount(1)
  64  |   await expect(page.locator('.pin-spacer')).toHaveCount(1)
  65  |   await page.mouse.wheel(0, 700)
  66  |   await expect
  67  |     .poll(() =>
  68  |       page
  69  |         .locator('[data-services-scroll]')
  70  |         .getAttribute('data-active-service'),
  71  |     )
  72  |     .toBe('pintura-automotiva')
  73  | 
  74  |   await page.locator('#equipe').scrollIntoViewIfNeeded()
  75  |   await expect(
  76  |     page.locator('#equipe [data-reveal-kind="pilots"]'),
  77  |   ).toHaveAttribute('data-reveal-active', 'true')
  78  |   expect(await animationName(page, '.pilot-card:first-child')).toContain(
  79  |     'kyoto-rise-in',
  80  |   )
  81  | 
  82  |   await page.locator('#eventos').scrollIntoViewIfNeeded()
  83  |   await expect(
  84  |     page.locator('#eventos [data-reveal-kind="event"]'),
  85  |   ).toHaveAttribute('data-reveal-active', 'true')
  86  |   expect(await animationName(page, '.event-facts div:first-child')).toContain(
  87  |     'kyoto-rise-in',
  88  |   )
  89  | 
  90  |   await page.locator('#contato').scrollIntoViewIfNeeded()
  91  |   await expect(
  92  |     page.locator('#contato [data-reveal-kind="location"]'),
  93  |   ).toHaveAttribute('data-reveal-active', 'true')
  94  |   expect(await animationName(page, '.location-map__pin')).toContain(
  95  |     'kyoto-pin-enter',
  96  |   )
  97  | })
  98  | 
  99  | test('controle ativa movimento mesmo quando o sistema pede redução', async ({
  100 |   page,
  101 | }) => {
  102 |   await page.emulateMedia({ reducedMotion: 'reduce' })
  103 |   await page.goto('/')
  104 | 
  105 |   await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced')
  106 |   await expect(page.locator('[data-services-reduced]')).toHaveCount(1)
  107 | 
> 108 |   await page.getByRole('button', { name: 'Ativar animações' }).click()
      |                                                                ^ Error: locator.click: Test timeout of 45000ms exceeded.
  109 |   await expect(page.locator('html')).toHaveAttribute('data-motion', 'full')
  110 |   await expect(page.locator('[data-services-scroll]')).toHaveCount(1)
  111 | 
  112 |   await page.reload()
  113 |   await expect(page.locator('html')).toHaveAttribute('data-motion', 'full')
  114 |   await expect(page.locator('[data-services-scroll]')).toHaveCount(1)
  115 | })
  116 | 
  117 | test('modo reduzido mantém todo conteúdo visível e sem pin', async ({
  118 |   page,
  119 | }) => {
  120 |   await page.addInitScript(() => {
  121 |     window.localStorage.setItem('kyoto-motion-preference', 'reduced')
  122 |   })
  123 |   await page.emulateMedia({ reducedMotion: 'no-preference' })
  124 |   await page.goto('/')
  125 | 
  126 |   await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced')
  127 |   await expect(page.locator('[data-services-reduced]')).toHaveCount(1)
  128 |   await expect(page.locator('.pin-spacer')).toHaveCount(0)
  129 |   await expect(page.locator('[data-reveal]')).toHaveCount(4)
  130 | 
  131 |   const revealStates = await page
  132 |     .locator('[data-reveal]')
  133 |     .evaluateAll((items) =>
  134 |       items.map((element) => ({
  135 |         opacity: getComputedStyle(element).opacity,
  136 |         transform: getComputedStyle(element).transform,
  137 |         active: element.getAttribute('data-reveal-active'),
  138 |       })),
  139 |     )
  140 |   expect(
  141 |     revealStates.every(
  142 |       ({ opacity, transform, active }) =>
  143 |         opacity === '1' && transform === 'none' && active === 'true',
  144 |     ),
  145 |   ).toBe(true)
  146 | })
  147 | 
```