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

function copyStandaloneScripts() {
  const filesToCopy = ['script.js', 'search-data.js'];

  return {
    name: 'copy-standalone-scripts',
    writeBundle() {
      const distDir = resolve(__dirname, 'dist');

      for (const fileName of filesToCopy) {
        const sourcePath = resolve(__dirname, fileName);
        const targetPath = resolve(distDir, fileName);

        if (!fs.existsSync(sourcePath)) {
          continue;
        }

        fs.copyFileSync(sourcePath, targetPath);
      }
    },
  };
}

export default defineConfig({
  plugins: [copyStandaloneScripts()],
  build: {
    rollupOptions: {
      input: getHtmlEntries(resolve(__dirname)),
    },
  },
});
