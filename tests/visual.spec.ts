import { test, expect } from '@playwright/test';
import fs from 'node:fs';

const round = process.env.QA_ROUND || 'round-1';
const pages = [
  { name: 'home', path: './' },
  { name: 'portfolio', path: 'portfolio/' },
  { name: 'service', path: 'diseno-web-autoadministrable/' },
  { name: 'contact', path: 'contacto/' }
];
const viewports = [
  { name: 'desktop', width: 1440, height: 1000 },
  { name: 'tablet', width: 820, height: 1180 },
  { name: 'mobile', width: 390, height: 844 }
];

test('visual matrix', async ({ page }) => {
  fs.mkdirSync(`qa/${round}`, { recursive: true });
  const findings: Record<string, unknown>[] = [];
  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    for (const item of pages) {
      await page.goto(item.path, { waitUntil: 'networkidle' });
      await expect(page.locator('main h1').first()).toBeVisible();
      for (const image of await page.locator('main img[loading="lazy"]').all()) {
        await image.scrollIntoViewIfNeeded();
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: `qa/${round}/${item.name}-${viewport.name}.png`, fullPage: true });
      findings.push(await page.evaluate(({ pageName, viewportName }) => ({
        page: pageName,
        viewport: viewportName,
        title: document.title,
        h1: document.querySelector('h1')?.textContent?.trim(),
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        images: [...document.images].map(i => ({ src: i.currentSrc, complete: i.complete, naturalWidth: i.naturalWidth })).filter(i => !i.complete || i.naturalWidth === 0),
        linksWithoutNames: [...document.querySelectorAll('a')].filter(a => !a.textContent?.trim() && !a.getAttribute('aria-label')).length
      }), { pageName: item.name, viewportName: viewport.name }));
    }
  }
  fs.writeFileSync(`qa/${round}/findings.json`, JSON.stringify(findings, null, 2));
  expect(findings.every((f: any) => !f.horizontalOverflow && f.images.length === 0)).toBeTruthy();
});

test('navigation, menu and form states', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  await page.getByRole('button', { name: 'Menú' }).click();
  await expect(page.getByRole('navigation', { name: 'Navegación principal' })).toHaveClass(/is-open/);
  await page.goto('contacto/');
  await page.getByRole('button', { name: 'Preparar consulta' }).click();
  await expect(page.getByRole('status')).toContainText('Revisá');
});

test('all public routes, metadata and reduced motion', async ({ page }) => {
  const routes = [
    './', 'diseno-web-autoadministrable/', 'tiendas-online/', 'marketing-digital/', 'posicionamiento-web/',
    'portfolio/', 'casos-de-exito/', 'testimonios/', 'contacto/', 'blog/', 'blog/diseno-web-profesional/',
    'blog/tiendas-online/', 'blog/diseno-web-profesional/formulario-contacto-que-convierte/',
    'blog/diseno-web-profesional/mejorar-velocidad-sitio-web/', 'blog/diseno-web-profesional/preparar-contenido-sitio-web/',
    'blog/seo/renovacion-de-sitio-web-2026-seo-conversion/', 'blog/tiendas-online/como-crear-fichas-de-producto-que-venden/',
    'blog/tiendas-online/que-necesitas-para-lanzar-tu-tienda-online/', 'blog/tiendas-online/tienda-online-a-medida-o-plataforma/'
  ];
  const consoleErrors: string[] = [];
  page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });
  for (const route of routes) {
    const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
    expect(response?.status(), route).toBe(200);
    await expect(page.locator('main h1')).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /^https:\/\/ideamosestudio\.github\.io\/ideamos-next\//);
  }
  expect(consoleErrors).toEqual([]);
  await page.goto('./');
  const motion = await page.locator('.button--orange').first().evaluate((element) => getComputedStyle(element).transitionDuration);
  expect(parseFloat(motion)).toBeLessThanOrEqual(0.01);
});
