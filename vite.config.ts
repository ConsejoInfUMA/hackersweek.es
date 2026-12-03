import adapter from '@sveltejs/adapter-static';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { sveltekit } from '@sveltejs/kit/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    enhancedImages(),
    mdsvex({
      templates: {
        article: '#lib/layouts/ArticleLayout.svelte',
        main: '#lib/layouts/MainLayout.svelte'
      }
    }),
    sveltekit({
      // See https://svelte.dev/docs/kit/adapters for more information about adapters.
      adapter: adapter({
        fallback: '404.html'
      }),

      extensions: ['.svelte', '.svx'],

      paths: {
        base: process.argv.includes('dev') ? '' : process.env.BASE_PATH as '/'
      }
    })
  ],
	build: {
		target: 'esnext'
	}
});
