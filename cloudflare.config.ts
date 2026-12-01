import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'pr-ryoppippi',
		compatibilityDate: '2025-06-19',
		compatibilityFlags: [
			'nodejs_compat',
		],
		entrypoint: '.cloudflare/worker.js',
		cache: {
			enabled: true,
		},
		assets: {
			htmlHandling: 'drop-trailing-slash',
			runWorkerFirst: false,
		},
		env: {
			ASSETS: bindings.assets(),
		},
	},
});
