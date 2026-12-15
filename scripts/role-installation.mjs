import { createHash } from 'node:crypto';
import { existsSync, lstatSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const sha = content => createHash('sha256').update(content).digest('hex');
function noSymlink(path) {
  try { if (lstatSync(path).isSymbolicLink()) throw new Error('symlink'); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
}

export function planRoleWrites(target, source, reviewedMigration = false) {
  for (const path of [join(target,'.codex'), join(target,'.codex','agents')]) noSymlink(path);
  const receiptPath = join(target,'.codex','comins-role-installation.json');
  noSymlink(receiptPath);
  const oldReceipt = existsSync(receiptPath) ? JSON.parse(readFileSync(receiptPath,'utf8')) : null;
  const roles = source.entries('.codex/agents').filter(file => /^comins_[a-z_]+\.toml$/.test(file));
  if (!roles.length) throw new Error('missing roles');
  const files = [
    ...roles.map(file => ({ source: `.codex/agents/${file}`, destination: join('.codex', 'agents', file) })),
    { source: 'docs/agent-roles.md', destination: '.codex/agent-roles.md' },
    { source: 'docs/agent-handoff.md', destination: '.codex/agent-handoff.md' },
  ];
  const writes = files.map(file => {
    const path = join(target,file.destination);noSymlink(path);
    const content = source.read(file.source);
    const original = existsSync(path) ? readFileSync(path,'utf8') : null;
    if (original !== null && original !== content && !reviewedMigration) {
      const recorded = oldReceipt?.files?.find(item => item.file === file.destination);
      if (!recorded || recorded.sha256 !== sha(original)) throw new Error('unreviewed drift');
    }
    return { path, content, original };
  });
  const receipt = {
    schemaVersion: 2, source: 'comins-governance',
    sourceRevision: source.revision,
    sourceState: 'origin/main',
    files: files.map((file,index) => ({ file: file.destination, sha256: sha(writes[index].content) })),
    activation: 'requires repository trust and a fresh supported session; not runtime verified',
  };
  writes.push({ path: receiptPath, content: JSON.stringify(receipt,null,2)+'\n', original: existsSync(receiptPath) ? readFileSync(receiptPath,'utf8') : null });
  return { writes, roleCount: roles.length };
}
