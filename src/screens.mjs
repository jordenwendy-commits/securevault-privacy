import { icon } from './icons.mjs';

// HTML illustrations only. These components never read, generate or copy data.
const entries = [
  ['Gmail', '#7c3aed'], ['Example Shop', '#db2777'], ['Netflix', '#2563eb'],
  ['GitHub', '#15803d'], ['Spotify', '#c2410c']
];
const sample = 'demo.user@example.com';
const backup = 'secure_vault_backup_20260518_0941.svbackup';
const repeat = (n, draw) => Array.from({length:n}, (_,i)=>draw(i)).join('');
const logo = `<svg class="icon sv-logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <path d="M12 1 3 5v6q0 8 9 12 9-4 9-12V5z"/><path d="m7 11 3.4 3.5L17 8" fill="none" stroke="white" stroke-width="1.6"/></svg>`;

function item(i, drag=true, entry=entries[i], due=false) {
  const [name,color] = entry;
  return `<div class="sv-item">${drag?'<i class="sv-grip"></i>':''}<b style="background:${color}">${name[0]}</b>
    <div><strong>${due?icon('backup'):''}${name}</strong><small>${sample}</small></div></div>`;
}
const group = (title,body) => `<div class="sv-section">${title}</div><div class="sv-group">${body}</div>`;
const sheet = body => `<div class="sv-fade"><div class="sv-sheet">${body}</div></div>`;
const keyHead = (title,desc) => `<div class="sv-head">${icon('key')}<div><strong>${title}</strong><small>${desc}</small></div></div>`;
const bar = (name, tail='', back='arrow') => `<div class="sv-bar">${icon(back)}<span>${name}</span>${tail}</div>`;
const field = (label,value,img,tail='') => `<small>${label}</small><div class="sv-field">${icon(img)}<span>${value}</span>${tail}</div>`;
const row = (img,title,desc='',end='') => `<div class="sv-row">${icon(img)}<div>${title}${desc?`<small>${desc}</small>`:''}</div>${end}</div>`;
const toggle = '<i class="sv-toggle"></i>';
const radio = on => `<i class="sv-radio ${on?'on':''}"></i>`;
const call = (label,cls='') => `<div class="sv-call ${cls}">${label}</div>`;
const warn = text => `<div class="sv-warn">${icon('info')}${text}</div>`;

