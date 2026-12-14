import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

/**
 * Publishes the IndexNow key at the site root.
 *
 * IndexNow only accepts a submission when the key file is reachable at
 * https://<host>/<key>.txt, so the key has to travel with the export. The key
 * itself lives in data/indexnow.key; this script copies it into public/ where
 * the static export picks it up.
 */
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const keyPath = join(root, 'data', 'indexnow.key');

if (!existsSync(keyPath)) {
  console.error('data/indexnow.key is missing. Create it with 8-128 hex characters, for example:');
  console.error('  node -e "console.log(require(\'crypto\').randomBytes(16).toString(\'hex\'))" > data/indexnow.key');
  process.exit(1);
}

const key = readFileSync(keyPath, 'utf8').trim();
if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
  console.error(`data/indexnow.key holds an invalid key: ${JSON.stringify(key)}`);
  process.exit(1);
}

const target = join(root, 'public', `${key}.txt`);
writeFileSync(target, `${key}\n`);
console.log(`IndexNow key published at public/${key}.txt`);
