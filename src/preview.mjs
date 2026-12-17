import { icon } from './icons.mjs';

// Illustrative, static entries. All addresses are reserved for examples.
const examples = [
  ['Google', 'jordan@example.com', '#fff', '<path fill="#4285f4" d="M21.5 12.2c0-.7-.1-1.4-.2-2.1H12v3.8h5.3a4.7 4.7 0 0 1-2 3.1v2.6h3.2c2-1.8 3-4.3 3-7.4Z"/><path fill="#34a853" d="M12 22c2.7 0 4.9-.9 6.5-2.4L15.3 17c-.9.6-2 .9-3.3.9a6 6 0 0 1-5.6-4.1H3.1v2.7A10 10 0 0 0 12 22Z"/><path fill="#fbbc05" d="M6.4 13.8a6 6 0 0 1 0-3.6V7.5H3.1a10 10 0 0 0 0 9Z"/><path fill="#ea4335" d="M12 6.1a5.4 5.4 0 0 1 3.8 1.5l2.9-2.8A10 10 0 0 0 3.1 7.5l3.3 2.7A6 6 0 0 1 12 6.1Z"/>'],
  ['GitHub', 'jordan-dev', '#10131a', '<path fill="#fff" d="M12 1a11 11 0 0 0-3.4 21.5c.5.1.8-.2.8-.5v-2c-2.8.6-3.6-1.3-3.6-1.3-.6-1.5-1.5-2-1.5-2-1.2-.8.1-.8.1-.8 1.3.1 2 1.4 2 1.4 1.1 1.9 2.8 1.4 3.1 1a2.4 2.4 0 0 1 .7-1.5C6.4 16.3 4 15 4 11a4.6 4.6 0 0 1 1.3-3.3 4.5 4.5 0 0 1 .1-3.1S6.6 4.2 9 5.8a13 13 0 0 1 6 0c2.4-1.6 3.6-1.2 3.6-1.2a4.5 4.5 0 0 1 .1 3.1A4.5 4.5 0 0 1 20 11c0 4-2.4 5.3-6.2 5.8.5.4.8 1.1.8 2.2v3c0 .3.3.6.8.5A11 11 0 0 0 12 1Z"/>'],
  ['Spotify', 'jordan.lee', '#1ed760', '<g fill="none" stroke="#07140d" stroke-linecap="round"><path d="M4 8q8-2.4 16 1.1" stroke-width="2.5"/><path d="M5 12q6-2 14 1" stroke-width="2.1"/><path d="M6 16q6-1.5 12 1" stroke-width="1.9"/></g>'],
  ['Netflix', 'jordan@example.com', '#0a0b10', '<path fill="#b20710" d="M6.4 2H10v19.5l-3.6.5zm7.6 0h3.6v20l-3.6-.5z"/><path fill="#ee0613" d="M6.4 2H10l7.6 20-3.6-.5z"/>'],
  ['Dropbox', 'jordan@work.example', '#1768ff', '<path fill="white" d="m1 7 5.5-3.5L12 7l-5.5 3.5zm11 0 5.5-3.5L23 7l-5.5 3.5zM1 14l5.5-3.5L12 14l-5.5 3.5zm11 0 5.5-3.5L23 14l-5.5 3.5zm-5.5 5 5.5-3.5 5.5 3.5L12 22.5z"/>']
];

export function phone(t) {
  return `<div class="device" role="img" aria-label="${t('Illustration of the Android vault with example entries','Android 保管庫介面示意，使用虛構帳號')}">
    <div class="case"><div class="screen">
      <div class="status"><b>9:41</b><i></i><svg viewBox="0 0 52 12" fill="currentColor">
      <path d="M0 11h12V0zM16 3q7-6 14 0l-7 8Z"/><rect x="34" y="1" width="16" height="10" rx="2" fill="none" stroke="currentColor"/><rect x="35.5" y="2.4" width="13" height="7" rx="1"/><path d="M51 4h1v4h-1z"/></svg></div>
      <div class="appbar">${icon('shield')}SecureVault ${icon('gear')}</div>
      <div class="search">${icon('search')}${t('Search vault','搜尋保管庫')}</div>
      <div class="group">${t('All items','全部項目')}${icon('chevron')}</div>
      ${examples.map(([label,name,color,mark])=>`<div class="entry">
        <span style="background:${color}"><svg viewBox="0 0 24 24">${mark}</svg></span>
        <div>${label}<small>${name}</small></div>${icon('copy')}</div>`).join('')}
      <div class="new-item">${icon('plus')}</div>
    </div></div>
    <img class="glass" width="400" height="400" alt="" src="assets/shield.webp">
  </div>`;
}

export const features = [
  { icon:'folder', name:['Vault & folders','保管庫與分類'],
    title:['Every login in its place.','每個帳號都有自己的位置。'],
    text:['Group accounts into folders and find them by name, alias or username. Add notes and photos to an entry, then revisit earlier versions in its history.','用資料夾整理帳號，透過名稱、別名或使用者名稱搜尋。在同一筆資料加入備註與照片，也能從歷史紀錄找回先前的內容。'],
    label:['Folders','資料夾'],
    items:[['Personal','個人','8'],['Work','工作','5'],['Entertainment','娛樂','3']] },
  { icon:'key', name:['Password generator','密碼產生器'],
    title:['A fresh password for each account.','每個帳號都用不同的密碼。'],
    text:['Choose a length and character types. Generate a password on your phone and save it directly to the entry.','選擇密碼長度和字元類型，在手機上產生密碼，直接存入該筆資料。'],
    label:['Generate password','產生密碼'],
    items:[['Length','長度','20'],['Numbers','數字','on'],['Symbols','符號','on']] },
  { icon:'fingerprint', name:['Android Autofill','Android 自動填入'],
    title:['Sign in with a tap.','自己選擇要填入的帳號。'],
    text:['Enable SecureVault in Android’s autofill settings. Check the app or website shown in the picker, unlock your vault and choose the login to fill.','在 Android 設定裡啟用 SecureVault 自動填入。解鎖後，請核對畫面上的 App 或網站，再選擇要填入的登入資料。'],
    label:['Fill into example.org','填入 example.org'],
    items:[['Personal','個人','lee@example.org'],['Work','工作','work@example.org']] },
  { icon:'backup', name:['Encrypted backups','加密備份'],
    title:['Choose where your backup goes.','備份存在哪裡，由你決定。'],
    text:['Save an encrypted backup to a folder you choose. Keep your 24 recovery words separately and offline. To restore on a new phone, you’ll need both the backup file and the words that protect it.','選擇資料夾保存加密備份，另將 24 個復原詞離線保管。在新手機上還原時，需要同時備妥檔案和該份備份對應的復原詞。'],
    label:['Backup folder','備份資料夾'],
    items:[['Location','位置','/Vault'],['Automatic backup','自動備份','on'],['File type','檔案格式','.svbackup']] }
];

export function featurePanel(t, feature, i, prefix) {
  return `<article class="preview" id="${prefix}-${i}" ${i ? 'hidden' : ''}>
    <div class="mock" aria-hidden="true">
      <div class="mock-head">${icon(feature.icon)}${t(...feature.label)}</div>
      ${feature.items.map(([en,zh,value])=>`<div class="mock-row">
        ${i===0?icon('folder'):''}${t(en,zh)}<span>${value==='on'?icon('check'):value}</span></div>`).join('')}
    </div>
    <div class="caption"><h3>${t(...feature.title)}</h3><p>${t(...feature.text)}</p></div>
  </article>`;
}
