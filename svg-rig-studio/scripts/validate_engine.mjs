import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const esbuild = require('esbuild');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const entry = path.join(projectRoot, 'src', 'engine', 'validation', 'cli.ts');

const result = esbuild.buildSync({
  entryPoints: [entry],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'node',
});

const mod = { exports: {} };
new Function('exports', 'require', 'module', result.outputFiles[0].text)(
  mod.exports,
  require,
  mod
);

const exitCode = mod.exports.runCliValidation(projectRoot);
process.exit(exitCode);
