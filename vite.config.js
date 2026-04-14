import { defineConfig } from 'vite';
import { resolve } from 'path';
import fs from 'fs';

// Auto-discover all HTML files for multi-page build
function getHtmlEntries(dir, base = '') {
  const entries = {};
  const items = fs.readdirSync(dir);
  for (const item of items) {
    const fullPath = resolve(dir, item);
    const relativePath = base ? `${base}/${item}` : item;
    if (fs.statSync(fullPath).isDirectory() && !item.startsWith('.') && item !== 'node_modules' && item !== 'dist') {
      Object.assign(entries, getHtmlEntries(fullPath, relativePath));
    } else if (item.endsWith('.html')) {
      const name = relativePath.replace(/\.html$/, '').replace(/\//g, '-');
      entries[name] = fullPath;
    }
  }
  return entries;
}

export default defineConfig({
  build: {
    rollupOptions: {
      input: getHtmlEntries(resolve(__dirname)),
    },
  },
});
