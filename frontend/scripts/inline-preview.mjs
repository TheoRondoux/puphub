// Folds the built script and stylesheet into dist-preview/index.html.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';

const directory = new URL('../dist-preview/', import.meta.url);
const read = (path) => readFileSync(new URL(path, directory), 'utf8');

const html = read('index.html')
  .replace(/<script type="module" crossorigin src="\.\/([^"]+)"><\/script>/, () => '')
  .replace(/<link rel="stylesheet" crossorigin href="\.\/([^"]+)">/, (_, path) => `<style>${read(path)}</style>`);

const scriptPath = read('index.html').match(/src="\.\/(assets\/[^"]+\.js)"/)[1];
const script = read(scriptPath).replaceAll('</script', '<\\/script');

writeFileSync(
  new URL('index.html', directory),
  html.replace('</body>', () => `<script type="module">${script}</script>\n  </body>`),
);
rmSync(new URL('assets', directory), { recursive: true });
