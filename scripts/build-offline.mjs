// Offline build used when Vite is not installed (e.g. sandboxed environments).
// Produces the same dist/ layout as `vite build` using esbuild directly.
import { build } from 'esbuild';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const out = resolve(root, 'dist');
const extraNodePaths = (process.env.NODE_PATH ?? '').split(':').filter(Boolean);

rmSync(out, { recursive: true, force: true });
mkdirSync(resolve(out, 'assets'), { recursive: true });

await build({
  entryPoints: [resolve(root, 'src/main.tsx')],
  bundle: true,
  minify: true,
  format: 'esm',
  target: 'es2022',
  jsx: 'automatic',
  outfile: resolve(out, 'assets/app.js'),
  nodePaths: extraNodePaths,
  define: { 'process.env.NODE_ENV': '"production"', 'import.meta.env.BASE_URL': '"./"', 'import.meta.env.VITE_PRESENTATION_ONLY': JSON.stringify(process.env.VITE_PRESENTATION_ONLY ?? 'false') },
  loader: { '.svg': 'dataurl' },
  logLevel: 'info',
});

cpSync(resolve(root, 'public'), out, { recursive: true });
let html = readFileSync(resolve(root, 'index.html'), 'utf8')
  .replaceAll('%BASE_URL%', './')
  .replace('<script type="module" src="/src/main.tsx"></script>',
    '<script type="module" src="./assets/app.js"></script>');
if (existsSync(resolve(out, 'assets/app.css'))) {
  html = html.replace('</head>', '    <link rel="stylesheet" href="./assets/app.css" />\n  </head>');
}
writeFileSync(resolve(out, 'index.html'), html);
writeFileSync(resolve(out, '404.html'), html);
console.log('Offline build written to dist/');
