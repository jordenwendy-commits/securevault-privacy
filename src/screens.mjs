import { icon } from './material.mjs';
import { labels } from './ui-labels.mjs';

// HTML illustrations only. These components never read, generate or copy data.
const palette = ['2563eb','15803d','c2410c','db2777','b45309','7c3aed','dc2626','0f766e','0e7490','4338ca','78350f','475569'];
const automatic = title => palette[title[0].toUpperCase().charCodeAt(0)%6];
const entries = [
  ['Gmail', '#7c3aed'], ['Example Shop', '#db2777'], ['Netflix', '#2563eb'],
  ['GitHub', '#15803d'], ['Spotify', '#c2410c']
];
const sample = 'demo.user@example.com';
const backup = 'secure_vault_backup_20260518_0941.svbackup';
const repeat = (n, draw) => Array.from({length:n}, (_,i)=>draw(i)).join('');
const logo = `<div class="sv-logo">${icon('emblem')}${icon('check')}</div>`;

function item(i, drag=true, entry=entries[i], due=false) {
  const [name,color] = entry;
  return `<div class="sv-item">${drag?'<i class="sv-grip"></i>':''}<b style="background:${color}">${name[0]}</b>
    <div><strong>${due?icon('update'):''}${name}</strong><small>${sample}</small></div></div>`;
}
const group = (title,body) => `<div class="sv-section">${title}</div><div class="sv-group">${body}</div>`;
const sheet = body => `<div class="sv-fade"><div class="sv-sheet">${body}</div></div>`;
const keyHead = (title,desc,img='key') => `<div class="sv-head">${icon(img)}<div><strong>${title}</strong><small>${desc}</small></div></div>`;
const bar = (name, tail='', back='arrow') => `<div class="sv-bar">${icon(back)}<span>${name}</span>${tail}</div>`;
const field = (label,value,img,tail='') => `<small>${label}</small><div class="sv-field">${icon(img)}<span>${value}</span>${tail}</div>`;
const row = (img,title,desc='',end='') => `<div class="sv-row">${icon(img)}<div>${title}${desc?`<small>${desc}</small>`:''}</div>${end}</div>`;
const toggle = '<i class="sv-toggle"></i>';
const radio = on => `<i class="sv-radio ${on?'on':''}"></i>`;
const call = (label,cls='') => `<div class="sv-call ${cls}">${label}</div>`;
const warn = text => `<div class="sv-warn">${icon('info')}${text}</div>`;

