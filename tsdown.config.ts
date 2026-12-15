import { defineConfig } from 'tsdown';

import manifest from './package.json' with { type: 'json' };

export default defineConfig({
  entry: { index: 'src/index.ts', cli: 'src/cli.ts' },
  format: ['esm', 'cjs'],
  fixedExtension: false,
  dts: true,
  clean: true,
  sourcemap: true,
  treeshake: true,
  minify: false,
  // The CLI reports the version it was published as.
  define: { __CLI_VERSION__: JSON.stringify(manifest.version) },
});
