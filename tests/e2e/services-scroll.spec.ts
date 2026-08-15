import { expect, test, type Page } from '@playwright/test'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'

const evidenceDir = path.resolve('test-results', 'services-scroll-evidence')
const sequence = [
  'funilaria',
  'pintura-automotiva',
  'martelinho-de-ouro',
  'polimento-tecnico',
] as const

test.beforeAll(async () => {
  await mkdir(evidenceDir, { recursive: true })
})

async function activeService(page: Page) {
  return page
    .locator('[data-services-scroll]')
    .getAttribute('data-active-service')
}

async function expectSingleActive(page: Page, id: string) {
  await expect(
    page.locator('[data-service-panel][data-service-active="true"]'),
  ).toHaveCount(1)
  await expect(
    page.locator('[data-service-image][data-service-active="true"]'),
  ).toHaveCount(1)
  await expect(
    page.locator(`[data-service-panel][data-service-id="${id}"]`),
  ).toHaveAttribute('data-service-active', 'true')
  await expect.poll(() => activeService(page)).toBe(id)
}

async function wheelAndSettle(page: Page, deltaY: number) {
  await page.mouse.wheel(0, deltaY)
  await page.waitForTimeout(1_050)
}

async function swipe(page: Page, fromY: number, toY: number) {
  await page.locator('[data-service-stage]').evaluate(
    (element, points) => {
      const x = window.innerWidth / 2
      const start = new Touch({
        identifier: 1,
        target: element,
        clientX: x,
        clientY: points.fromY,
      })
      const end = new Touch({
        identifier: 1,
        target: element,
        clientX: x,
        clientY: points.toY,
      })
      element.dispatchEvent(
        new TouchEvent('touchstart', {
          bubbles: true,
          cancelable: true,
          touches: [start],
          changedTouches: [start],
        }),
      )
      element.dispatchEvent(
        new TouchEvent('touchmove', {
          bubbles: true,
          cancelable: true,
          touches: [end],
          changedTouches: [end],
        }),
      )
      element.dispatchEvent(
        new TouchEvent('touchend', {
          bubbles: true,
          cancelable: true,
          changedTouches: [end],
        }),
      )
    },
    { fromY, toY },
  )
  await page.waitForTimeout(1_050)
}

async function expectActiveContentFits(page: Page) {
  const viewport = page.viewportSize()
  expect(viewport).not.toBeNull()
  const controls = await page
    .locator(
      '[data-service-panel][data-service-active="true"] .services-scroll__controls',
    )
    .boundingBox()
  expect(controls).not.toBeNull()
  if (viewport && controls) {
    expect(controls.y + controls.height).toBeLessThanOrEqual(
      viewport.height + 1,
    )
  }
}

