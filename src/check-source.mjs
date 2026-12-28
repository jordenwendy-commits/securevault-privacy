// Optional maintainer check. Reads the recorded revision without touching the app checkout.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { renderAppText } from './legal.mjs';
import { android, models, theoremCount } from './source.mjs';

const repository = process.argv[2];
assert(repository, 'Usage: node src/check-source.mjs /path/to/android/repository');
assert.match(android.commit, /^[a-f0-9]{40}$/);
assert.match(android.uiCommit, /^[a-f0-9]{40}$/);
assert.match(android.logoCommit, /^[a-f0-9]{40}$/);
const read = (path, revision=android.commit) =>
  execFileSync('git', ['-C', repository, 'show', revision+':'+path], {encoding:'utf8'});
assert.equal(read('pubspec.yaml').match(/^version:\s*(\S+)/m)?.[1], android.version);
assert.equal(read('pubspec.yaml',android.uiCommit).match(/^version:\s*(\S+)/m)?.[1], android.version);
assert.equal(read('pubspec.yaml',android.logoCommit).match(/^version:\s*(\S+)/m)?.[1], android.version);
const launcher = execFileSync('git', ['-C', repository, 'show',
  android.logoCommit + ':android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png']);
assert(launcher.equals(readFileSync(new URL('../assets/securevault.png', import.meta.url))),
  'Android launcher artwork changed. Review the animated logo against the new icon.');
assert.match(android.legalCommit, /^[a-f0-9]{40}$/);
const consent = read('lib/services/terms_consent.dart',android.legalCommit);
assert.equal(consent.match(/static const currentVersion = '([^']+)'/)?.[1], android.legalVersion,
  'Review the consent version and all localized legal pages');
const backupService = read('lib/services/folder_backup_service.dart', android.legalCommit);
assert.match(backupService, /static const keepAutomatic = 5;/,
  'Review automatic backup retention on the comparison and privacy pages');
