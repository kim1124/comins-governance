import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after } from 'node:test';

// Keep every fetch local and exercise an origin/main newer than the checkout.
export function governanceFixture(root) {
  const dir = mkdtempSync(join(tmpdir(), 'comins-governance-'));
  after(() => rmSync(dir, { recursive: true, force: true }));
  const remote = join(dir, 'source');
  const checkout = join(dir, 'checkout');
  const git = (...args) => execFileSync('git', args, {
    cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
  git('init', '-q', '-b', 'main', remote);
  git('-C', remote, 'config', 'user.name', 'comins-ci');
  git('-C', remote, 'config', 'user.email', ['comins-ci', 'users.noreply.github.com'].join('@'));
  for (const path of ['COMINS_CONTRACT.md', 'templates/module', '.codex/agents',
    'docs/agent-roles.md', 'docs/agent-handoff.md', 'scripts', '.agents/skills/comins-reference/scripts']) {
    cpSync(join(root, path), join(remote, path), { recursive: true });
  }
  function commit() {
    git('-C', remote, 'add', '-f', '.');
    git('-C', remote, 'commit', '-qm', 'fixture');
    return git('-C', remote, 'rev-parse', 'HEAD');
  }
  commit();
  git('clone', '-q', remote, checkout);
  function advance(path, contents) {
    writeFileSync(join(remote, path), contents);
    return commit();
  }
  function disconnect() {
    git('-C', checkout, 'remote', 'set-url', 'origin', join(dir, 'missing'));
  }
  return { checkout, advance, disconnect };
}