test('scrollytelling completo, reverso, imagens e console limpo', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const errors: string[] = []
  const warnings: string[] = []
  const failedImages: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
    if (message.type() === 'warning') warnings.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('response', (response) => {
    if (response.request().resourceType() === 'image' && !response.ok()) {
      failedImages.push(`${response.status()} ${response.url()}`)
    }
  })

  await page.goto('/')
  await page.waitForTimeout(600)
  await page.screenshot({
    path: path.join(evidenceDir, 'desktop-before-services.png'),
  })
  await page.locator('#servicos').scrollIntoViewIfNeeded()
  await page.waitForTimeout(700)

  await expectSingleActive(page, sequence[0])
  await expectActiveContentFits(page)
  await page.screenshot({
    path: path.join(evidenceDir, 'desktop-funilaria.png'),
  })

  const imageSizes = await page
    .locator('[data-service-image] img')
    .evaluateAll((images) =>
      images.map((image) => ({
        width: (image as HTMLImageElement).naturalWidth,
        height: (image as HTMLImageElement).naturalHeight,
        src: (image as HTMLImageElement).currentSrc,
      })),
    )
  expect(imageSizes).toHaveLength(4)
  expect(imageSizes.every(({ width, height }) => width > 0 && height > 0)).toBe(
    true,
  )
  expect(new Set(imageSizes.map(({ src }) => src)).size).toBe(4)

  await page.mouse.wheel(0, 300)
  await page.mouse.wheel(0, 300)
  await page.mouse.wheel(0, 300)
  await expect
    .poll(() => activeService(page), { timeout: 8_000 })
    .toBe(sequence[1])
  await expectSingleActive(page, sequence[1])
  await expectActiveContentFits(page)
  await page.screenshot({ path: path.join(evidenceDir, 'desktop-pintura.png') })

  await wheelAndSettle(page, 700)
  await expectSingleActive(page, sequence[2])
  await expectActiveContentFits(page)
  await page.screenshot({
    path: path.join(evidenceDir, 'desktop-martelinho.png'),
  })

  await wheelAndSettle(page, 700)
  await expectSingleActive(page, sequence[3])
  await expectActiveContentFits(page)
  await page.screenshot({
    path: path.join(evidenceDir, 'desktop-polimento.png'),
  })

  await wheelAndSettle(page, 700)
  await expect(page.locator('#equipe')).toBeInViewport()
  await page.screenshot({
    path: path.join(evidenceDir, 'desktop-next-section.png'),
  })

  await wheelAndSettle(page, -700)
  await expectSingleActive(page, sequence[3])
  await wheelAndSettle(page, -700)
  await expectSingleActive(page, sequence[2])
  await page.screenshot({
    path: path.join(evidenceDir, 'desktop-reverse.png'),
  })
  await wheelAndSettle(page, -700)
  await expectSingleActive(page, sequence[1])
  await wheelAndSettle(page, -700)
  await expectSingleActive(page, sequence[0])

  expect(failedImages).toEqual([])
  expect(errors).toEqual([])
  expect(warnings).toEqual([])
})

test('mobile mantém um serviço por vez e aceita swipe', async ({ browser }) => {
  const context = await browser.newContext({
    baseURL: 'http://localhost:3001',
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'no-preference',
  })
  const page = await context.newPage()
  const browserIssues: string[] = []
  page.on('console', (message) => {
    if (['error', 'warning'].includes(message.type())) {
      browserIssues.push(`${message.type()}: ${message.text()}`)
    }
  })
  page.on('pageerror', (error) => browserIssues.push(error.message))
  await page.goto('/')
  await page.locator('#servicos').scrollIntoViewIfNeeded()
  await page.waitForTimeout(700)
  await expectSingleActive(page, sequence[0])

  await expectActiveContentFits(page)
  await swipe(page, 680, 240)
  await expectSingleActive(page, sequence[1])
  await expectActiveContentFits(page)
  await expect(page.locator('.services-scroll__visuals')).toBeInViewport()
  await page.screenshot({ path: path.join(evidenceDir, 'mobile-services.png') })

  await swipe(page, 680, 240)
  await expectSingleActive(page, sequence[2])
  await expectActiveContentFits(page)
  await swipe(page, 680, 240)
  await expectSingleActive(page, sequence[3])
  await expectActiveContentFits(page)
  await swipe(page, 680, 240)
  await expect(page.locator('#equipe')).toBeInViewport()

  await wheelAndSettle(page, -700)
  await expectSingleActive(page, sequence[3])
  await swipe(page, 240, 680)
  await expectSingleActive(page, sequence[2])
  await swipe(page, 240, 680)
  await expectSingleActive(page, sequence[1])
  await swipe(page, 240, 680)
  await expectSingleActive(page, sequence[0])
  await swipe(page, 240, 680)
  await expect(page.locator('#transformacoes')).toBeInViewport()

  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth,
  )
  expect(overflow).toBe(false)
  expect(browserIssues).toEqual([])
  await context.close()
})

test('reduced motion mostra fallback vertical sem pin', async ({ page }) => {
  const errors: string[] = []
  const warnings: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
    if (message.type() === 'warning') warnings.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('[data-services-reduced]')).toHaveCount(1)
  await expect(page.locator('[data-services-scroll]')).toHaveCount(0)
  await expect(page.locator('.services-reduced__item')).toHaveCount(4)
  await expect(page.locator('.pin-spacer')).toHaveCount(0)
  expect(errors).toEqual([])
  expect(
    warnings.every((warning) =>
      warning.includes('Reduced Motion enabled on your device'),
    ),
  ).toBe(true)
})
