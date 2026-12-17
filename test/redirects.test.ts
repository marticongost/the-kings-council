import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { chromium, type Browser, type BrowserContext, type Page } from 'playwright-core';
import { createServer, type ViteDevServer } from 'vite';

describe('locale redirects', () => {
	let server: ViteDevServer;
	let browser: Browser;
	let context: BrowserContext | undefined;
	let page: Page;
	let baseUrl: string;

	beforeAll(async () => {
		server = await createServer({
			cacheDir: 'node_modules/.vite/redirects-test',
			logLevel: 'error',
			server: { port: 0, host: '127.0.0.1' }
		});
		await server.listen();
		baseUrl = server.resolvedUrls!.local[0].replace(/\/$/, '');
		browser = await chromium.launch({ channel: 'chrome', headless: true });
	}, 60_000);

	afterAll(async () => {
		await context?.close();
		await page?.close();
		await browser?.close();
		await server?.close();
	});

	async function openPage(locale: string, storedLocale?: string): Promise<Page> {
		await context?.close();
		context = await browser.newContext({ locale });
		if (storedLocale) {
			await context.addInitScript((value) => {
				try {
					localStorage.setItem('the-kings-council:locale', value);
				} catch {
					// about:blank has no storage; the script runs again on the target origin.
				}
			}, storedLocale);
		}
		page = await context.newPage();
		return page;
	}

	it('uses the browser language when no locale was selected before', async () => {
		const page = await openPage('ca-ES');
		await page.goto(`${baseUrl}/cards/accountant?filter=law`, {
			waitUntil: 'domcontentloaded'
		});
		await page.waitForURL(/\/ca\/cards\/accountant\?filter=law$/);
		expect(page.url()).toBe(`${baseUrl}/ca/cards/accountant?filter=law`);
	}, 30_000);

	it('falls back to English for unsupported browser languages', async () => {
		const page = await openPage('fr-FR');
		await page.goto(`${baseUrl}/rules`, { waitUntil: 'domcontentloaded' });
		await page.waitForURL(/\/en\/rules$/);
		expect(page.url()).toBe(`${baseUrl}/en/rules`);
	}, 30_000);

	it('prefers the stored locale over the browser language', async () => {
		const page = await openPage('ca-ES', 'en');
		await page.goto(`${baseUrl}/`, { waitUntil: 'domcontentloaded' });
		await page.waitForURL(/\/en\/rules$/);
		expect(page.url()).toBe(`${baseUrl}/en/rules`);
	}, 30_000);

	it('stores the locale chosen in the language switcher', async () => {
		const page = await openPage('ca-ES');
		await page.goto(`${baseUrl}/ca/rules`, { waitUntil: 'networkidle' });
		await page.getByRole('link', { name: 'English' }).click();
		await page.waitForURL(/\/en\/rules$/);
		const stored = await page.evaluate(() => localStorage.getItem('the-kings-council:locale'));
		expect(stored).toBe('en');
	}, 30_000);

	it('remembers the last visited locale when it is changed via the URL', async () => {
		const page = await openPage('fr-FR');
		await page.goto(`${baseUrl}/ca/rules`, { waitUntil: 'networkidle' });
		await page.waitForFunction(() => localStorage.getItem('the-kings-council:locale') === 'ca');

		await page.goto(`${baseUrl}/cards/accountant`, { waitUntil: 'domcontentloaded' });
		await page.waitForURL(/\/ca\/cards\/accountant$/);
		expect(page.url()).toBe(`${baseUrl}/ca/cards/accountant`);
	}, 30_000);
});
