import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { chmodSync, existsSync, mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { governanceFixture } from './helpers/governance-source.mjs';

const root=dirname(dirname(fileURLToPath(import.meta.url)));
const source = governanceFixture(root);
const script=join(source.checkout,'scripts/sync-agent-roles.mjs');
const expected={comins_orchestrator:['gpt-6-astra','medium'],comins_planner:['gpt-6.2-sol','high'],comins_architect:['gpt-6-astra','high'],comins_explorer:['gpt-6.2-sol','high'],comins_worker:['gpt-6.2-sol','medium'],comins_debugger:['gpt-6-astra','high'],comins_verifier:['gpt-6.2-sol','medium'],comins_reviewer:['gpt-6.2-sol','high'],comins_integrator:['gpt-6-astra','high'],comins_operator:['gpt-6.2-sol','medium']};
function fixture(fn){const path=mkdtempSync(join(tmpdir(),'comins-roles-'));try{execFileSync('git',['init','--quiet',path],{stdio:'ignore'});fn(path)}finally{rmSync(path,{recursive:true,force:true})}}
function run(target,...args){return spawnSync(process.execPath,[script,'--target',target,...args],{encoding:'utf8'});}

test('explicit task profiles separate execution from independent review',()=>{
 const files=readdirSync(join(root,'.codex/agents')).filter(f=>f.startsWith('comins_')&&f.endsWith('.toml'));
 assert.deepEqual(files.sort(),Object.keys(expected).map(n=>n+'.toml').sort());
 for(const [name,[model,effort]] of Object.entries(expected)){
  const text=readFileSync(join(root,'.codex/agents',name+'.toml'),'utf8');
  assert.ok(text.includes(`name = "${name}"`));assert.ok(text.includes(`model = "${model}"`));assert.ok(text.includes(`model_reasoning_effort = "${effort}"`));assert.ok(text.includes(`plan_mode_reasoning_effort = "${effort}"`));assert.match(text,/\.codex\/agent-handoff\.md/);
 }
 assert.match(readFileSync(join(root,'.codex/agents/comins_reviewer.toml'),'utf8'),/sandbox_mode = "read-only"/);
 assert.match(readFileSync(join(root,'.codex/agents/comins_verifier.toml'),'utf8'),/do not edit the product, weaken assertions/i);
 assert.match(readFileSync(join(root,'.codex/agents/comins_operator.toml'),'utf8'),/existing authorization/i);
});

test('installs idempotent project roles and receipts without touching unrelated agents',()=>fixture(target=>{
 const dir=join(target,'.codex/agents');mkdirSync(dir,{recursive:true});writeFileSync(join(dir,'user.toml'),'# unrelated\n');
 assert.equal(run(target).status,0);
 const receiptPath=join(target,'.codex/comins-role-installation.json'),first=readFileSync(receiptPath,'utf8'),receipt=JSON.parse(first);
 assert.equal(receipt.schemaVersion, 2);
 assert.ok(!Object.hasOwn(receipt, 'contractVersion'));
 assert.equal(receipt.sourceState, 'origin/main');
 assert.equal(receipt.files.length, 12);
 for(const file of receipt.files)assert.equal(createHash('sha256').update(readFileSync(join(target,file.file))).digest('hex'),file.sha256);
 assert.equal(run(target).status,0);assert.equal(readFileSync(receiptPath,'utf8'),first);assert.equal(readFileSync(join(dir,'user.toml'),'utf8'),'# unrelated\n');
}));

test('role guide copies, installed hashes and documented model assignments agree',()=>{
 const guide=readFileSync(join(root,'docs/agent-roles.md'),'utf8');
 assert.equal(readFileSync(join(root,'.codex/agent-roles.md'),'utf8'),guide);
 const rows=[...guide.matchAll(/^\|[^\n]+\| `(comins_[a-z_]+)` \| ([^|]+) \| (low|medium|high) \|/gm)];
 assert.equal(rows.length,Object.keys(expected).length);
 for(const [,name,label,effort] of rows){
  assert.ok(['Astra','Sol'].includes(label.trim()));
  assert.deepEqual([label.trim()==='Astra'?'gpt-6-astra':'gpt-6.2-sol',effort],expected[name]);
 }
 assert.doesNotMatch(guide,/\b(?:Sol|Astra|Opus) \d|\bgpt-\d[\w.]*-(?:sol|astra)\b/i);
 const receipt=JSON.parse(readFileSync(join(root,'.codex/comins-role-installation.json'),'utf8'));
 assert.ok(!Object.hasOwn(receipt, 'contractVersion'));
 assert.match(receipt.sourceRevision, /^[0-9a-f]{40}$/);
 assert.equal(receipt.sourceState,'checkout-profile');
 assert.deepEqual(receipt.files.map(f=>f.file).sort(),[
  ...Object.keys(expected).map(name=>`.codex/agents/${name}.toml`),'.codex/agent-roles.md','.codex/agent-handoff.md',
 ].sort());
 const shallow = execFileSync('git', ['-C', root, 'rev-parse', '--is-shallow-repository'], { encoding: 'utf8' }).trim() === 'true';
 for (const file of receipt.files) {
  const installed = readFileSync(join(root, file.file));
  assert.equal(createHash('sha256').update(installed).digest('hex'), file.sha256);
  if (!shallow) {
   const path = file.file.replace(/^\.codex\/agent-/, 'docs/agent-');
   const original = execFileSync('git', ['-C', root, 'show', receipt.sourceRevision + ':' + path]);
   assert.deepEqual(installed, original);
  }
 }
});

test('Claude leads and directs Codex for cross-verification and delegated work',()=>{
 const guide=readFileSync(join(root,'docs/agent-roles.md'),'utf8').replace(/\s+/g,' ');
 assert.match(guide,/Claude Opus is the main agent/);
 assert.match(guide,/Claude Opus writes the implementation and its regression tests/);
 for(const name of ['explorer','planner','reviewer'])assert.match(guide,new RegExp('\\| Claude Opus/high \\| `comins_'+name+'` \\| Sol \\| high \\|'));
 for(const name of ['worker','verifier','operator'])assert.match(guide,new RegExp('\\| Codex, directed by Claude \\| `comins_'+name+'` \\| Sol \\| medium \\|'));
 assert.match(guide,/Use live web search actively when research needs facts outside the repository/);
 assert.match(guide,/when one of those is performed, cross-verify it/);
 assert.match(readFileSync(join(root,'.codex/agents/comins_worker.toml'),'utf8'),/Product implementation and its regression tests belong to the lead/);
 assert.match(readFileSync(join(root,'.codex/agents/comins_debugger.toml'),'utf8'),/the lead writes the fix/);
 assert.match(guide,/adopts only confirmed ones/);
 assert.match(guide,/Do not bypass approvals or the sandbox/);
 const contract=readFileSync(join(root,'COMINS_CONTRACT.md'),'utf8').replace(/\s+/g,' ');
 assert.match(contract,/Claude Opus leads and directs Codex CLI/);
});

test('documented Codex command runs as written with the caller model and brief',()=>fixture(target=>{
 const example=readFileSync(join(root,'docs/agent-roles.md'),'utf8').match(/```sh\n(env -i [\s\S]+?codex exec[\s\S]+?)```/)?.[1];
 assert.ok(example);
 const bin=join(target,'bin');mkdirSync(bin);
 const codex=join(bin,'codex');writeFileSync(codex,'#!/bin/sh\n[ -z "${FAKE_TOKEN+x}" ] || echo inherited\nprintf \'%s\\n\' "$@"\n');chmodSync(codex,0o755);
 const result=spawnSync('sh',['-c',example],{encoding:'utf8',cwd:target,env:{PATH:bin+':'+process.env.PATH,HOME:target,MODEL_ID:'model',BRIEF:'two words',FAKE_TOKEN:'fake'}});
 assert.equal(result.status,0,result.stderr);
 assert.deepEqual(result.stdout.trimEnd().split('\n'),['exec','--ephemeral','--sandbox','read-only','-m','model','-c','model_reasoning_effort=high','-c','web_search="live"','two words']);
}));

test('orchestrator launcher passes medium execution and planning while preserving caller arguments',()=>fixture(target=>{
 const bin=join(target,'bin');mkdirSync(bin);
 const codex=join(bin,'codex');writeFileSync(codex,'#!/bin/sh\n[ -z "${FAKE_TOKEN+x}" ] || echo inherited\nprintf \'%s\\n\' "$@"\n');chmodSync(codex,0o755);
 const result=spawnSync('sh',[join(root,'scripts/comins-orchestrator.sh'),'--help','two words'],{
  encoding:'utf8',env:{PATH:bin+':'+process.env.PATH,HOME:target,FAKE_TOKEN:'fake'},
 });
 assert.equal(result.status,0,result.stderr);
 assert.deepEqual(result.stdout.trimEnd().split('\n'),['--model','gpt-6-astra','-c','model_reasoning_effort="medium"','-c','plan_mode_reasoning_effort="medium"','--help','two words']);
}));

test('refuses unreviewed or locally drifted roles before partially installing other files',()=>fixture(target=>{
 const role=join(target,'.codex/agents/comins_worker.toml');mkdirSync(dirname(role),{recursive:true});writeFileSync(role,'# custom existing role\n');
 assert.equal(run(target).status,1);assert.equal(readFileSync(role,'utf8'),'# custom existing role\n');assert.equal(existsSync(join(target,'.codex/agent-roles.md')),false);
 assert.equal(run(target,'--reviewed-migration').status,0);writeFileSync(role,'# local drift\n');assert.equal(run(target).status,1);assert.equal(readFileSync(role,'utf8'),'# local drift\n');
}));

test('rejects symlinked destinations and non-root targets without writing through them',()=>fixture(target=>{
 const outside=mkdtempSync(join(tmpdir(),'comins-roles-outside-'));
 try{mkdirSync(join(target,'.codex'));symlinkSync(outside,join(target,'.codex/agents'),'dir');assert.equal(run(target,'--reviewed-migration').status,1);assert.deepEqual(readdirSync(outside),[]);mkdirSync(join(target,'nested'));assert.equal(run(join(target,'nested')).status,1);assert.equal(existsSync(join(target,'nested/.codex')),false)}finally{rmSync(outside,{recursive:true,force:true})}
}));

test('records the exact main revision, ignores local labels and preserves installs on fetch failure', () => fixture(target => {
 const path = 'docs/agent-roles.md';
 const latest = readFileSync(join(root, path), 'utf8') + '\nLatest main.\n';
 writeFileSync(join(source.checkout, path), 'Local draft');
 writeFileSync(join(source.checkout, 'COMINS_CONTRACT.md'), '# Comins Contract v999.0\n');
 const revision = source.advance(path, latest);
 assert.equal(run(target).status, 0);
 const receiptPath = join(target, '.codex/comins-role-installation.json');
 const receipt = JSON.parse(readFileSync(receiptPath, 'utf8'));
 assert.equal(receipt.sourceRevision, revision);
 assert.equal(readFileSync(join(target, '.codex/agent-roles.md'), 'utf8'), latest);
 for (const entry of receipt.files) {
  const original = entry.file.replace(/^\.codex\/agent-/, 'docs/agent-');
  const blob = execFileSync('git', ['-C', source.checkout, 'show', revision + ':' + original]);
  assert.equal(createHash('sha256').update(blob).digest('hex'), entry.sha256);
 }
 const legacy = JSON.stringify({ ...receipt, schemaVersion: 1, contractVersion: 'v1.0' });
 writeFileSync(receiptPath, legacy);
 assert.equal(run(target).status, 0);
 assert.deepEqual(JSON.parse(readFileSync(receiptPath, 'utf8')), receipt);
 source.disconnect();
 assert.equal(run(target).status, 1);
 assert.deepEqual(JSON.parse(readFileSync(receiptPath, 'utf8')), receipt);
}));