export function screen(t, name, highlight=false) {
  // The guide link receives pointer events only over this highlight.
  const target = (html,active=true) => highlight && active
    ? `<div class="sv-target">${html}</div>` : html;
  const create = t('Create New Vault','建立新保管庫');
  const restore = t('Restore with my 24 words','用 24 個字還原保管庫');
  const noShot = t('Extremely important · Do not screenshot','極度重要，請勿截圖');
  const words = t('Write all 24 words down in order on paper or metal. Keep them safe.','請將 24 個單字抄寫在紙張或金屬板上，並妥善保管。');
  const start = t('Start Verification','開始驗證');
  const add = icon('plus') + t('Add','新增');
  const fill = t('Autofill','自動填入');
  const folder = t('Backup folder','備份資料夾');
  const save = t('Save','儲存');
  const account = t('Account / Email','帳號 / Email');
  const secret = t('Password','密碼');
  const secure = t('SECURE FIELDS','安全欄位');
  const mask = '••••••••••••';
  const empty = `<div class="sv-empty">${icon('folder')}${t('Vault is empty<br>Tap + below to add','保管庫是空的<br>點擊右下角 + 新增')}${call(add,'green')}</div>`;
  const toolbar = `<div class="sv-toolbar">${logo}<b>SecureVault</b>${icon('search')}
    ${target(icon('gear'),name==='gear' || name==='largeList')}${icon('more')}</div>`;
  const board = (count=3) => `${toolbar}
    ${count ? repeat(count,i=>target(item(i),name==='restored' && i===0)) : empty}
    <div class="sv-add">${target(call(add),name==='add')}</div>`;
  const card = html => `<div class="sv-onboard"><div class="sv-card">${html}</div></div>`;
  const seed = `${keyHead(create,words)}${warn(noShot)}`;
  const list = `<div class="sv-words">${repeat(10,i=>`<span>${i+15}　••••••</span>`)}</div>
    <div class="sv-consent">${icon('check')}${t('I confirm I have written down all 24 words','我確認已抄寫復原詞的全部 24 個字')}</div>
    <div class="sv-between">↻ ${t('Regenerate','重新產生')}${target(call(start),name==='words')}</div>`;
  const editBar = bar(t('Add Platform','新增平台'),target(`<b>${save}</b>`,name==='save'));
  const form = () => `${editBar}${group(t('BASIC INFO','基本資訊'),
    field(t('Platform Name','平台名稱 (Title)'),'Gmail','globe')+
    target(field(account,sample,'mail'),name==='details')+
    field(t('Aliases','別名'),t('Personal','個人'),'folder')+
    `<small>${t('Color','顏色')}</small><div class="sv-colors">${['7c3aed','2563eb','15803d','c2410c','db2777','b45309','7c3aed','dc2626','0f766e','0e7490','4338ca','78350f','475569'].map((c,i)=>`<b style="background:#${c}">${i?'':'G'}</b>`).join('')}</div>`)}
    ${photoTools()}
    <div class="sv-section">${secure}</div>`;
  const settings = bar(t('Settings &amp; Backup','設定與備份'));
  const security = t('Security','安全性');
  const change = t('Change recovery phrase','更換復原詞');
  const changeDescription = t('Get 24 new words and seal the vault again inside the app','產生新的 24 個字，並在 App 內重新加密保管庫');
  const sizeLabel = t('Text size','字體大小');
  const sizes = [t('Small','小'),t('Medium','中'),t('Large','大')];
  const value = label => `<span class="sv-value">${label}</span>${icon('chevron')}`;
  const option = (img,label,current) => row(img,label,current,value(current));
  const settingsPage = () => settings+`<div class="sv-settings">
${name==='backup'?group(t('DATA MANAGEMENT','資料管理'),
      target(row('folder',folder,t('Encrypted backups to your folder or another place','把加密備份存到你選的資料夾或其他位置'),icon('chevron')))+
      row('down',t('Import Backup','匯入備份'),t('Load an encrypted .svbackup file','載入 .svbackup 加密備份檔'),icon('chevron'))):''}
    ${group(t('APPEARANCE','外觀設定'),
      option('palette',t('Theme','主題'),t('Follow System','跟隨系統'))+
      target(option('type',sizeLabel,sizes[0]),name==='sizeSetting'))}
    ${group(t('Language','語言'),option('globe',t('Change Language','變更語言'),t('English','繁體中文')))}
${name==='backup'?'':group(security,target(row('shield',security,t('Pattern + fingerprint, high-security mode on','圖形＋指紋、高安全模式開'),icon('chevron')),name==='settingsSecurity'))}
  </div>`;
  // Each view shows the relevant stretch of the same scrollable Security page.
  function securityPage() {
    const unlock = group(t('Unlock','解鎖方式'),
      row('trail',t('Pattern Lock','圖形鎖'),t('Pattern set','已設定'),value(t('Change','變更')))+
      row('fingerprint',t('Biometric Unlock','生物辨識解鎖'),t('Use fingerprint/face after pattern','圖形解鎖後使用指紋或臉部辨識'),toggle)+
      target(row('hidden',t('Hide pattern while unlocking','解鎖時隱藏圖形軌跡'),
        t('No line or lit dots while you draw. You still feel a light tap for each dot.','畫圖形時不顯示連線，點也不會亮起。每連到一個點仍會輕震一下。'),'<i class="sv-toggle off"></i>'),name==='unlockOptions'));
    const high = row('shield',t('High-security mode','高安全模式'),
      t('Verify again for passwords, autofill, history, photos and security settings. No repeat check for 30 seconds.',
        '顯示或複製密碼、自動填入、歷史紀錄、照片，以及更改安全設定前，會再驗證一次指紋（或圖形）。30 秒內不會再問。'),toggle);
    const secureScreen = row('lock',t('Secure Screen (block screenshots)','螢幕安全 (禁止截圖)'),
      t('Block screenshots and recent app previews.','使用系統安全機制禁止截圖與最近任務縮圖預覽'),toggle);
    const display = secureScreen+row('blur',t('Blur when app not active','背景時模糊畫面'),
        t('Blur vault content in the background or when the app loses focus.','當應用程式進入背景或失去焦點時自動模糊保管庫內容'),toggle);
    const root = row('verified',t('Block unlock on rooted devices','root 裝置禁止解鎖'),
      t('No signs of root found.<br>Block unlock if root is detected.','沒有偵測到 root。<br>偵測到 root 時，保管庫不會解鎖。'),toggle);
    const protection = group(t('Protection','保護'),
      target(high,name==='highMode')+target(display,name==='screenGuard')+target(root,name==='rootGuard'));
    const timeout = group(t('Auto-lock','自動鎖定'),row('timer',t('Auto-lock timeout','自動鎖定時間'),t('1m','1分'),toggle)+
      target('<div class="sv-timeout"><i></i></div>',name==='timer'));
    const advanced = group(t('Advanced','進階'),
      target(row('key',fill,t('Tap to choose SecureVault as the autofill service','點這裡把 SecureVault 設為自動填入服務'),icon('chevron')),name==='autofill')+
      target(row('refresh',change,changeDescription,icon('chevron')),name==='changeSetting'));
    let view = timeout+advanced;
    if (name==='unlockOptions') view = unlock+group(t('Protection','保護'),high);
    if (['highMode','screenGuard','rootGuard'].includes(name)) view = protection;
    if (name==='securitySample') view = group(t('Protection','保護'),high+secureScreen);
    return bar(security)+`<div class="sv-settings">${view}</div>`;
  }
  const google = t('Google Drive','雲端硬碟');
  const files = `${bar('SecureVault Backups',icon('search'))}<div class="sv-path">${google}　›　SecureVault Backups</div>`;
  const chrome = url => `<div class="sv-chrome">${icon('globe')}<span>${url}</span>${icon('more')}</div>`;
  const course = t('Star Class','星光學苑');
  const edit = t('Edit Platform','編輯平台');
  const login = t('Website login','網站登入');
  const pin = t('Practice PIN','練習區 PIN');
  const pdf = t('Handout PDF','講義 PDF');
  const interval = months => months ? t(`Every ${months} months`,`每 ${months} 個月`) : t('No reminder','不提醒');
  const reminderField = (label,months) =>
    `<div class="sv-reminder">${field(label,label===pin?'••••••':mask,'lock')}
      <small>${t('Remind me to change it','定期更新提醒')}</small>
      ${target(`<div class="sv-between">${icon('calendar')}<b>${interval(months)}</b>${icon('chevron')}</div>`,name==='setInterval' && label===login)}
      ${months?`<small>${t('Last changed','上次更新')} 2026/03/01</small>`:''}</div>`;
  const photoTools = () => `<div class="sv-between sv-photo-tools"><span>${t('Encrypted photos','加密照片')}</span>
    ${icon('camera')}${target(icon('photo'),name==='photoAdd')}</div>`;

  switch (name) {
    case 'home': return board(5);
    case 'sizeSample': return toolbar+item(0)+item(1)+item(3);
    case 'largeList': return board(4);
    case 'gear': return board();
    case 'add': return board(0);
    case 'welcome':
    case 'recover': return card(`<div class="sv-locale">${icon('globe')}${t('EN','ZH')}</div>
      ${logo}<strong>${t('Welcome to SecureVault','歡迎來到 SecureVault')}</strong>
      <small>${t('Your offline password manager','您的離線密碼管理器')}</small>
      <div class="sv-risk"><b>${icon('info')}${t('Important · Storage risks','重要 · 資料保存風險')}</b>
        ${t('Use only for low-risk data. Keep banking credentials, identity documents and crypto wallet secrets out of your vault. Keep a separate, tested backup.',
        '建議僅保存即使遺失或外洩，也不致造成財務或隱私損害的低風險資料。請勿存放銀行憑證、身分證件或加密貨幣私鑰。請另行保留並測試備份。')}</div>
      ${target(call(create),name==='welcome')}${target(call(restore,'pale'),name==='recover')}`);
    case 'generate':
    case 'newPhrase': return card(`${name==='generate'?seed:keyHead(change,words)+warn(noShot)}<div class="sv-ghost">${logo}</div>
      ${target(call(t('Generate 24-Word Recovery Phrase','產生 24 個字的復原詞')))}`);
    case 'words': return card(list);
    case 'rules': return card(list) + `<div class="sv-fade center"><div class="sv-card">
      <strong>${t('Backup Survival Guide','備份生存法則')}</strong>
      ${[t('Keep a physical copy in a private place.','實體隔離，將紙本或金屬板藏在安全的地方。'),t('Protect it from fire and water.','環境耐受，使用防火、防水的材質。'),t('No photos, cloud notes or messages.','數位禁區，絕不拍照、不存雲端筆記、不傳送訊息。')].map(s=>`<div class="sv-consent">${icon('check')}${s}</div>`).join('')}
      ${target(call(start))}</div></div>`;
    case 'quiz': return card(`<div class="sv-count">6</div>
      <strong>${t('Select word #11','選取第 11 個單字')}</strong>
      <small>${t('Tap your answer','點選答案')}</small>
      <div class="sv-words">${repeat(4,i=>`<span class="${i===1?'chosen':''}">••••••</span>`)}</div>
      ${target(call(t('Finish','完成')))}<div class="sv-progress"></div><small>6 / 6</small>`);
    case 'pattern':
    case 'unlock': {
      const dots = `<strong>${name==='pattern'?t('Setup Pattern Lock','設定圖形鎖'):t('Draw pattern to unlock','請繪製圖形以解鎖')}</strong>
        <small>${t('Connect at least 4 dots','請至少連接 4 個節點')}</small>
        ${target(`<div class="sv-dots">${repeat(9,()=>'<i></i>')}</div>`)}
        <span class="sv-blue">${name==='pattern'?t('Cancel','取消'):t('Forgot Pattern? Restore with Recovery Phrase','忘記圖形？使用復原詞還原')}</span>`;
      return name==='pattern'?card(dots):sheet(dots);
    }
    case 'fingerprint': return board(0)+`<div class="sv-fade center"><div class="sv-card">${icon('fingerprint')}
      <strong>${t('Add fingerprint protection?','要開啟指紋保護嗎？')}</strong>
      <div class="sv-risk">${t('With fingerprint protection on, you need your pattern and fingerprint to unlock. You can change this later in Settings.',
        '開啟指紋後，解鎖需要圖形加指紋，金鑰也會放在手機的安全硬體裡。之後可以在設定裡更改。')}</div>
      <div class="sv-between sv-blue">${t('Later','稍後')}${target(call(t('Turn on','開啟')))}</div></div></div>`;
    case 'details': return form();
    case 'dice':
    case 'save': return editBar + photoTools()+
      group(secure,field(t('Password Name','密碼名稱'),secret,'key')+
        field(t('Password Content','密碼內容'),name==='save'?mask:'•••','lock',target(icon('dice'),name==='dice'))+
        `<small>${t('Remind me to change it','定期更新提醒')}</small>
          <div class="sv-between">${icon('backup')}${name==='save'?t('Every 6 months','每 6 個月'):t('No reminder','不提醒')}${icon('chevron')}</div>
          ${call(icon('plus')+t('Add Field','新增欄位'),'pale')}`);
    case 'generator': return form()+sheet(`<strong>${t('Password Generator','密碼產生器')}</strong>
      <div class="sv-field"><code>Q<span>8</span>m<b>!</b>x<span>3</span>Kr<b>@</b><span>6</span>zV<span>4</span>wP<b>#</b></code>${icon('copy')}</div>
      <div class="sv-between">${t('Length','長度')} 16 <small>4 – 64</small></div>
      <div class="sv-slider"></div><div class="sv-chips"><span>A-Z</span><span>a-z</span><span>0-9</span><span>!@#</span></div>
      <div class="sv-use">${call('↻','pale')}${target(call(t('Use Password','使用此密碼')))}</div>`);
    case 'copy': return board(1)+sheet(`<div class="sv-between"><strong>Gmail</strong><span class="sv-blue">${t('Edit Platform','編輯平台')}</span></div>
      ${field(account,sample,'mail',icon('copy'))}<div class="sv-section">${secure}</div>
      ${field(secret,mask,'lock',target(icon('copy')))}`);
    case 'photoAdd':
    case 'photoSave': return bar(edit,target(`<b>${save}</b>`,name==='photoSave'))+
      group(t('BASIC INFO','基本資訊'),field(t('Platform Name','平台名稱'),course,'globe')+field(account,sample,'mail'))+
      photoTools()+
      (name==='photoSave'?`<div class="sv-photo-tile"><img src="assets/recipe.svg" alt="">
        <span>${t('Bread recipe.jpg','麵包配方卡.jpg')}</span>${icon('remove')}</div>`:'')+
      group(secure,field(t('Password Name','密碼名稱'),login,'key')+field(t('Password Content','密碼內容'),mask,'lock',icon('dice')));
    case 'editCourse':
    case 'multiple': return `<div class="sv-toolbar">${logo}<b>SecureVault</b>${icon('search')}${icon('gear')}</div>`+
      item(0,true,[course,'#2563eb'])+sheet(`<div class="sv-between"><strong>${course}</strong>
        ${target(`<span class="sv-blue">${edit}</span>`,name==='editCourse')}</div>
        ${field(account,sample,'mail',icon('copy'))}<div class="sv-section">${secure}</div>
        ${field(login,mask,'lock',icon('copy'))}
        ${field(pin,'••••••','key',icon('copy'))}
        ${name==='multiple'?field(pdf,mask,'lock',target(icon('copy'))):''}`);
    case 'moreFields':
    case 'fieldMenu':
    case 'saveField': {
      const passwordName = t('Password Name','密碼名稱');
      const passwordContent = t('Password Content','密碼內容');
      const addField = call(icon('plus')+t('Add Field','新增欄位'),'pale');
      return bar(edit,target(`<b>${save}</b>`,name==='saveField'))+
        group(secure,field(passwordName,login,'key')+field(passwordContent,mask,'lock',icon('dice'))+
          field(t('PIN Name','PIN 碼名稱'),pin,'key')+field(t('PIN Content','PIN 碼內容'),'••••••','lock',icon('dice'))+
          (name==='saveField'?field(passwordName,pdf,'key')+field(passwordContent,mask,'lock',icon('dice')):'')+
          target(addField,name==='moreFields'))+
        (name==='fieldMenu'?`<div class="sv-field-menu">
          ${target(`<div>${t('Add Password','新增密碼 (Password)')}</div>`)}
          <div>${t('Add PIN','新增 PIN 碼')}</div><div>${t('Add Note','新增備註 (Note)')}</div>
          <small>•••</small></div>`:'');
    }
    case 'setInterval':
    case 'intervalMenu':
    case 'intervals':
    case 'updateLogin': {
      const menu = name==='intervalMenu';
      const saveNow = name==='intervals' || name==='updateLogin';
      return bar(edit,target(`<b>${save}</b>`,saveNow))+
        group(course,reminderField(login,saveNow?3:0)+reminderField(pin,6))+
        (menu?`<div class="sv-field-menu">${[0,3,6,12].map(m=>target(`<div>${interval(m)}</div>`,m===3)).join('')}</div>`:'');
    }
    case 'dueBanner':
    case 'dueSheet': return `${toolbar}
      <div class="sv-due">${target(row('calendar',t('1 field is due for a change','有 1 個欄位該更新了'),'',icon('chevron')),name==='dueBanner')}</div>
      ${item(0,true,[course,'#2563eb'],true)}${item(1)}${item(2)}${item(3)}`+
      (name==='dueSheet'?sheet(`<strong>${t('Fields due for a change','該更新的欄位')}</strong>
        ${target(row('refresh',login,course+' · '+t('due 2026/06/01','2026/06/01 到期'),icon('arrow')))}`):'');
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
        ${icon(done?'check':'refresh')}
        <strong>${done?t('Recovery phrase changed','已更換復原詞'):change}</strong>
        <div class="sv-risk">${done?t('Lock the vault and unlock it to finish. Make a new encrypted backup.','上鎖後重新解鎖以完成更換，並建立新的加密備份。'):changeDescription}
          <p>${t('Earlier backups still require the old words.','更換前的備份仍需要舊的復原詞。')}</p>
        </div>
        ${target(call(done?t('Lock and finish','上鎖並完成'):t('Continue','繼續')))}
      </div></div>`;
    }
    case 'confirmPattern': return securityPage()+sheet(`<strong>${change}</strong>
      <small>${t('Confirm your pattern','確認你的解鎖圖形')}</small>
      ${target(`<div class="sv-dots">${repeat(9,()=>'<i></i>')}</div>`)}`);
    case 'service': return bar(t('Autofill service','自動填入服務'))+
      group(t('Choose a service for apps and websites','選擇要在 App 和網站上自動填入帳號密碼的服務'),
        row('close',t('None','無'),'',radio(false))+row('globe','Google','',radio(false))+target(row('shield','SecureVault','',radio(true))));
    case 'chrome': return chrome('chrome://settings')+`<strong class="sv-title">${t('Autofill services','自動填入服務')}</strong>
      ${row('globe',t('Autofill with Google','使用 Google 自動填入'),'',radio(false))}
      ${target(row('key',t('Autofill using another service','使用其他服務自動填入'),t('Use the service selected in Android settings','在 Android 設定中選擇的服務'),radio(true)))}`;
    case 'signin':
    case 'filled': return chrome('shop.example.com')+`<div class="sv-shop"><strong>Example Shop</strong>
      <div>${t('Sign in to your account','登入你的帳戶')}</div>
      <small>${t('Email','電子郵件')}</small><div class="sv-input">${name==='signin'?'':sample}</div>${name==='signin'?target(`<div class="sv-suggest">${t('Fill with SecureVault','用 SecureVault 填入')}</div>`):''}
      <small>${secret}</small><div class="sv-input">${name==='signin'?'':mask}</div>
      ${target(call(t('Sign in','登入'),'orange'),name==='filled')}</div>`;
    case 'picker': return bar(fill,'','close')+row('arrow',t('Fill into ','填入到 ')+'shop.example.com',
      t('Make sure this is the app or site you meant to sign in to.','請確認這是你要登入的 App 或網站。'))+
      row('key',t('Create a new password','建立新密碼'),t('Make a strong password, save it and fill it in','產生高強度密碼，儲存後直接填入'),icon('chevron'))+
      `<div class="sv-search">${icon('search')}${t('Search platform or account…','搜尋平台或帳號…')}</div>
      <div class="sv-section">${t('Suggested','建議')}</div>${target(item(1,false))}
      <div class="sv-section">${t('All platforms','所有平台')}</div>${item(0,false)}${item(2,false)}`;
    case 'sizeSetting':
    case 'settingsSecurity':
    case 'backup': return settingsPage();
    case 'sizeDialog': return settingsPage()+`<div class="sv-fade center"><div class="sv-card sv-sizes">
      <strong>${sizeLabel}</strong>
      ${sizes.map((size,i)=>target(`<div class="sv-between">${size}${i===0?icon('check'):''}</div>`,i===2)).join('')}
      <div class="sv-blue">${t('Cancel','取消')}</div></div></div>`;
    case 'freshBackup':
    case 'backupChecked': return bar(folder)+`<div class="sv-backup">
      ${row('folder','SecureVault Backups')}
      ${row('backup',t('Last backup','上次備份')+' · '+(name==='freshBackup'?'2026/05/18':'2026/06/01 09:41'))}
      ${call(icon('folder')+t('Choose folder','選擇資料夾'),'pale')}
      ${target(call(icon('backup')+t('Back up now','立即備份'),'pale'),name==='freshBackup')}
      ${call(icon('file')+t('Back up elsewhere','備份到其他位置'),'pale')}
      ${name==='backupChecked'?target(row('check',t('Backup complete','備份完成'))):''}</div>`;
    case 'elsewhere': return bar(folder)+`<div class="sv-backup">
      ${t('Backups are encrypted files saved to a folder you choose. SecureVault has no internet access, so it never uploads anything itself.',
        '備份是加密檔案，會存到你選的資料夾。SecureVault 沒有網路權限，自己不會上傳任何東西。')}
      ${row('folder',t('No folder chosen','尚未選擇資料夾'))}
      ${row('backup',t('No backup yet','尚無備份'))}
      ${call(icon('folder')+t('Choose folder','選擇資料夾'),'pale')}
      ${call(t('Back up now','立即備份'),'muted')}
      ${target(call(icon('file')+t('Back up elsewhere','備份到其他位置'),'pale'))}
      <small>${t('Choose a location each time, such as Google Drive.','每次都能另選位置，例如 Google 雲端硬碟。')}</small>
      ${row('backup',t('Back up automatically after changes','新增或修改資料後自動備份'),'',toggle)}</div>`;
    case 'drive': return files+`<div class="sv-filename">${icon('file')}<div>${backup}</div>${target(call(save))}</div>`;
    case 'file':
    case 'check': return files+target(row('file',backup,t('Today · 4 KB','今天 · 4 KB')))+
      row('file','secure_vault_backup_20260504_0830.svbackup',t('May 4 · 3 KB','5 月 4 日 · 3 KB'));
    case 'phrase': return card(`${keyHead(t('Restore Vault','還原保管庫'),t('Enter your 24-word recovery phrase','請輸入 24 個字的復原詞'))}
      ${warn(t('Only enter words from SecureVault. Never use a crypto wallet phrase.','請只輸入這個 App 給你的 24 個字，不要輸入加密貨幣錢包的助記詞。'))}
      <div class="sv-masked">${repeat(24,()=>'•••• ')}</div>${target(call(t('Verify and Restore','驗證並還原')))}`);
    case 'prompt': return board(0)+sheet(`<strong>${t('Your vault key is back. Bring back your data?','金鑰已還原，要把資料拿回來嗎？')}</strong>
      <div class="sv-risk">${t('The 24 words restore the key, not the saved platforms. Pick a backup file to bring them back.','24 個字只會還原金鑰，不會帶回已存的平台。請選擇備份檔把資料拿回來。')}</div>
      ${target(call(icon('file')+t('Choose backup file','選擇備份檔')))}
      <div class="sv-blue">${t('Not now','先跳過')}</div>`);
    case 'restored': return board(1)+`<div class="sv-toast">${t('Successfully imported 1 item','成功匯入 1 筆資料')}</div>`;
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
