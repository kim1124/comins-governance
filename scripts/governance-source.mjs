import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

function git(...args) {
  return execFileSync('git', ['-C', root, ...args], {
    encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
  });
}

// A failed fetch must never fall back to a stale tracking ref or working tree.
export function latestGovernance() {
  const ref = 'refs/remotes/origin/main';
  git('fetch', '--quiet', '--no-tags', '--no-recurse-submodules', '--no-write-fetch-head',
    'origin', 'refs/heads/main:' + ref);
  const revision = git('rev-parse', '--verify', ref + '^{commit}').trim();
  const read = path => git('show', revision + ':' + path);
  const entries = path => git('ls-tree', '-z', '--name-only', revision + ':' + path)
    .split('\0').filter(Boolean);
  if (!read('COMINS_CONTRACT.md').trim()) throw new Error('missing Contract');
  return { revision, read, entries };
}