const legalRoot = 'docs/legal/' + android.legalVersion + '/';
const localesOnWeb = readdirSync(new URL('../terms/',import.meta.url)).filter(name=>name.endsWith('.html'));
for (const page of localesOnWeb) {
  const tag = page.slice(0,-5);
  const locale = ({'zh-Hant':'zh','zh-Hans':'zh_Hans'})[tag] || tag;
  const strings = JSON.parse(read('lib/l10n/app_' + locale + '.arb', android.legalCommit));
  for (const type of ['terms','privacy']) {
    const archive = read(legalRoot+type+'_'+locale+'.md',android.legalCommit).trim();
    assert.equal(strings[type+'Content'].trim(), archive, 'Archived Android text differs for '+page);
    const web = readFileSync(new URL('../'+type+'/'+page, import.meta.url), 'utf8');
    const copy = web.match(/<article data-app-version="([^"]+)">\n([\s\S]*?)\n<\/article>/);
    assert.equal(copy?.[1], type==='terms' ? android.termsVersion : android.legalVersion, 'Wrong version in '+type+'/'+page);
    assert.equal(copy[2], renderAppText(archive), 'App text differs in '+type+'/'+page);
    const previous = read('docs/legal/2026-12-21/'+type+'_'+locale+'.md',android.legalCommit).trim();
    const savedPage = readFileSync(new URL('../archive/2026-12-21/'+type+'/'+page,import.meta.url),'utf8');
    assert(savedPage.includes('<article data-app-version="2026-12-21">\n'+renderAppText(previous)+'\n</article>'));
    if (type === 'terms') assert.equal(archive, previous, 'Terms changed for '+page);
    if (type === 'privacy') {
      for (const date of ['2026-12-22','2026-12-25']) {
        const oldPrivacy = read('docs/legal/'+date+'/privacy_'+locale+'.md',android.legalCommit).trim();
        const savedPrivacy = readFileSync(new URL('../archive/'+date+'/privacy/'+page,import.meta.url),'utf8');
        assert(savedPrivacy.includes('<article data-app-version="'+date+'">\n'+renderAppText(oldPrivacy)+'\n</article>'),
          'Review the '+date+' privacy archive for '+page);
      }
      const notes = web.split('</details>').at(-1);
      for (const n of [5,6,7]) {
        const extra = archive.split('## ')[n].trim().split('\n\n').slice(2);
        assert.equal(extra.length,n===6?1:2);
        for (const paragraph of extra) assert(notes.includes(renderAppText(paragraph)));
      }
      for (const n of [2,5,8]) {
        const paragraph = archive.split('## ')[n].split('\n\n')[1];
        assert(notes.includes(renderAppText(paragraph).slice(0,-4)), 'Review privacy details in '+page);
      }
    }
  }
}
console.log('Checked the in-app consent version and '+localesOnWeb.length+' archived locale pairs.');
// The optional manual sign-in lesson uses the same revision as the policy.
for (const [lang,suffix] of [['en',''],['zh','.zh-Hant']]) {
  const strings = JSON.parse(read('lib/l10n/app_'+lang+'.arb',android.legalCommit));
  const guide = readFileSync(new URL('../guide'+suffix+'.html',import.meta.url),'utf8');
  const steps = guide.match(/<details class="personal-info manual-login">([\s\S]*?)<\/details>/)?.[1];
  for (const key of ['newLoginTitle','newLoginUseAsAccount','newLoginUseAsPassword','newLoginSave','newLoginDiscard']) {
    const label = strings[key].replaceAll("'",'&#39;');
    assert(steps?.includes('<b>'+label+'</b>'), 'Check '+lang+' manual login label '+key);
  }
}
// Publish only the strings referenced by the HTML mockups. Dynamic sample
// values, Android system dialogs and the demo website remain separate.
const template = ['./screens.mjs','./guide.mjs'].map(file=>readFileSync(new URL(file,import.meta.url),'utf8')).join('\n');
const keys = [...new Set([...template.matchAll(/\bui\('([\w]+)'/g)].map(m=>m[1]))].sort();
const locales = ['en','zh'].map(lang=>{
  const arb = JSON.parse(read(`lib/l10n/app_${lang}.arb`,android.uiCommit));
  const folder = lang==='en'?'values':'values-zh-rTW';
  const xml = read(`android/app/src/main/res/${folder}/strings.xml`,android.uiCommit);
  arb.autofill_fill_with_app = xml.match(/<string name="autofill_fill_with_app">([^<]+)<\/string>/)?.[1];
  return arb;
});
const lines = keys.map(key=>{
  const pair = locales.map(locale=>locale[key]);
  assert(pair.every(v=>typeof v==='string' && v.trim()), 'Missing Android string '+key);
  return `  ${key}: ${JSON.stringify(pair)}`;
});
const file = new URL('./ui-text.mjs',import.meta.url);
const output = '// Generated by src/check-source.mjs --write-labels from the recorded Android revision.\n'+
  'export const messages = {\n'+lines.join(',\n')+'\n};\n';
if (process.argv.includes('--write-labels')) writeFileSync(file,output);
assert(readFileSync(file,'utf8')===output, 'Android labels differ. Review the changes and regenerate with --write-labels.');
console.log(`Checked ${keys.length} label pairs against Android resources (${android.uiCommit.slice(0,12)}).`);
assert.equal(read('formal/lean-toolchain').trim(), 'leanprover/lean4:v'+android.lean);

const imports = [...read('formal/SecureVaultFormal.lean').matchAll(/^import SecureVaultFormal\.(\w+)/gm)];
assert.deepEqual(imports.map(m=>m[1]), Object.keys(models), 'Review the list of imported models');
for (const [model,expected] of Object.entries(models)) {
  const source = read(`formal/SecureVaultFormal/${model}.lean`);
  const declarations = [...source.matchAll(/^(?:theorem|lemma) (\S+)/gm)].map(m=>m[1]);
  assert.deepEqual(declarations, expected, 'Review theorem names in '+model);
}
console.log(`Android ${android.version} (${android.commit.slice(0,12)}), Lean ${android.lean}, ${imports.length} models, ${theoremCount} theorem names match.`);
