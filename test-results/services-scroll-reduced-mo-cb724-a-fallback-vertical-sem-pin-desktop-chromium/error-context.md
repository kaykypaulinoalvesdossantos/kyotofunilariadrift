# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: services-scroll.spec.ts >> reduced motion mostra fallback vertical sem pin
- Location: tests\e2e\services-scroll.spec.ts:254:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 5

- Array []
+ Array [
+   "Refused to apply style from 'http://localhost:3001/_next/static/chunks/3luco5ekoo2p9.css' because its MIME type ('text/plain') is not a supported stylesheet MIME type, and strict MIME checking is enabled.",
+   "Failed to load resource: the server responded with a status of 500 (Internal Server Error)",
+   "Refused to execute script from 'http://localhost:3001/_next/static/chunks/2z84hecf1em9c.js' because its MIME type ('text/plain') is not executable, and strict MIME type checking is enabled.",
+ ]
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
  168 |   await expectActiveContentFits(page)
  169 |   await page.screenshot({
  170 |     path: path.join(evidenceDir, 'desktop-polimento.png'),
  171 |   })
  172 | 
  173 |   await wheelAndSettle(page, 700)
  174 |   await expect(page.locator('#equipe')).toBeInViewport()
  175 |   await page.screenshot({
  176 |     path: path.join(evidenceDir, 'desktop-next-section.png'),
  177 |   })
  178 | 
  179 |   await wheelAndSettle(page, -700)
  180 |   await expectSingleActive(page, sequence[3])
  181 |   await wheelAndSettle(page, -700)
  182 |   await expectSingleActive(page, sequence[2])
  183 |   await page.screenshot({
  184 |     path: path.join(evidenceDir, 'desktop-reverse.png'),
  185 |   })
  186 |   await wheelAndSettle(page, -700)
  187 |   await expectSingleActive(page, sequence[1])
  188 |   await wheelAndSettle(page, -700)
  189 |   await expectSingleActive(page, sequence[0])
  190 | 
  191 |   expect(failedImages).toEqual([])
  192 |   expect(errors).toEqual([])
  193 |   expect(warnings).toEqual([])
  194 | })
  195 | 
  196 | test('mobile mantém um serviço por vez e aceita swipe', async ({ browser }) => {
  197 |   const context = await browser.newContext({
  198 |     baseURL: 'http://localhost:3001',
  199 |     viewport: { width: 390, height: 844 },
  200 |     hasTouch: true,
  201 |     isMobile: true,
  202 |     reducedMotion: 'no-preference',
  203 |   })
  204 |   const page = await context.newPage()
  205 |   const browserIssues: string[] = []
  206 |   page.on('console', (message) => {
  207 |     if (['error', 'warning'].includes(message.type())) {
  208 |       browserIssues.push(`${message.type()}: ${message.text()}`)
  209 |     }
  210 |   })
  211 |   page.on('pageerror', (error) => browserIssues.push(error.message))
  212 |   await page.goto('/')
  213 |   await page.locator('#servicos').scrollIntoViewIfNeeded()
  214 |   await page.waitForTimeout(700)
  215 |   await expectSingleActive(page, sequence[0])
  216 | 
  217 |   await expectActiveContentFits(page)
  218 |   await swipe(page, 680, 240)
  219 |   await expectSingleActive(page, sequence[1])
  220 |   await expectActiveContentFits(page)
  221 |   await expect(page.locator('.services-scroll__visuals')).toBeInViewport()
  222 |   await page.screenshot({ path: path.join(evidenceDir, 'mobile-services.png') })
  223 | 
  224 |   await swipe(page, 680, 240)
  225 |   await expectSingleActive(page, sequence[2])
  226 |   await expectActiveContentFits(page)
  227 |   await swipe(page, 680, 240)
  228 |   await expectSingleActive(page, sequence[3])
  229 |   await expectActiveContentFits(page)
  230 |   await swipe(page, 680, 240)
  231 |   await expect(page.locator('#equipe')).toBeInViewport()
  232 | 
  233 |   await wheelAndSettle(page, -700)
  234 |   await expectSingleActive(page, sequence[3])
  235 |   await swipe(page, 240, 680)
  236 |   await expectSingleActive(page, sequence[2])
  237 |   await swipe(page, 240, 680)
  238 |   await expectSingleActive(page, sequence[1])
  239 |   await swipe(page, 240, 680)
  240 |   await expectSingleActive(page, sequence[0])
  241 |   await swipe(page, 240, 680)
  242 |   await expect(page.locator('#transformacoes')).toBeInViewport()
  243 | 
  244 |   const overflow = await page.evaluate(
  245 |     () =>
  246 |       document.documentElement.scrollWidth >
  247 |       document.documentElement.clientWidth,
  248 |   )
  249 |   expect(overflow).toBe(false)
  250 |   expect(browserIssues).toEqual([])
  251 |   await context.close()
  252 | })
  253 | 
  254 | test('reduced motion mostra fallback vertical sem pin', async ({ page }) => {
  255 |   const errors: string[] = []
  256 |   const warnings: string[] = []
  257 |   page.on('console', (message) => {
  258 |     if (message.type() === 'error') errors.push(message.text())
  259 |     if (message.type() === 'warning') warnings.push(message.text())
  260 |   })
  261 |   page.on('pageerror', (error) => errors.push(error.message))
  262 |   await page.emulateMedia({ reducedMotion: 'reduce' })
  263 |   await page.goto('/')
  264 |   await expect(page.locator('[data-services-reduced]')).toHaveCount(1)
  265 |   await expect(page.locator('[data-services-scroll]')).toHaveCount(0)
  266 |   await expect(page.locator('.services-reduced__item')).toHaveCount(4)
  267 |   await expect(page.locator('.pin-spacer')).toHaveCount(0)
> 268 |   expect(errors).toEqual([])
      |                  ^ Error: expect(received).toEqual(expected) // deep equality
  269 |   expect(
  270 |     warnings.every((warning) =>
  271 |       warning.includes('Reduced Motion enabled on your device'),
  272 |     ),
  273 |   ).toBe(true)
  274 | })
  275 | 
```