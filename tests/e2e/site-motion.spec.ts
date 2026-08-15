import { expect, test, type Page } from '@playwright/test'

async function animationName(page: Page, selector: string) {
  return page
    .locator(selector)
    .evaluate((element) => getComputedStyle(element).animationName)
}

test('movimento completo anima hero, reveals e interações da home', async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.localStorage.setItem('kyoto-motion-preference', 'full')
  })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')

  await expect(page.locator('html')).toHaveAttribute('data-motion', 'full')
  expect(await animationName(page, '.site-header__inner')).toContain(
    'kyoto-header-enter',
  )
  expect(await animationName(page, '.home-hero__image')).toContain(
    'kyoto-hero-media',
  )
  expect(await animationName(page, '.home-hero h1 span:first-child')).toContain(
    'kyoto-title-reveal',
  )

  const transformation = page.locator('#transformacoes [data-reveal]')
  await transformation.scrollIntoViewIfNeeded()
  await expect(transformation).toHaveAttribute('data-reveal-active', 'true')
  await expect
    .poll(() =>
      transformation.evaluate((element) => getComputedStyle(element).opacity),
    )
    .toBe('1')
  expect(
    await transformation.evaluate(
      (element) => getComputedStyle(element).transitionDuration,
    ),
  ).toContain('0.82s')
  expect(
    await animationName(page, '#transformacoes .comparison__handle'),
  ).toContain('kyoto-handle-nudge')

  const range = page.locator('.comparison__range')
  await range.evaluate((element) => {
    const input = element as HTMLInputElement
    input.value = '70'
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
  await expect
    .poll(() =>
      page
        .locator('.comparison')
        .evaluate((element) =>
          element.style.getPropertyValue('--comparison-position'),
        ),
    )
    .toBe('70%')

  await page.locator('#servicos').scrollIntoViewIfNeeded()
  await expect(page.locator('[data-services-scroll]')).toHaveCount(1)
  await expect(page.locator('.pin-spacer')).toHaveCount(1)
  await page.mouse.wheel(0, 700)
  await expect
    .poll(() =>
      page
        .locator('[data-services-scroll]')
        .getAttribute('data-active-service'),
    )
    .toBe('pintura-automotiva')

  await page.locator('#equipe').scrollIntoViewIfNeeded()
  await expect(
    page.locator('#equipe [data-reveal-kind="pilots"]'),
  ).toHaveAttribute('data-reveal-active', 'true')
  expect(await animationName(page, '.pilot-card:first-child')).toContain(
    'kyoto-rise-in',
  )

  await page.locator('#eventos').scrollIntoViewIfNeeded()
  await expect(
    page.locator('#eventos [data-reveal-kind="event"]'),
  ).toHaveAttribute('data-reveal-active', 'true')
  expect(await animationName(page, '.event-facts div:first-child')).toContain(
    'kyoto-rise-in',
  )

  await page.locator('#contato').scrollIntoViewIfNeeded()
  await expect(
    page.locator('#contato [data-reveal-kind="location"]'),
  ).toHaveAttribute('data-reveal-active', 'true')
  expect(await animationName(page, '.location-map__pin')).toContain(
    'kyoto-pin-enter',
  )
})

test('controle ativa movimento mesmo quando o sistema pede redução', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')

  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced')
  await expect(page.locator('[data-services-reduced]')).toHaveCount(1)

  await page.getByRole('button', { name: 'Ativar animações' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'full')
  await expect(page.locator('[data-services-scroll]')).toHaveCount(1)

  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'full')
  await expect(page.locator('[data-services-scroll]')).toHaveCount(1)
})

test('modo reduzido mantém todo conteúdo visível e sem pin', async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.localStorage.setItem('kyoto-motion-preference', 'reduced')
  })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')

  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced')
  await expect(page.locator('[data-services-reduced]')).toHaveCount(1)
  await expect(page.locator('.pin-spacer')).toHaveCount(0)
  await expect(page.locator('[data-reveal]')).toHaveCount(4)

  const revealStates = await page
    .locator('[data-reveal]')
    .evaluateAll((items) =>
      items.map((element) => ({
        opacity: getComputedStyle(element).opacity,
        transform: getComputedStyle(element).transform,
        active: element.getAttribute('data-reveal-active'),
      })),
    )
  expect(
    revealStates.every(
      ({ opacity, transform, active }) =>
        opacity === '1' && transform === 'none' && active === 'true',
    ),
  ).toBe(true)
})
