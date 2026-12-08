// Bundles docs/engine/entry.ts into docs/engine/interveil-engine.js for the site.
// Needs esbuild: `npx esbuild@0.24 --version` once, or install it globally.
import { build } from 'esbuild';
import { fileURLToPath } from 'url';
const here = fileURLToPath(new URL('.', import.meta.url));
await build({
  entryPoints: [here + 'entry.ts'],
  outfile: here + 'interveil-engine.js',
  bundle: true, format: 'esm', platform: 'browser', target: 'es2020', minify: true,
  nodePaths: [here + '../../interveil/node_modules'],
  alias: { fs: here + 'shims/fs.js', crypto: here + 'shims/crypto.js', path: here + 'shims/path.js' },
  define: { 'process.env.NODE_ENV': '"production"', 'process.env.INTERVEIL_MEMORY_MAX_EVENTS': 'undefined' },
  banner: { js: '// Generated from interveil/src by docs/engine/build.mjs. Do not edit.' },
  legalComments: 'none',
});
