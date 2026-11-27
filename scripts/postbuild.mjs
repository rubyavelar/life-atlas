// GitHub Pages: serve the SPA shell for unknown paths. Routing is hash-based
// (#/travel), so refreshing any screen already works; 404.html is a safety net.
import { copyFileSync } from 'node:fs';
copyFileSync('dist/index.html', 'dist/404.html');
console.log('dist/404.html created');
