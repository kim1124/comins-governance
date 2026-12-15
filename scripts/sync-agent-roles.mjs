import { execFileSync } from 'node:child_process';
import { planRoleWrites } from './role-installation.mjs';
import { mkdirSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { latestGovernance } from './governance-source.mjs';

const failure = 'comins-agent-roles: failed\n';
try {
  const args = process.argv.slice(2);
  if (args[0] !== '--target' || !args[1] || args.length > 3 || (args[2] && args[2] !== '--reviewed-migration')) throw new Error('args');
  const target = realpathSync(args[1]);
  const root = execFileSync('git', ['-C', target, 'rev-parse', '--show-toplevel'], { encoding: 'utf8', stdio: ['ignore','pipe','pipe'] }).trim();
  if (realpathSync(root) !== target) throw new Error('not root');
  const { writes, roleCount } = planRoleWrites(target, latestGovernance(), args[2] === '--reviewed-migration');
  // Preflight every managed destination before the first write.
  const applied = [];
  try {
    for (const write of writes) {
      if (write.original === write.content) continue;
      mkdirSync(dirname(write.path),{recursive:true});
      writeFileSync(write.path,write.content,{encoding:'utf8',flag:write.original===null?'wx':'w'});applied.push(write);
    }
  } catch (error) {
    for (const write of applied.reverse()) {
      if (write.original===null) rmSync(write.path,{force:true});
      else writeFileSync(write.path,write.original,'utf8');
    }
    throw error;
  }
  process.stdout.write(`comins-agent-roles: synchronized ${roleCount} roles\n`);
} catch {
  process.stderr.write(failure);process.exitCode=1;
}
