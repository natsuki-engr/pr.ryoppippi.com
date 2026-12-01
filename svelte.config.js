import path from 'node:path';
import adapter from '@sveltejs/adapter-cloudflare';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://kit.svelte.dev/docs/integrations#preprocessors
	// for more information about preprocessors
	preprocess: vitePreprocess(),

	compilerOptions: {
		experimental: {
			async: true,
		},
	},

	kit: {
		experimental: {
			remoteFunctions: true,
		},
		typescript: {
			config(config) {
				config.include.push(
					path.join(import.meta.dirname, 'uno.config.ts'),
					path.join(import.meta.dirname, 'cloudflare.config.ts'),
					path.join(import.meta.dirname, 'wrangler.config.ts'),
					path.join(import.meta.dirname, '.cloudflare/types/index.d.ts'),
				);
			},
		},
		// The SvelteKit adapter still reads a Wrangler config to locate its build output.
		adapter: adapter({ config: 'sveltekit.worker.jsonc' }),
	},
};

export default config;
