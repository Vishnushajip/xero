import { test, expect, type Page } from '@playwright/test'

async function enter(page: Page) {
  await page.goto('/experience')
  await expect(page.getByRole('button', { name: 'Scroll to explore' })).toBeVisible()
  await expect(page.locator('.loader')).toHaveCount(0)
}
async function chapter(page: Page, position: number) {
  await page.evaluate(
    (p) => window.scrollTo(0, p * document.querySelector('.stage')!.clientHeight),
    position,
  )
}

test('plays the drawing, optical reveal and pullback on a fresh phone load', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/experience', { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('[data-launch="drawing"] .draft-mark')
  await page.waitForFunction(() => {
    const mark = document.querySelector('.draft-mark')
    if (!mark) return false
    const remaining = parseFloat(getComputedStyle(mark).strokeDashoffset)
    return remaining > 0 && remaining < 1
  })
  await page.waitForSelector('[data-launch="lens"] canvas')
  await page.waitForSelector('[data-launch="pullback"] .intro-copy')
  await expect(page.locator('.stage')).toHaveAttribute('data-launch', 'complete')
  await expect(page.locator('.loader')).toHaveCount(0)
  await expect(page.locator('.scroll-cue')).toHaveCSS('opacity', '1')
})

test('Escape and scrolling skip the launch until the next load', async ({ page }) => {
  await page.goto('/experience', { waitUntil: 'domcontentloaded' })
  const stage = page.locator('.stage')
  await page.waitForSelector('[data-launch="drawing"]')
  await page.keyboard.press('Escape')
  await expect(stage).toHaveAttribute('data-launch', 'complete', { timeout: 2000 })
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.waitForSelector('[data-launch="drawing"]')
  await chapter(page, 0.57)
  await expect(stage).toHaveAttribute('data-launch', 'complete', { timeout: 2000 })
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await chapter(page, 0)
  await expect(page.locator('.scroll-cue')).toBeVisible()
  await expect(stage).toHaveAttribute('data-launch', 'complete')
})

test('renders a WebGL scene and traverses the timeline using chapter controls', async ({
  page,
}) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await enter(page)
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  await expect(page.locator('.stage')).toHaveAttribute('data-renderer', 'webgl')
  await expect(page.locator('canvas')).toHaveJSProperty('width', 1440)
  await page.getByRole('button', { name: 'Scroll to explore' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.getByRole('button', { name: 'Proof' }).click()
  await expect(page.getByRole('heading', { name: 'Cognexa' })).toBeVisible()
  await chapter(page, 4.62)
  await expect(page.locator('.project-detail h2')).toHaveText('Tiny Homes SA')
  await expect(page.locator('[data-slide="0"]')).toHaveCSS('transform', /matrix3d/)
  await chapter(page, 3.72)
  await expect(page.locator('.project-detail h2')).toHaveText('Cognexa')
  await page.getByRole('button', { name: 'Calculator' }).click()
  await expect(page.getByRole('slider')).toHaveCount(3)
  await expect(page.locator('.stage')).toHaveAttribute('data-theme', 'light')
  await page.getByRole('button', { name: 'Services' }).click()
  await expect(page.getByRole('heading', { name: 'Websites built for leads' })).toBeVisible()
  await chapter(page, 26.5)
  await expect(page.locator('.cognexa-title')).toBeVisible()
  await page.keyboard.press('End')
  await expect(page.locator('footer')).toBeInViewport()
  await expect(page.locator('.closing-letter').first()).toHaveCSS('fill-opacity', '1')
  await page.keyboard.press('Home')
  await expect(page.getByRole('button', { name: 'Scroll to explore' })).toBeVisible()
  expect(errors).toEqual([])
})

test.describe('controls and reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })
  test('exact value input, keyboard control, units and range limits', async ({ page }) => {
    await enter(page)
    await expect(page.locator('.stage')).toHaveAttribute('data-launch', 'complete')
    await chapter(page, 14.5)
    const amount = page.locator('output')
    await expect(amount).toHaveText('R135,000')
    await page.getByRole('button', { name: 'Edit R2,500' }).click()
    const edit = page.getByRole('spinbutton')
    await edit.fill('5000')
    await edit.press('Enter')
    await expect(amount).toHaveText('R270,000')
    await page.getByRole('combobox', { name: 'Reporting period' }).selectOption('month')
    await expect(amount).toHaveText('R22,500')
    const rates = page.getByRole('slider')
    await rates.nth(2).press('End')
    await expect(amount).toHaveText('R75,000')
    await rates.nth(1).press('Home')
    await expect(amount).toHaveText('R12,500')
    await rates.nth(0).press('Home')
    await expect(amount).toHaveText('R625')
  })

  test('the gallery works without WebGL and preserves reading order', async ({ page }) => {
    await page.addInitScript(() => {
      HTMLCanvasElement.prototype.getContext = () => null
    })
    await enter(page)
    await expect(page.locator('.fallback')).toBeVisible()
    for (const [i, label] of [
      'Cognexa',
      'Tiny Homes SA',
      'Otaku Kulture',
      'Cajee Botes',
      'Vital Socks',
      'Austek Engineering',
      'Peak Leads',
    ].entries()) {
      await chapter(page, 3.72 + i * 0.9)
      await expect(page.locator('.project-detail h2')).toHaveText(label)
      await expect(page.getByRole('link', { name: 'Visit ' + label, exact: true })).toBeVisible()
    }
    await page.getByRole('button', { name: 'Method' }).click()
    await expect(page.getByRole('heading', { name: 'The first 90 days' })).toBeVisible()
  })

  test('mobile menu and responsive layout at common phone and tablet sizes', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await enter(page)
    const burger = page.getByRole('button', { name: 'Open menu' })
    await burger.click()
    const drawer = page.getByRole('dialog')
    await expect(drawer.getByRole('link', { name: 'Web Development' })).toHaveAttribute(
      'href',
      /web-design-south-africa/,
    )
    await page.keyboard.press('Escape')
    await expect(drawer).toBeHidden()
    await expect(burger).toBeFocused()
    for (const [width, height] of [
      [320, 568],
      [375, 667],
      [390, 844],
      [430, 932],
      [768, 1024],
      [844, 390],
      [1280, 720],
    ]) {
      await page.setViewportSize({ width, height })
      await chapter(page, 0)
      await expect(page.getByRole('button', { name: 'Scroll to explore' })).toBeInViewport()
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
        .toBeLessThanOrEqual(width)
      await chapter(page, 0.55)
      await expect(page.locator('.demand-copy .action')).toBeInViewport({ ratio: 0.94 })
      await chapter(page, 14.5)
      await expect(page.getByRole('slider')).toHaveCount(3)
      await expect(page.locator('.calc-link')).toBeInViewport({ ratio: 0.94 })
      await chapter(page, 17)
      await expect(page.locator('.panel--method>p')).toBeInViewport({ ratio: 0.94 })
    }
  })

  test('after the first visit the production site reloads offline and recovers', async ({
    page,
    context,
  }) => {
    await enter(page)
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready
    })
    await expect
      .poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller)))
      .toBe(true)
    await context.setOffline(true)
    await page.reload()
    await expect(page.getByText(/No internet connection/)).toBeVisible()
    await chapter(page, 14.5)
    await expect(page.locator('output')).toHaveText('R135,000')
    await context.setOffline(false)
    await expect(page.getByText(/No internet connection/)).toHaveCount(0)
  })
})
