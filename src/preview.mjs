import { icon } from './icons.mjs';
import { device, screen } from './screens.mjs';

export function phone(t) {
  return `<div class="device" role="img" aria-label="${t('Illustration of the Android vault with example entries','Android 保管庫介面示意，使用虛構帳號')}">
    ${device(t,'home')}
    <img class="glass" width="400" height="400" alt="" src="assets/shield.webp">
  </div>`;
}

export const features = [
  { icon:'lock', name:['Multiple passwords','多組密碼'], view:'multiple', lesson:'password-7',
    title:['One account, several passwords.','一個帳號，多組密碼。'],
    text:['Keep the website password, practice PIN and handout PDF password in one course entry. Label each one, then find all three with one search.','同一個課程帳號，網站登入、練習區 PIN 和講義 PDF 各有一組密碼。依用途分開命名，搜尋一次就能找到三組。'],
    link:['Add another password','教學 · 新增第二組密碼'] },
  { icon:'calendar', name:['Change reminders','定期更新提醒'], view:'intervals', lesson:'reminders',
    title:['One account, two schedules.','同一個帳號，分開提醒。'],
    text:['Your course login changes every 3 months and your practice PIN every 6. Give each field its own reminder. When you open your vault, the list of due fields takes you straight to the one to update.','課程登入密碼每 3 個月換一次，練習區 PIN 每 6 個月換一次。各自設定提醒，更新其中一組不會改動另一組的日期。解鎖後，從到期清單點一下就能找到該更新的欄位。'],
    link:['Set separate reminders','教學 · 分別設定提醒'] },
  { icon:'photo', name:['Encrypted photos','加密照片'], view:'photoSave', lesson:'password-12',
    title:['Your recipe and course login, together.','打開課程帳號，就能找到配方卡。'],
    text:['Add up to four low-risk photos to an entry, like a recipe from a baking class. SecureVault encrypts compressed copies and thumbnails on your phone and includes them in encrypted backups. Keep your originals.','每筆資料可加入最多四張低風險照片，例如烘焙課的配方卡。App 會在手機上加密壓縮後的副本與縮圖，並納入加密備份。請另行保留需要的原圖。'],
    link:['Add a photo','教學 · 加入照片'] },
  { icon:'folder', name:['Vault & folders','保管庫與分類'], view:'home', lesson:'create',
    title:['Every login in its place.','每個帳號都有自己的位置。'],
    text:['Group accounts into folders and find them by name, alias or username. Add notes and photos to an entry, then revisit earlier versions in its history.','用資料夾整理帳號，透過名稱、別名或使用者名稱搜尋。在同一筆資料加入備註與照片，也能從歷史紀錄找回先前的內容。'],
    link:['Create your vault','教學 · 建立保管庫'] },
  { icon:'key', name:['Password generator','密碼產生器'], view:'generator', lesson:'password',
    title:['Different rules for each password.','每組密碼，依規定產生。'],
    text:['Choose a length and mix of uppercase, lowercase, digits and symbols for each new password. For a numeric PIN, choose 4 to 12 digits.','每次產生密碼都能調整長度，選擇大寫字母、小寫字母、數字或符號。需要純數字的 PIN 碼時，可選 4 到 12 位數。'],
    link:['Add a password','教學 · 新增密碼'] },
  { icon:'fingerprint', name:['Android Autofill','Android 自動填入'], view:'picker', lesson:'autofill',
    title:['Choose what to fill.','自己選擇要填入的資料。'],
    text:['Enable SecureVault in Android’s autofill settings. Tap the email and password boxes separately. Check the app or site and choose your login each time. Confirm each personal detail before filling it.','在 Android 設定裡啟用 SecureVault 自動填入。帳號和密碼分兩次點，每次都先核對 App 或網站，再選擇帳號。填入個人資料前也會逐欄請你確認。'],
    link:['Set up Autofill','教學 · 自動填入'] },
  { icon:'backup', name:['Encrypted backups','加密備份'], view:'elsewhere', lesson:'backup',
    title:['Choose where your backup goes.','備份存在哪裡，由你決定。'],
    text:['Save an encrypted backup to a folder you choose. Keep your 24 recovery words separately and offline. To restore on a new phone, you’ll need both the backup file and the words that protect it.','選擇資料夾保存加密備份，另將 24 個復原詞離線保管。在新手機上還原時，需要同時備妥檔案和該份備份對應的復原詞。'],
    link:['Back up and restore','教學 · 備份與換機'] },
  { icon:'refresh', name:['Recovery words','更換復原詞'], view:'changeIntro', lesson:'rekey',
    title:['Lost your recovery words?','找不到復原詞了？'],
    text:['If you can still unlock and verify access to the original vault, you can create 24 new words and re-encrypt it on your phone. Make a fresh backup. Earlier backups still need the old words.','只要仍能解鎖原保管庫並再次通過驗證，就能在原手機產生 24 個新詞，重新加密保管庫。完成後請立即做一份新備份。舊備份仍需舊詞才能開啟。'],
    link:['Practice replacing the 24 words','教學 · 更換 24 個復原詞'] },
  { icon:'type', name:['Text size','字體大小'], view:'sizeSample', lesson:'size',
    title:['Make logins easier to read.','帳號看得更清楚。'],
    text:['Try all three text sizes here. In the app, choose Appearance → Text size. The account gets the full line. A date appears below it only when two entries share both a name and an account.','在這裡試試小、中、大三種字級。App 裡可到「外觀設定」調整。帳號能用整行寬度，只有平台名稱和帳號都相同時，才會在下方顯示建立日期。'],
    link:['Adjust text size','教學 · 調整字體大小'] },
  { icon:'shield', name:['Security settings','安全性設定'], view:'securitySample', lesson:'security',
    title:['A second check before use.','看密碼前，再確認是你。'],
    text:['High-security mode checks your identity before sensitive actions, even in an unlocked vault. Explore hidden patterns, screen protection and auto-lock in Security.','開啟高安全模式後，即使保管庫已解鎖，顯示或複製密碼前仍會再驗證身分。到「安全性」也能隱藏圖形軌跡、保護螢幕和設定自動鎖定。'],
    link:['Explore Security','教學 · 安全性設定'] }
];

export function featurePanel(t, feature, i, prefix) {
  const sizes = feature.view==='sizeSample'?`<div class="size-picker" role="group" aria-label="${t('Try a text size in the preview','切換示意圖的字體大小')}" hidden>
    ${['small','medium','large'].map((size,n)=>`<button type="button" data-size="${size}" aria-pressed="${n===2}">${[t('Small','小'),t('Medium','中'),t('Large','大')][n]}</button>`).join('')}
  </div>`:'';
  return `<article class="preview" id="${prefix}-${i}" ${i ? 'hidden' : ''}>
    <div class="mock" aria-hidden="true">
      <div class="sv-ui sv-${feature.view}-view">${screen(t,feature.view)}</div>
    </div>
    <div class="caption"><h3>${t(...feature.title)}</h3>${sizes}<p>${t(...feature.text)}</p>
      <a class="text-link" href="${t('guide.html','guide.zh-Hant.html')}#${feature.lesson}">${t(...feature.link)} ${icon('arrow')}</a>
    </div>
  </article>`;
}
