import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { android, models, theoremCount } from './source.mjs';
import { messages } from './ui-text.mjs';
import { labels } from './ui-labels.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const html = dir => readdirSync(dir).filter(name => name.endsWith('.html'));
const pages = html(root).map(file => join(root,file));
assert.equal(pages.length, 10);

for (const section of ['privacy', 'terms']) {
  const dir = join(root,section);
  const files = html(dir);
  assert.equal(files.length, 13, 'Check the supported legal languages');
  pages.push(...files.map(file => join(dir,file)));
  const last = join(root,'archive','2026-12-21',section);
  const privacyHistory = [['2026-12-25','2026-12-22'], ['2026-12-22','2026-12-21']];
  if (section === 'privacy') {
    for (const [date] of privacyHistory) {
      assert.deepEqual(html(join(root,'archive',date,'privacy')).sort(), files.sort());
    }
  }
  assert.deepEqual(html(last).sort(), files.sort());
  const prior = join(root,'archive','2026-12-19',section);
  const older = join(root,'archive','2026-12-18',section);
  assert.deepEqual(html(older).sort(), files.sort());
  assert.deepEqual(html(prior).sort(), files.sort());
  for (const file of files) {
    pages.push(join(last,file), join(prior,file), join(older,file));
    const previous = readFileSync(join(last,file),'utf8');
    assert(previous.includes('../../2026-12-19/'+section+'/'+file));
    assert(previous.includes('<article data-app-version="2026-12-21">'));
    const archived = readFileSync(join(prior,file),'utf8');
    assert(archived.includes('../../2026-12-18/'+section+'/'+file));
    assert(archived.includes('<article data-app-version="2026-12-19">'));
    const body = readFileSync(join(dir,file), 'utf8');
    const notice = section==='privacy' ? privacyHistory[0][0] : '2026-12-19';
    const version = section==='privacy' ? android.legalVersion : android.termsVersion;
    assert(body.includes('../archive/'+notice+'/'+section+'/'+file));
    assert(body.includes('<article data-app-version="'+version+'">'));
    const article = page => page.match(/<article [^>]+>([\s\S]*?)<\/article>/)[1];
    if (section === 'terms') assert.equal(article(body),article(archived),'Terms text must stay unchanged in '+file);
    const notes = body.split('</details>').at(-1);
    if (section === 'privacy') {
      for (const [date,priorDate] of privacyHistory) {
        const saved = join(root,'archive',date,'privacy',file);
        pages.push(saved);
        const oldPolicy = readFileSync(saved,'utf8');
        assert(oldPolicy.includes('../../'+priorDate+'/privacy/'+file));
        assert(oldPolicy.includes('<article data-app-version="'+date+'">'));
      }
      const autofill = article(body).split('<h2>')[5].split('<p>');
      assert.equal(autofill.length,4,'Check the three Autofill paragraphs in '+file);
      const typedLogin = '<p>'+autofill[2].trim();
      assert(typedLogin.includes('10') && notes.includes(typedLogin), 'Check the new login disclosure in '+file);
      const deviceCheck = article(body).split('\n').filter(line => line.includes('Chrome'));
      assert.equal(deviceCheck.length,1,'Review the Chrome disclosure in '+file);
      assert(notes.includes(deviceCheck[0]),'Match the Chrome disclosure in '+file);
      assert(notes.lastIndexOf('class="prior-notice"') > notes.lastIndexOf('</p>'),
        'Keep the archive link after the current notice in '+file);
      assert(notes.includes('30') && notes.includes('5'), 'Check Autofill and backup retention in '+file);
      assert(!notes.includes('2026-12-17'));
    }
  }
}
for (const name of html(join(root,'terms'))) {
  const terms = readFileSync(join(root,'terms',name),'utf8');
  const policy = readFileSync(join(root,'privacy',name),'utf8');
  assert(terms.includes('id="refunds"') && terms.includes('https://support.google.com/googleplay/answer/2479637'),name);
  assert(policy.includes(android.legalVersion), 'Check the app policy date in '+name);
  for (const page of [policy,terms]) {
    assert(page.includes(page===terms ? android.termsVersion : android.webNotice) && page.includes('mailto:securevault.faradaylab@gmail.com'),name);
    assert.equal((page.match(/aria-current="page"/g)||[]).length,1);
  }
}
for (const file of pages) {
  const content = readFileSync(file, 'utf8');
  const ids = [...content.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'Duplicate IDs in ' + file);
  for (const [,target] of content.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https:|mailto:)/.test(target)) continue;
    const [path, hash] = target.split('#');
    const destination = path ? join(dirname(file),path) : file;
    assert(existsSync(destination), file + ' → ' + target);
    if (hash) assert(readFileSync(destination,'utf8').includes('id="' + hash + '"'), file + ' → ' + target);
  }
}
const template = ['src/screens.mjs','src/guide.mjs'].map(file=>readFileSync(join(root,file),'utf8')).join('\n');
const keys = [...new Set([...template.matchAll(/\bui\('(\w+)'/g)].map(m=>m[1]))].sort();
assert.deepEqual(Object.keys(messages),keys,'Regenerate the Android label catalog');
for (const [key,pair] of Object.entries(messages)) {
  assert(pair.length===2 && pair.every(s=>typeof s==='string' && s.trim()),'Missing translation for '+key);
  const slots = s => (s.match(/\{\w+\}/g)||[]).sort();
  assert.deepEqual(slots(pair[0]),slots(pair[1]),'Mismatched placeholders for '+key);
}
for (const weight of ['Regular','Medium','Bold']) {
  assert(existsSync(join(root,'assets','roboto-'+weight+'.woff')), 'Missing local Roboto '+weight);
}
// Check that lesson shortcuts, progress links and phone highlights stay in sync.
let sharedSteps;
for (const suffix of ['', '.zh-Hant']) {
  const guide = readFileSync(join(root,'guide'+suffix+'.html'),'utf8');
  const sections = [...guide.matchAll(/<section id="([^"]+)" class="walk[^>]+>([\s\S]*?)<\/section>/g)];
  const ids = sections.map(([,id])=>id);
  const views = new Map(sections.map(([,id,step])=>[id,step]));
  const ui = labels(suffix?(_,zh)=>zh:en=>en);
  for (const [step,label,values] of [
    ['create-5','verificationProgress'], ['create-6','drawPatternFirst',{count:4}],
    ['password-2','iconFromPhotos'], ['password-2','iconFromInstalledApp'], ['password-9','identityField'], ['password-13','photosTitle'],
    ['autofill-5','autofill_fill_with_app'], ['backup-2','backupFolderChoose'],
    ['rekey-3','changeWordsIntro'], ['rekey-8','changeWordsDone'],
    ['rekey-11','backupFolderChange'], ['rekey-12','backupFolderComplete'],
    ['security-5','rootBlockSubtitle']
  ]) assert(views.get(step)?.includes(ui(label,values)),'Check Android '+label+' on '+step);
  // Check the written instructions independently of labels in the simulated phone.
  const instructions = id => views.get(id).split('<div class="demo">')[0];
  assert(instructions('autofill-5').includes('href="#password-6"') && views.get('password-6').includes('sv-copy-view'));
  for (const [id,key] of [['autofill-2','security'], ['security-4','screenGuardSecureTitle'], ['security-6','autoLockTimeout']]) {
    assert(instructions(id).includes(ui(key)), 'Check the instruction label on '+id);
  }
  assert(instructions('password-2').includes(ui('iconFromInstalledApp')), 'Check the app picker label');
  const manual = instructions('autofill-5').match(/<details class="personal-info manual-login">([\s\S]*?)<\/details>/)?.[1];
  assert.equal(manual?.match(/<li>/g)?.length,3,'Check the manual sign-in steps');
  assert(manual.includes(suffix ? '10 分鐘' : '10 minutes'));
  assert(manual.includes(suffix ? '既有平台不變' : 'leaves existing platforms unchanged'));
  const personal = instructions('autofill-5').match(/<details class="personal-info">([\s\S]*?)<\/details>/)?.[1];
  assert.equal(personal?.match(/<li>/g)?.length,4,'Keep the optional personal info steps separate from sign-in');
  for (const phrase of suffix
    ? ['新增欄位','個人資料','用 SecureVault 填入個人資料','新增個人資料','新增一筆','儲存並填入','填入']
    : ['Add Field','Personal info','Fill personal info with SecureVault','Add personal info','New entry','Save and fill','Fill']) {
    assert(personal.includes('<b>'+phrase+'</b>'),'Check the personal info label '+phrase);
  }
  assert(personal.includes(suffix?'只會填這一格':'only that box') && personal.includes(suffix?'取消':'cancel'),
    'Confirm the destination and explain single-field filling');
  assert(personal.includes(suffix?'先儲存':'saves the field before') &&
    personal.includes(suffix?'取消填入，剛儲存的欄位仍會留在保管庫':'Canceling here leaves a newly saved field in your vault'),
    'Explain the effect of canceling after saving a new field');
  const suggestion = views.get('autofill-5').match(/<div class="sv-suggest">([\s\S]*?)<\/div>/)?.[1];
  assert(suggestion?.includes('src="assets/securevault.png"') && suggestion.includes('alt=""') &&
    suggestion.includes(ui('autofill_fill_with_app')), 'Keep the local decorative logo and fill label together');
  const fields = views.get('password-9').split('class="sv-field-menu"')[1];
  assert(fields?.includes(ui('identityField')) &&
    fields.indexOf(ui('personalInfoField')) > fields.indexOf(ui('identityField')));
  for (const id of ['security-3','security-4','security-5']) {
    const screen = views.get(id).split('class="demo"')[1];
    const names = ['screenGuardBlurTitle','clipboardAutoClearTitle','clipboardAutoClearSubtitle','rootBlockTitle'];
    const positions = names.map(key => screen.indexOf(ui(key)));
    assert(positions.every((at,i) => at >= 0 && (!i || at > positions[i-1])), 'Wrong protection order on '+id);
  }
  const picker = instructions('autofill-7');
  assert(picker.includes(ui('autofillNewPassword')) && picker.includes('shop.example.com'));
  const target = picker.split('<details')[0];
  for (const key of ['autofillConfirmTitle','autofillConfirmFill','autofillConfirmRemember']) {
    assert(target.includes('<b>'+ui(key)+'</b>'), 'Show the optional destination check before choosing a field: '+key);
  }
  assert(target.includes(suffix ? '不會記住新網站' : 'saves no new site'), 'Explain cancellation before choosing a field');
  assert(instructions('autofill-10').includes(ui('autofillConfirmFill')), 'A one-time choice may prompt again');
  assert(!guide.includes('sv-manual') && !guide.includes('manual-pick'), 'Remove the separate manual entry');
  const choices = picker.match(/<details class="personal-info field-choices">([\s\S]*?)<\/details>/)?.[1];
  for (const key of ['autofillOtherFields','autofillManualConfirmTitle','autofillManualFillThisBox']) {
    assert(choices?.includes(ui(key)), 'Check the field selection instructions for '+key);
  }
  for (const term of suffix ? ['帳號','密碼','PIN','API 金鑰','文字','個人資料','錢包助記詞','加密貨幣地址']
                            : ['account','password','PIN','API key','text','personal info','Wallet recovery phrases','cryptocurrency addresses']) {
    assert(choices.includes(term), 'Check the field list for '+term);
  }
  assert(choices.includes(suffix ? '讀書會暱稱' : 'club nickname'), 'Use the low-risk text field example');
  const demo = id => views.get(id).split('<div class="demo">')[1];
  assert(!demo('autofill-7').includes(ui('autofillNewPassword')), 'An account box cannot create a password');
  const newPassword = picker.match(/<details class="personal-info new-password">([\s\S]*?)<\/details>/)?.[1];
  assert(newPassword, 'Missing new password help');
  const steps = [
    ui('autofillNewPassword'), ui('autofillSaveNew'),
    ui('autofillReplacePassword',{name:'Example Shop'}),
    ui('autofillReplaceWhich'), ui('autofillReplaceFieldPlace',{number:2}),
    ui('autofillSaveAndFill'), ui('autofillFillMadePassword')
  ].map(label => newPassword.indexOf('<b>'+label+'</b>'));
  assert(steps.every((at,i) => at >= 0 && (!i || at > steps[i-1])), 'Check the order of save and recovery steps');
  assert(newPassword.includes(ui('autofillSaveTo')) && newPassword.includes(suffix ? '紀錄保留上限為 0' : 'history limit set to 0'), 'Check the platform choice and history limit');
  const [closeEditor, separate, multi, mismatch, visible] = suffix
    ? ['關閉編輯頁', '另存，保留原本的資料', '取消取代', '欄名與所選不符', '顯示在畫面上，請取消']
    : ['close the edit screen', 'save it separately', 'one tap selects more than one field', 'check the field name. Cancel if it doesn’t match', 'password would be visible'];
  assert(newPassword.includes(closeEditor) && newPassword.indexOf(closeEditor) < steps[0], 'Finish editing before changing a password');
  assert(newPassword.slice(steps[1],steps[2]).includes(separate), 'Explain how to preserve the original entry');
  assert(newPassword.slice(steps[4],steps[5]).includes(multi), 'Stop before saving an ambiguous selection');
  const confirmation = newPassword.slice(steps[5], steps[6]).split('<b>'+ui('autofillUseSaved')+'</b>')[0];
  for (const term of [ui('autofillManualConfirmTitle'), mismatch, visible]) {
    assert(confirmation.includes(term), 'Explain when to cancel before retrying a saved password');
  }
  const failed = confirmation.indexOf(suffix ? '關閉自動填入畫面' : 'Close Autofill');
  const retry = confirmation.indexOf(suffix ? '已儲存但未填入' : 'Saved but not filled?');
  assert(failed >= 0 && retry > failed, 'Distinguish an unsaved password from a saved one before retrying');
  const returned = newPassword.split('</ol>')[1];
  for (const key of ['autofillCheckReplace','autofillCheckKeep']) {
    assert(returned.includes('<b>'+ui(key)+'</b>'), 'Use the Android form response button for '+key);
  }
  assert(returned.includes(suffix ? '提示出現後平台資料沒有變動' : 'entry hasn’t changed since the prompt opened'));
  assert(returned.includes(suffix ? '捨棄表單回傳的密碼' : 'discards the form’s value'));
  const changed = returned.split('</p>').find(p => p.includes(suffix
    ? '確認期間平台資料有變動' : 'The platform changed while you were deciding'));
  assert(changed?.includes(suffix ? '沒有改存表單回傳的密碼' : 'didn’t save the password the form sent back'),
    'Explain that the form password was not saved when the platform changed');
  const checkEntry = changed.indexOf(suffix ? '核對帳號和密碼欄位' : 'check the account and password field');
  assert(checkEntry >= 0 && changed.indexOf(suffix ? '官方網站' : 'official site') > checkEntry,
    'Check the vault entry before testing the login on the official site');
  const saved = ui('autofillUseSaved');
  assert(newPassword.split('<ol>')[0].includes(saved), 'Explain the saved field option for both boxes');
  assert(newPassword.slice(steps.at(-2),steps.at(-1)).includes(saved) && newPassword.slice(steps.at(-1)).includes(saved),
    'Keep the saved field option for retry and confirmation');
  for (const id of ['autofill-7','autofill-10']) {
    const platforms = demo(id);
    const order = ['autofillCheckTarget','searchHint','autofillSuggested'].map(key=>platforms.indexOf(ui(key)));
    assert(order.every((at,i) => at >= 0 && (!i || at > order[i-1])), 'Check platform selection on '+id);
    assert(platforms.includes('sv-picker-view') && !platforms.includes('sv-sheet'));
  }
  assert(instructions('autofill-8').includes(ui('autofillNoSuggestion')));
  for (const id of ['autofill-8','autofill-11']) {
    const sheet = demo(id).split('<div class="sv-sheet">')[1];
    assert(sheet?.includes(ui('autofillWhichValueIn',{platform:'Example Shop'})) && sheet.includes(ui('autofillManualPickNote')));
    const [suggested,other] = sheet.split(ui('autofillSuggested'))[1].split(ui('autofillOtherFields'));
    const [account,passwords] = id==='autofill-8' ? [suggested,other] : [other,suggested];
    assert(account.includes(ui('newLoginAccount')) && !account.includes('class="icon i-pass"'));
    assert.equal(passwords.match(/class="icon i-pass"/g)?.length,2,'Show both password choices together');
    assert(suggested.includes('sv-target') && !other.includes('sv-target'), 'Highlight the suggested field to tap');
  }
  const inputs = id => [...demo(id).matchAll(/<div class="sv-input">([^<]*)<\/div>/g)].map(m=>m[1]);
  assert.deepEqual(inputs('autofill-5'), ['', '']);
  const [email, secret] = inputs('autofill-12');
  assert(email?.endsWith('@example.com') && /^•+$/.test(secret));
  assert.deepEqual(inputs('autofill-9'), [email, ''], 'Choosing the account must leave the password empty');
  assert(demo('autofill-9').indexOf('sv-suggest') > demo('autofill-9').lastIndexOf('sv-input'));
  assert(demo('autofill-9').includes(ui('autofill_fill_with_app')));
  assert(!demo('autofill-12').includes('sv-suggest'));
  const elsewhere = instructions('backup-4');
  assert(elsewhere.includes(ui('backupFolderBackUpElsewhere')) && elsewhere.includes('Drive'));
  assert(elsewhere.includes(suffix ? '沒有讀回' : 'does not read the file back'));
  assert(!elsewhere.includes(ui('backupFolderComplete')), 'A system save is not a checked folder backup');
  const checked = instructions('rekey-12');
  assert(checked.includes(ui('backupFolderComplete')) && checked.includes(suffix ? '確認上傳' : 'confirm the upload'));
  assert.equal((guide.match(/class="hint-toggle" aria-pressed="true" hidden/g)||[]).length,ids.length-1);
  assert(views.get('password-7')?.includes('sv-editCourse-view'), 'Check the multiple-password tutorial link');
  assert(views.get('password-12')?.includes('sv-photoAdd-view'), 'Check the photo tutorial link');
  assert(views.get('password-12').includes('<a href="#autofill">'), 'Keep the optional photo lesson skippable');
  assert(views.get('password-13')?.includes('src="assets/recipe.svg"'), 'Use the local recipe sample');
  assert.deepEqual(ids.filter(id=>!id.includes('-')), ['create','password','autofill','backup','reminders','rekey','size','security']);
  for (const [id,view] of Object.entries({
    'size-2':'sizeSetting','size-3':'sizeDialog','size-4':'largeList',security:'settingsSecurity',
    'security-2':'unlockOptions','security-3':'highMode','security-4':'screenGuard',
    'security-5':'rootGuard','security-6':'timer','security-7':'advanced'
  })) assert(views.get(id)?.includes('sv-'+view+'-view'), 'Missing '+view+' demonstration');
  assert(views.get('reminders-3')?.includes('sv-intervalMenu-view'));
  assert(views.get('reminders-6')?.includes('sv-dueSheet-view'));
  assert(views.get('rekey-4')?.includes('sv-confirmPattern-view'));
  assert(views.get('rekey-12')?.includes('sv-backupChecked-view'));
  const home = readFileSync(join(root,'index'+suffix+'.html'),'utf8');
  assert.equal((home.match(/<button aria-pressed="(?:true|false)" aria-controls="feature-/g)||[]).length,10);
  assert.equal((home.match(/<button type="button" data-size=/g)||[]).length,3);
  const entries = [...(home+guide).matchAll(/<div class="sv-item">([\s\S]*?)<\/div><\/div>/g)];
  assert(entries.length>10 && entries.every(([,body])=>!/<time|\d{4}-\d{2}-\d{2}/.test(body)), 'Unique sample logins should have no creation date');
  const verification = readFileSync(join(root,'verification'+suffix+'.html'),'utf8');
  assert(verification.includes(android.commit.slice(0,12)) && verification.includes(android.version));
  assert.equal((verification.match(/<li><code>/g)||[]).length,theoremCount);
  for (const [model,names] of Object.entries(models)) {
    const example = verification.split(`<section id="${model}">`)[1]?.split('</section>')[0];
    const body = example ?? verification.split(`<details class="theorem-list" id="${model}">`)[1]?.split('</details>')[0];
    if (!example) {
      assert(body?.includes('<summary>'), 'Missing index for '+model);
      assert.deepEqual([...body.matchAll(/<li><code>([^<]+)<\/code><\/li>/g)].map(m=>m[1]),names);
      continue;
    }
    assert(body && verification.includes(`href="#${model}"`), 'Missing Lean model '+model);
    const representative = body.match(/<code>([^<]+)<\/code>/)?.[1];
    assert(names.some(name=>model+'.'+name===representative), 'Check featured theorem for '+model);
    assert.deepEqual([...body.matchAll(/<li><code>([^<]+)<\/code><\/li>/g)].map(m=>m[1]),names);
  }
  for (const chapter of ['reminders','rekey','size','security']) {
    assert(home.includes(`href="guide${suffix}.html#${chapter}"`), 'Missing homepage lesson ' + chapter);
  }
  if (sharedSteps) assert.deepEqual(ids, sharedSteps, 'Step URLs differ between languages');
  sharedSteps = ids;
  assert(!/<(form|input|textarea|video|iframe)\b|contenteditable/i.test(guide), 'Keep demos input-free');
  sections.forEach(([,id,step],i)=>{
    const next = ids[(i+1)%ids.length];
    assert(step.includes('class="button primary" href="#'+next+'"'), 'Next step for ' + id);
    assert(step.includes('href="#'+id+'" aria-current="step"'), 'Progress for ' + id);
    if (i === ids.length-1) return;
    assert(step.includes('class="demo-next" href="#'+next+'"'), 'Demo link for ' + id);
    assert.equal((step.match(/class="sv-target"/g)||[]).length, 1, 'Highlight for ' + id);
  });
}
console.log('Checked ' + sharedSteps.length + ' tutorial steps in both languages.');

for (const suffix of ['', '.zh-Hant']) {
  const page = readFileSync(join(root,'compare'+suffix+'.html'),'utf8');
  assert(page.includes('aria-labelledby="compare-prompt"'));
  assert.doesNotMatch(page, /<a\s[^>]*href="(?:https?:)?\/\//i, 'Keep comparison links on site');
  const options = [...page.matchAll(/<article class="comparison" id="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
  assert.deepEqual(options.map(match=>match[1]), ['browser','cloud','family','file','own-cloud']);
  for (const [,id,body] of options) {
    assert(page.includes(`href="#${id}" aria-controls="${id}"`), 'Missing selector for ' + id);
    assert(body.includes(`href="guide${suffix}.html#`), 'Missing tutorial for ' + id);
    const strengths = body.match(/<tbody>\s*<tr class="advantages">([\s\S]*?)<\/tr>/)?.[1];
    assert(strengths, 'Lead with strengths for ' + id);
    assert.equal((strengths.match(/<td>[^<]+<\/td>/g)||[]).length,2, 'Explain both use cases for ' + id);
    assert.equal((body.match(/scope="row"/g)||[]).length,11, 'Missing comparison criteria for ' + id);
    assert.equal((body.match(/<td>/g)||[]).length,22, 'Incomplete columns for ' + id);
    for (const chapter of ['reminders','rekey']) {
      assert(body.includes(`class="row-lesson" href="guide${suffix}.html#${chapter}"`), 'Missing row link for ' + id);
    }
    for (const answer of ['vault-key','backup-check']) {
      assert(body.includes(`href="index${suffix}.html#${answer}"`), 'Missing explanation for ' + id);
    }
    assert(body.includes(`href="guide${suffix}.html#backup"`), 'Missing restore lesson for ' + id);
    assert(!body.includes('undefined'), 'Missing translated value for ' + id);
  }
}

for (const [name,lang] of [['index.html','en'], ['index.zh-Hant.html','zh-Hant']]) {
  const home = readFileSync(join(root,name), 'utf8');
  const hero = home.match(/<section class="hero"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert(hero?.replace(/<[^>]*>/g,'').includes('We can’t lose what we never hold.'), 'Missing brand line in ' + name);
  assert(hero.includes('href="terms/'+lang+'.html#refunds"') && hero.includes('href="#sensitive-data"'));
  assert(home.includes('<details id="backup-check"') && home.includes('<details id="support-data"'));
  assert(home.includes('<details id="vault-storage"'), 'Missing vault storage explanation in ' + name);
  const key = home.match(/<details id="vault-key"[^>]*>([\s\S]*?)<\/details>/)?.[1];
  for (const term of ['UID','Linux','SELinux','source.android.com/docs/security/app-sandbox']) {
    assert(key?.includes(term), 'Missing ' + term + ' in the Android isolation explanation in ' + name);
  }
  const story = home.match(/<section id="safe"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert(story && home.includes('assets/safe.js') && home.includes('assets/safe.css'), 'Missing vault animation in ' + name);
  const panels = [...story.matchAll(/<div id="(safe-part-\d+)">([\s\S]*?)<\/div>/g)];
  assert.deepEqual(panels.map(([,id,body])=>{
    assert(story.includes(`aria-controls="${id}"`) && body.includes('<h3>'), 'Missing animation heading or control for ' + id);
    return (body.match(/<li><strong>[^<]+<\/strong><p>[^<]+<\/p><\/li>/g) || []).length;
  }), [3,4], 'Keep the backup and daily access steps readable without JavaScript');
  assert(!/<(form|input|textarea|video|iframe)\b|contenteditable/i.test(story), 'Keep the animation input-free');
  assert(hero.includes('href="#logo"'), 'Missing link to the logo story in ' + name);
  const logo = home.match(/<section id="logo"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  const steps = ['pattern','biometric','hardware','dek'];
  assert.deepEqual([...logo.matchAll(/<li class="(\w+)">/g)].map(m=>m[1]), steps);
  assert.deepEqual([...logo.matchAll(/class="layer (\w+)"/g)].map(m=>m[1]).reverse(), steps);
  assert(logo.includes('>DEK</text>') && logo.includes('>AES-256</text>'));
  assert(logo.includes('class="logo-note"') && logo.includes('id="logo-art"'));
  assert.equal((logo.match(/aria-controls="logo-art"/g)||[]).length, 2);
  assert(!/<(form|input|textarea|video|iframe)\b|contenteditable/i.test(logo));
  assert.equal((home.match(/data-page="privacy" href="#privacy"/g) || []).length, 1);
  const policy = readFileSync(join(root,'privacy',lang + '.html'), 'utf8');
  const paragraphs = [...policy.matchAll(/<p>.*?<\/p>/g)].map(m => m[0]).filter(p => !p.includes('../terms/'));
  assert(paragraphs.length > 10);
  for (const paragraph of paragraphs) assert(home.includes(paragraph), 'Outdated privacy policy in ' + name);
  assert.equal((home.match(/href="privacy\//g) || []).length,14);
}
console.log('Checked links, anchors and policy text across ' + pages.length + ' pages.');
const readme = readFileSync(join(root,'README.md'),'utf8');
assert([android.commit,android.uiCommit,android.logoCommit,android.legalCommit,android.legalVersion,android.webNotice,android.version].every(s=>readme.includes(s)), 'Update the source revisions in README.md');
console.log('Checked the Android revision and ' + theoremCount + ' theorem names in both languages.');
