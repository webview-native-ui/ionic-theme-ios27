import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';

const theme = JSON.parse(readFileSync('package.json', 'utf8'));
const path = 'demo/package-lock.json';
const lock = JSON.parse(readFileSync(path, 'utf8'));
const entry = lock.packages[`node_modules/${theme.name}`];
assert.equal(entry?.resolved, 'file:..', 'Expected the demo to install the root theme');
entry.version = theme.version;
writeFileSync(path, JSON.stringify(lock, null, 2) + '\n');
