import { defineConfig } from 'astro/config';
import tryAdmin from './scripts/try-admin.mjs';

export default defineConfig({
  // Set this to the real domain before going live, so shared links show a picture.
  site: 'https://tiem-hoa-cua-linh.pages.dev',
  prefetch: { prefetchAll: true },
  devToolbar: { enabled: false },
  vite: { plugins: [tryAdmin()] }, // local test page: /admin/test.html
});