export function screen(t, name, highlight=false) {
  const ui = labels(t);
  // The guide link receives pointer events only over this highlight.
  const target = (html,active=true) => highlight && active
    ? `<div class="sv-target">${html}</div>` : html;
  const create = ui('createNewVault');
  const restore = ui('restoreFromBackup');
  const noShot = ui('seedWarning');
  const words = ui('seedInstructions');
  const start = ui('startVerification');
  const add = icon('plus') + ui('add');
  const fill = ui('autofillTitle');
  const folder = ui('backupFolderTitle');
  const save = ui('save');
  const account = ui('accountEmail');
  const secret = ui('password');
  const secure = ui('secureFields');
  const mask = '••••••••••••';
  const empty = `<div class="sv-empty">${icon('openFolder')}${ui('vaultIsEmpty')}${call(add,'green')}</div>`;
  const toolbar = `<div class="sv-toolbar">${icon('high')}<b>${ui('appTitle')}</b>${icon('search')}
    ${target(icon('gear'),name==='gear' || name==='largeList')}${icon('more')}</div>`;
  const board = (count=3) => `${toolbar}
    ${count ? repeat(count,i=>target(item(i),name==='restored' && i===0)) : empty}
    <div class="sv-add">${target(call(add),name==='add')}</div>`;
  const card = html => `<div class="sv-onboard">${name==='pattern'?`<div class="sv-app-title">${ui('appTitle')}</div>`:''}<div class="sv-card">
    ${['generate','newPhrase','quiz','phrase'].includes(name)?`<span class="sv-return">${icon('arrow')}</span>`:''}${html}</div></div>`;
  const seed = `${keyHead(ui('seedGenerationTitle'),words)}${warn(noShot)}`;
  const list = `<div class="sv-words">${repeat(18,i=>`<span>${i+7}　••••••</span>`)}</div>
    <div class="sv-consent">${icon('checked')}${ui('iConfirmBackup')}</div>
    <div class="sv-between">${icon('reload')}${ui('regenerateWords')}${target(call(start),name==='words')}</div>`;
  const editBar = bar(ui('addPlatform'),target(`<b>${save}</b>`,name==='save'));
  const colors = title => `<small>${ui('platformColor')}</small><div class="sv-colors">${[automatic(title),...palette].map((c,i)=>
    `<b style="background:#${c}">${i?'':title[0]}</b>`).join('')}</div>`;
  const form = () => `${editBar}${group(ui('basicInfo'),
    field(ui('platformName'),'Gmail','globe')+
    target(field(account,sample,'user'),name==='details')+
    field(ui('aliasesLabel'),ui('aliasesHint'),'label')+
    `<small>${ui('iconTitle')}</small><div class="sv-icon-setting">${icon('image')}${ui('iconNone')}</div>
      <div class="sv-icon-setting sv-blue">${icon('photo')}${ui('iconFromPhotos')}</div>
      <div class="sv-icon-setting sv-blue"><span class="sv-app-grid" aria-hidden="true"></span>${ui('iconFromInstalledApp')}</div>`+
    colors('Gmail'))}`;
  const settings = bar(ui('settings'));
  const security = ui('security');
  const change = ui('changeWordsTitle');
  const changeDescription = ui('changeWordsSubtitle');
  const sizeLabel = ui('textSize');
  const sizes = [ui('textSizeSmall'),ui('textSizeMedium'),ui('textSizeLarge')];
  const value = label => `<span class="sv-value">${label}</span>${icon('chevron')}`;
  const option = (img,label,current) => row(img,label,current,value(current));
  const settingsPage = () => settings+`<div class="sv-settings">
${name==='backup'?group(ui('dataManagement'),
      target(row('folderCopy',folder,ui('backupFolderSubtitle'),icon('chevron')))+
      row('down',ui('importBackup'),ui('importBackupSubtitle'),icon('chevron'))):''}
    ${group(ui('appearance'),
      option('palette',ui('theme'),ui('themeSystem'))+
      target(option('type',sizeLabel,sizes[0]),name==='sizeSetting'))}
    ${group(ui('language'),option('globe',ui('changeLanguage'),t(ui('languageName_en'),ui('languageName_zh'))))}
${name==='backup'?'':group(security,target(row('shield',security,ui('securityStatusLine',{lock:ui('securityStatusPatternBio'),mode:ui('securityStatusHighOn')}),icon('chevron')),name==='settingsSecurity'))}
  </div>`;
  // Each view shows the relevant stretch of the same scrollable Security page.
  function securityPage() {
    const unlock = group(ui('securityGroupUnlock'),
      row('trail',ui('patternLock'),ui('patternSet'),value(ui('change')))+
      row('fingerprint',ui('biometricUnlock'),ui('biometricSubtitle'),toggle)+
      target(row('hidden',ui('hidePatternTrailTitle'),
        ui('hidePatternTrailSubtitle'),'<i class="sv-toggle off"></i>'),name==='unlockOptions'));
    const high = row('high',ui('highSecurityTitle'),
      ui('highSecuritySubtitle'),toggle);
    const secureScreen = row('guard',ui('screenGuardSecureTitle'),
      ui('screenGuardSecureSubtitle'),toggle);
    const display = secureScreen+row('blur',ui('screenGuardBlurTitle'),
        ui('screenGuardBlurSubtitle'),toggle);
    const clipboard = row('copy',ui('clipboardAutoClearTitle'),ui('clipboardAutoClearSubtitle'),toggle);
    const root = row('verified',ui('rootBlockTitle'),
      ui('rootStatusClean')+'<br>'+ui('rootBlockSubtitle'),toggle);
    const protection = group(ui('securityGroupProtection'),
      target(high,name==='highMode')+target(display,name==='screenGuard')+clipboard+target(root,name==='rootGuard'));
    const timeout = group(ui('securityGroupAutoLock'),row('timer',ui('autoLockTimeout'),'1'+ui('minutesAbbr'),toggle)+
      target('<div class="sv-timeout"><i></i></div>',name==='timer'));
    const advanced = group(ui('securityGroupAdvanced'),
      target(row('pass',fill,ui('autofillSettingOff'),icon('chevron')),name==='autofill')+
      target(row('refresh',change,changeDescription,icon('chevron')),name==='changeSetting'));
    let view = timeout+advanced;
    if (name==='unlockOptions') view = unlock+group(ui('securityGroupProtection'),high);
    if (['highMode','screenGuard','rootGuard'].includes(name)) view = protection;
    if (name==='securitySample') view = group(ui('securityGroupProtection'),high+secureScreen);
    return bar(security)+`<div class="sv-settings">${view}</div>`;
  }
  const google = t('Google Drive','雲端硬碟');
  const files = `${bar('SecureVault Backups',icon('search'))}<div class="sv-path">${google}　›　SecureVault Backups</div>`;
  const chrome = url => `<div class="sv-chrome">${icon('globe')}<span>${url}</span>${icon('more')}</div>`;
  const course = t('Star Class','星光學苑');
  const edit = ui('editPlatform');
  const login = t('Website login','網站登入');
  const pin = t('Practice PIN','練習區 PIN');
  const pdf = t('Handout PDF','講義 PDF');
  const interval = months => months ? ui('rotateEvery',{months}) : ui('rotateOff');
  const detailRow = (label,text,copy=false) => `<div class="sv-value-row">
    <div><small>${label}</small><span>${text}</span></div>${target(icon('copy'),copy)}</div>`;
  const editAction = `<span class="sv-blue sv-edit">${icon('pencil')}${edit}</span>`;
  const editTools = (active=false) => icon('backup')+target(`<b>${save}</b>`,active);
  const reminder = (months,choose=false) =>
    `<div class="sv-reminder">
      <small>${ui('rotateLabel')}</small>
      ${target(`<div class="sv-between">${icon('update')}<b>${interval(months)}</b>${icon('drop')}</div>`,choose)}
      ${months?`<small>${ui('rotateLastChanged',{date:'2026/03/01'})}</small>`:''}</div>`;
  const fieldEditor = (label,months=0) => {
    const isPin = label===pin;
    const empty = name==='dice';
    const tools = (empty?'':icon('copy'))+target(icon('dice'),empty)+icon('hidden');
    return `<div class="sv-editor">
      <div class="sv-edit-name">${isPin?ui('pinNameLabel'):ui('passwordNameLabel')}
        ${name==='updateLogin'?'':icon('handle')+icon('minus')}</div>
      <div class="sv-field">${icon('label')}<span>${label}</span></div>
      ${field(isPin?ui('pinContentLabel'):ui('passwordContentLabel'),empty?ui('passwordContentHint'):isPin?'••••••':mask,isPin?'pin':'lock',tools)}
${empty?'':'<div class="sv-strength"></div>'}
      ${reminder(months,name==='setInterval' && label===login)}
    </div>`;
  };
  const addField = call(icon('plus')+ui('addField'),'pale');
  const photoTools = () => `<div class="sv-between sv-photo-tools"><span>${ui('photosTitle')}</span>
    ${icon('camera')}${target(icon('addPhoto'),name==='photoAdd')}</div>`;

  switch (name) {
    case 'home': return board(5);
    case 'sizeSample': return toolbar+item(0)+item(1)+item(3);
    case 'largeList': return board(4);
    case 'gear': return board();
    case 'add': return board(0);
    case 'welcome':
    case 'recover': return card(`<div class="sv-locale">${icon('globe')}${t('EN','ZH')}</div>
      ${logo}<strong>${ui('welcomeTitle')}</strong>
      <small>${ui('welcomeSlogan')}</small>
      <div class="sv-risk"><b>${icon('warning')}${ui('safetyNoticeTitle')}</b>
        ${ui('safetyNoticeBody')}</div>
      ${target(call(create),name==='welcome')}${target(call(restore,'pale'),name==='recover')}`)+`<span class="sv-sun">${icon('sun')}</span>`;
    case 'generate':
    case 'newPhrase': return card(`${seed}<div class="sv-ghost">${icon('shield')}</div>
      ${target(call(icon('spark')+ui('generateMnemonic')))}`);
    case 'words': return card(list);
    case 'rules': return card(list) + `<div class="sv-fade center"><div class="sv-card">
      <strong>${icon('warning')}${ui('backupSurvivalGuide')}</strong>
      <small>${ui('riskEducationTitle')}</small>
      ${[ui('physicalIsolation'),ui('environmentalResistance'),ui('digitalForbidden')].map(s=>`<div class="sv-consent">${icon('checked')}${s}</div>`).join('')}
      ${target(call(start))}</div></div>`;
    case 'quiz': return card(`<div class="sv-count">6</div>
      <strong>${ui('selectWord',{index:11})}</strong>
      <small>${ui('verificationProgress')}</small>
      <div class="sv-words">${repeat(4,i=>`<span class="${i===1?'chosen':''}">••••••</span>`)}</div>
      ${target(call(ui('finishVerification')))}<div class="sv-progress"></div><small>6 / 6</small>`);
    case 'pattern':
    case 'unlock': {
      const dots = `<strong>${name==='pattern'?ui('patternSetupTitle'):ui('drawPatternUnlock')}</strong>
        <small>${name==='pattern'?ui('drawPatternFirst',{count:4}):ui('patternMinLength',{count:4})}</small>
        ${target(`<div class="sv-dots">${repeat(9,()=>'<i></i>')}</div>`)}
        <span class="sv-blue">${name==='pattern'?ui('cancel'):ui('forgotPattern')}</span>`;
      return name==='pattern'?card(dots):sheet(dots);
    }
    case 'fingerprint': return board(0)+`<div class="sv-fade center"><div class="sv-card">${icon('fingerprint')}
      <strong>${ui('fingerprintSuggestionTitle')}</strong>
      <div class="sv-risk">${ui('fingerprintSuggestionMessage')}</div>
      <div class="sv-between sv-blue">${ui('fingerprintSuggestionLater')}${target(call(ui('fingerprintSuggestionEnable')))}</div></div></div>`;
    case 'details': return form();
    case 'dice':
    case 'save': return editBar+photoTools()+group(secure,fieldEditor(secret,name==='save'?6:0)+addField);
    case 'generator': return form()+sheet(`<strong>${ui('passwordGenerator')}</strong>
      <div class="sv-field"><code>Q<span>8</span>m<b>!</b>x<span>3</span>Kr<b>@</b><span>6</span>zV<span>4</span>wP<b>#</b></code>${icon('copy')}</div>
      <div class="sv-between">${ui('lengthWithCount',{count:16})} <small>4 - 64</small></div>
      <div class="sv-slider"></div><div class="sv-chips"><span>A-Z</span><span>a-z</span><span>0-9</span><span>!@#</span></div>
      <div class="sv-use">${call(icon('reload'),'pale')}${target(call(ui('usePassword')))}</div>`);
    case 'copy': return board(1)+sheet(`<div class="sv-between"><strong>Gmail</strong>${editAction}</div>
      ${detailRow(account,sample)}<div class="sv-section">${secure}</div>
      ${detailRow(secret,mask,true)}`);
    case 'photoAdd':
    case 'photoSave': return bar(edit,editTools(name==='photoSave'))+
      /* This step starts partway down the editor, just above the photo controls. */
      `<div class="sv-group sv-palette">${colors(course)}</div>`+
      photoTools()+
      (name==='photoSave'?`<div class="sv-photo-tile"><img src="assets/recipe.svg" alt="">
        <span>${t('Bread recipe.jpg','麵包配方卡.jpg')}</span>${icon('remove')}</div>`:'')+
      group(secure,fieldEditor(login));
    case 'editCourse':
    case 'multiple': return toolbar+
      item(0,true,[course,'#'+automatic(course)])+sheet(`<div class="sv-between"><strong>${course}</strong>
        ${target(editAction,name==='editCourse')}</div>
        ${detailRow(account,sample)}<div class="sv-section">${secure}</div>
        ${detailRow(login,mask)}${detailRow(pin,mask)}
        ${name==='multiple'?detailRow(pdf,mask,true):''}`);
    case 'moreFields':
    case 'fieldMenu':
    case 'saveField': {
      return bar(edit,editTools(name==='saveField'))+
        group(secure,(name==='saveField'?fieldEditor(pin)+fieldEditor(pdf):fieldEditor(login)+fieldEditor(pin))+
          target(addField,name==='moreFields'))+
        (name==='fieldMenu'?`<div class="sv-field-menu">
          ${target(`<div>${ui('newPassword')}</div>`)}
          <div>${ui('newPin')}</div><div>${ui('newNote')}</div>
          <div>${ui('fieldTypeCryptoPhrase')}</div><div>${ui('fieldTypeCryptoAddress')}</div>
          <div>${ui('fieldTypeApiKey')}</div><div>${ui('identityField')}</div>
          <div>${ui('personalInfoField')}</div></div>`:'');
    }
    case 'setInterval':
    case 'intervalMenu':
    case 'intervals':
    case 'updateLogin': {
      const menu = name==='intervalMenu';
      const saveNow = name==='intervals' || name==='updateLogin';
      if (name==='updateLogin') return bar(ui('editField'),editTools(true))+group(secure,fieldEditor(login,3));
      return bar(edit,editTools(saveNow))+
        group(secure,fieldEditor(login,saveNow?3:0)+fieldEditor(pin,6))+
        (menu?`<div class="sv-field-menu">${[0,3,6,12].map(m=>target(`<div>${interval(m)}</div>`,m===3)).join('')}</div>`:'');
    }
    case 'dueBanner':
    case 'dueSheet': return `${toolbar}
      <div class="sv-due">${target(row('update',ui('rotateDueBanner',{count:1}),'',icon('chevron')),name==='dueBanner')}</div>
      ${item(0,true,[course,'#'+automatic(course)],true)}${item(1)}${item(2)}${item(3)}`+
      (name==='dueSheet'?sheet(`<strong>${ui('rotateDueTitle')}</strong>
        ${target(row('update',login,course+' · '+ui('rotateDueSince',{date:'2026/06/01'}),icon('pencil')))}`):'');
    case 'unlockOptions':
    case 'securitySample':
    case 'highMode':
    case 'screenGuard':
    case 'rootGuard':
    case 'timer':
    case 'advanced':
    case 'autofill':
    case 'changeSetting': return securityPage();
    case 'changeIntro':
    case 'changeDone': {
      const done = name==='changeDone';
      return securityPage()+`<div class="sv-fade center"><div class="sv-card">
        <strong>${done?ui('changeWordsDoneTitle'):change}</strong>
        <div class="sv-risk">${done?ui('changeWordsDone'):ui('changeWordsIntro')}</div>
        <div class="sv-actions">${done?'':ui('cancel')}${target(call(done?ui('changeWordsLockNow'):ui('changeWordsContinue')))}</div>
      </div></div>`;
    }
    case 'confirmPattern': return securityPage()+sheet(`<strong>${change}</strong>
      <small>${ui('drawPatternUnlock')}</small>
      ${target(`<div class="sv-dots">${repeat(9,()=>'<i></i>')}</div>`)}<span class="sv-blue">${ui('cancel')}</span>`);
    case 'service': return bar(t('Autofill service','自動填入服務'))+
      group(t('Choose a service for apps and websites','選擇要在 App 和網站上自動填入帳號密碼的服務'),
        row('close',t('None','無'),'',radio(false))+row('globe','Google','',radio(false))+target(row('shield','SecureVault','',radio(true))));
    case 'chrome': return chrome('chrome://settings')+`<strong class="sv-title">${t('Autofill services','自動填入服務')}</strong>
      ${row('globe',t('Autofill with Google','使用 Google 自動填入'),'',radio(false))}
      ${target(row('key',t('Autofill using another service','使用其他服務自動填入'),t('Use the service selected in Android settings','在 Android 設定中選擇的服務'),radio(true)))}`;
    case 'signin':
    case 'passwordBox':
    case 'filled': {
      const suggestion = target(`<div class="sv-suggest"><img src="assets/securevault.png" width="24" height="24" alt="">${ui('autofill_fill_with_app')}</div>`);
      return chrome('shop.example.com')+`<div class="sv-shop"><strong>Example Shop</strong>
        <div>${t('Sign in to your account','登入你的帳戶')}</div>
        <small>${t('Email','電子郵件')}</small><div class="sv-input">${name==='signin'?'':sample}</div>
        ${name==='signin'?suggestion:''}
        <small>${secret}</small><div class="sv-input">${name==='filled'?mask:''}</div>
        ${name==='passwordBox'?suggestion:''}
        ${target(call(t('Sign in','登入'),'orange'),name==='filled')}</div>`;
    }
    case 'picker':
    case 'accountChoice':
    case 'passwordChoice': {
      const platforms = bar(fill,'','close')+row('login',ui('autofillFillInto',{
        target:ui('autofillSiteInApp',{app:'Chrome',site:'shop.example.com'})
      }),ui('autofillCheckTarget'))+
        `<div class="sv-search">${icon('search')}${ui('searchHint')}</div>
        <div class="sv-section">${ui('autofillSuggested')}</div>${target(item(1,false),name==='picker')}
        <div class="sv-section">${ui('autofillAllPlatforms')}</div>${item(0,false)}${item(2,false)}`;
      if (name==='picker') return platforms;
      const email = name==='accountChoice';
      const accountRow = target(row('user',ui('newLoginAccount')),email);
      const passwords = target(row('pass',login,secret),!email)+row('pass',t('Order history','訂單紀錄'),secret);
      return platforms+sheet(`<strong>${ui('autofillWhichValueIn',{platform:'Example Shop'})}</strong>
        <small>${ui('autofillManualPickNote')}</small>
        <div class="sv-section">${ui('autofillSuggested')}</div>${email?accountRow:passwords}
        <div class="sv-section">${ui('autofillOtherFields')}</div>${email?passwords:accountRow}`);
    }
    case 'sizeSetting':
    case 'settingsSecurity':
    case 'backup': return settingsPage();
    case 'sizeDialog': return settingsPage()+`<div class="sv-fade center"><div class="sv-card sv-sizes">
      <strong>${sizeLabel}</strong>
      ${sizes.map((size,i)=>target(`<div class="sv-between">${size}${i===0?icon('check'):''}</div>`,i===2)).join('')}
      <div class="sv-blue">${ui('cancel')}</div></div></div>`;
    case 'freshBackup':
    case 'backupChecked':
    case 'elsewhere': {
      const chosen = name!=='elsewhere', done = name==='backupChecked';
      const time = done?t('Jun 1, 2026 09:41','2026年6月1日 09:41'):t('May 18, 2026 09:41','2026年5月18日 09:41');
      return bar(folder)+`<div class="sv-backup">
        ${ui('backupFolderIntro')}
        ${row('folder',chosen?'SecureVault Backups':ui('backupFolderNone'))}
        ${row('backup',chosen?ui('backupFolderLast',{time}):ui('backupFolderNoBackup'),chosen?(done?'secure_vault_backup_20260601_094115_c03f.svbackup':'secure_vault_backup_20260518_094102_a14e.svbackup'):'')}
${done?target(`<div class="sv-complete">${ui('backupFolderComplete')}</div>`):''}
        <div class="sv-backup-buttons">
          ${call(icon('newFolder')+(chosen?ui('backupFolderChange'):ui('backupFolderChoose')),'pale')}
          ${target(call(icon('save')+ui('backupFolderBackUpNow'),chosen?'':'muted'),name==='freshBackup')}
          ${target(call(icon('saveAs')+ui('backupFolderBackUpElsewhere'),'pale'),!chosen)}
        </div>
        <small>${ui('backupFolderBackUpNowHint')}</small>
        ${row('backup',ui('backupFolderAutomatic'),'',toggle)}
      </div>`;
    }
    case 'drive': return files+`<div class="sv-filename">${icon('file')}<div>${backup}</div>${target(call(save))}</div>`;
    case 'file':
    case 'check': return files+target(row('file',backup,t('Today · 4 KB','今天 · 4 KB')))+
      row('file','secure_vault_backup_20260504_0830.svbackup',t('May 4 · 3 KB','5 月 4 日 · 3 KB'));
    case 'phrase': return card(`${keyHead(ui('restoreWalletTitle'),ui('enterMnemonicPrompt'),'restore')}
      ${warn(ui('restoreWalletPhraseWarning'))}
      <div class="sv-masked">${repeat(24,()=>'•••• ')}</div>${target(call(ui('verifyAndRestore')))}`);
    case 'prompt': return board(0)+sheet(`<strong>${ui('restoreDataTitle')}</strong>
      <div class="sv-risk">${ui('restoreDataMessage')}</div>
      ${target(call(icon('file')+ui('restoreDataPickFile')))}
      <div class="sv-blue">${ui('restoreDataSkip')}</div>`);
    case 'restored': return board(1)+`<div class="sv-toast">${ui('importSuccess',{count:1})}</div>`;
    default: throw Error('Unknown screen '+name);
  }
}

export function device(t,name,highlight=false) {
  return `<div class="case"><div class="screen">
    <div class="status"><b>9:41</b><i></i><svg viewBox="0 0 52 12" fill="currentColor">
    <path d="M0 11h12V0zM16 3q7-6 14 0l-7 8Z"/><rect x="34" y="1" width="16" height="10" rx="2" fill="none" stroke="currentColor"/><rect x="35.5" y="2.4" width="13" height="7" rx="1"/><path d="M51 4h1v4h-1z"/></svg></div>
    <div class="sv-ui sv-${name}-view">${screen(t,name,highlight)}</div>
  </div></div>`;
}
