import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(new URL('..', import.meta.url).pathname);
const sourceDir = resolve(root, 'sources/911bl');
const source = readFileSync(resolve(sourceDir, 'main.js'), 'utf8');
const manifest = JSON.parse(readFileSync(resolve(sourceDir, 'manifest.json'), 'utf8'));
const hash = 'sha256-' + createHash('sha256').update(source, 'utf8').digest('base64');

manifest.update = {
  ...(manifest.update ?? {}),
  url: 'https://my-name-is-alan.github.io/idj-plugins/packages/911bl.idjplugin',
};
manifest.integrity = {
  ...(manifest.integrity ?? {}),
  files: { [manifest.entry]: hash },
};

writeFileSync(
  resolve(root, 'packages/911bl.idjplugin'),
  JSON.stringify({ manifest, files: { [manifest.entry]: source } }, null, 2) + '\n',
);
writeFileSync(resolve(sourceDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
