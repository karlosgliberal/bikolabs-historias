import preprocess from 'svelte-preprocess'
import adapter from '@sveltejs/adapter-static'

/** @type {import('@sveltejs/kit').Config} */
const config = {
  kit: {
    // Sitio estático: las páginas se generan al construir y las sirve Caddy desde build/.
    // 404.html es la página de error para las direcciones que no existen.
    adapter: adapter({ fallback: '404.html' }),
  },
  extensions: ['.svelte'],
  preprocess: [
    preprocess({
      postcss: true,
    }),
  ],
}

export default config
