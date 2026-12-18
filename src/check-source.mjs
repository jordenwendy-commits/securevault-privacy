// Optional maintainer check. Reads the recorded revision without touching the app checkout.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { android, models, theoremCount } from './source.mjs';

const repository = process.argv[2];
assert(repository, 'Usage: node src/check-source.mjs /path/to/android/repository');
assert.match(android.commit, /^[a-f0-9]{40}$/);
const read = path => execFileSync('git', ['-C', repository, 'show', android.commit+':'+path], {encoding:'utf8'});
assert.equal(read('pubspec.yaml').match(/^version:\s*(\S+)/m)?.[1], android.version);
assert.equal(read('formal/lean-toolchain').trim(), 'leanprover/lean4:v'+android.lean);

const imports = [...read('formal/SecureVaultFormal.lean').matchAll(/^import SecureVaultFormal\.(\w+)/gm)];
assert.deepEqual(imports.map(m=>m[1]), Object.keys(models), 'Review the list of imported models');
for (const [model,expected] of Object.entries(models)) {
  const source = read(`formal/SecureVaultFormal/${model}.lean`);
  const declarations = [...source.matchAll(/^theorem (\S+)/gm)].map(m=>m[1]);
  assert.deepEqual(declarations, expected, 'Review theorem names in '+model);
}
console.log(`Android ${android.version} (${android.commit.slice(0,12)}), Lean ${android.lean}, ${imports.length} models, ${theoremCount} theorem names match.`);
