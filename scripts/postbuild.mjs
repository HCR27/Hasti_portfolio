// GitHub Pages has no SPA rewrites: serving index.html as 404.html lets deep links
// such as /work/monsoon-market resolve client-side.
import { copyFileSync } from 'node:fs'
copyFileSync('dist/index.html', 'dist/404.html')
console.log('postbuild: dist/404.html created')
