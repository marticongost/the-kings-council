import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { chromium, type Browser, type Page } from 'playwright-core';
import { createServer, type ViteDevServer } from 'vite';
import { cardsCatalog } from '#lib/data/catalog';

const routes = ['/ca/cards', '/en/cards', '/ca/fate-cards', '/en/fate-cards'] as const;

/** Subpixel layout rounding can leave a fraction of a pixel of apparent overflow. */
const tolerancePx = 0.5;

interface RenderedCard {
	id: string;
	route: string;
	height: number;
	contentHeight: number;
}

describe('card layout', () => {
	let server: ViteDevServer;
	let browser: Browser;
	let page: Page;

	beforeAll(async () => {
		server = await createServer({
			cacheDir: 'node_modules/.vite/card-layout-test',
			logLevel: 'error',
			server: { port: 0, host: '127.0.0.1' }
		});
		await server.listen();
		browser = await chromium.launch({ channel: 'chrome', headless: true });
		page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
	}, 60_000);

	afterAll(async () => {
		await page?.close();
		await browser?.close();
		await server?.close();
	});

	it('fits every card inside its height', async () => {
		const baseUrl = server.resolvedUrls?.local[0];
		expect(baseUrl).toBeDefined();

		const rendered: Array<RenderedCard> = [];
		for (const route of routes) {
			await page.goto(new URL(route, baseUrl!).href, { waitUntil: 'networkidle' });
			await page.waitForSelector('[data-card-id]', { state: 'attached' });
			await page.evaluate(async () => {
				await document.fonts.ready;
			});

			rendered.push(
				...(await page.evaluate((route) => {
					return [...document.querySelectorAll<HTMLElement>('[data-card-id]')].map((card) => {
						const height = card.getBoundingClientRect().height;
						const previousHeight = card.style.height;
						const previousAlignSelf = card.style.alignSelf;

						card.style.height = 'auto';
						card.style.alignSelf = 'start';
						const contentHeight = card.getBoundingClientRect().height;
						card.style.height = previousHeight;
						card.style.alignSelf = previousAlignSelf;

						return { id: card.dataset.cardId!, route, height, contentHeight };
					});
				}, route))
			);
		}

		const renderedIds = new Set(rendered.map((card) => card.id));
		const missing = cardsCatalog
			.all('ca')
			.map((card) => card.id)
			.filter((id) => !renderedIds.has(id));
		expect(
			missing,
			'Every card in the catalogue should be rendered on a card listing page'
		).toEqual([]);

		const overflowing = rendered
			.map((card) => ({ ...card, excess: card.contentHeight - card.height }))
			.filter((card) => card.excess > tolerancePx)
			.sort((a, b) => b.excess - a.excess);
		const report = overflowing
			.map((card) => `${card.route} ${card.id}: ${card.excess.toFixed(1)}px over`)
			.join('\n');

		expect(
			overflowing.map((card) => `${card.route} ${card.id}`),
			`Card content exceeds the card height:\n${report}`
		).toEqual([]);
	}, 60_000);
});
