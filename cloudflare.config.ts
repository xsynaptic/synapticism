import type { CloudflareConfig } from 'cf/config';

export default {
	worker: {
		assets: { htmlHandling: 'auto-trailing-slash', notFoundHandling: '404-page' },
		compatibilityDate: '2026-08-04',
		domains: ['synapticism.com'],
		name: 'synapticism',
		previewUrls: false,
		workersDev: false,
	},
} satisfies CloudflareConfig;
