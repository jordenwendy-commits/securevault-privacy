import { icon } from './icons.mjs';

// Public Android documentation reviewed on the date shown below.
// Keep the labels, both translations and the sources together when updating.
const reviewed = '2026-12-17';
const version = '1.1.0';

function products(t) {
  const googleLang = t('en', 'zh-Hant');
  const androidPasskeys = t('Available on Android 14 and later.', '支援 Android 14 以上版本。');
  return [
    {
      id:'google', name:t('Google Password Manager','Google 密碼管理工具'),
      benefit:t('One account, several passwords','一個帳號，多組密碼'),
      reason:t('Save several passwords under one account. Give each a name so you can pick the right one at a glance.',
        '同一筆帳號能存多組密碼。每組都能依用途命名，找一次就知道該用哪一組。'),
      alternative:t('Use the password manager built into Chrome and Android without buying another app.',
        '直接使用 Chrome 和 Android 內建的工具，不必再買 App。'),
      demo:['password-7',t('Try adding a second password','練習在同一筆帳號新增密碼')],
      question:t('One account. Which password opens the PDF?', '同一個帳號，登入和開 PDF 用的密碼不同？'),
      answer:t('Save a 16-character login, a six-digit practice PIN and the teacher’s PDF password under one course. Choose the length and characters for passwords you create. Save the PDF password exactly as provided.',
        '同一門課，網站登入用 16 個字元，講義 PDF 有老師給的密碼，練習區又限定 6 位數 PIN。三組都放在同一筆課程帳號裡。收到的密碼照原樣存，自己設定的則依各自規定選擇長度和字元類型。'),
      fields:t('Google documents multiple saved logins and protected notes. Its help pages do not list multiple named password fields in one login.',
        'Google 支援多筆登入資料和受保護的附註。官方說明未列出在同一筆登入資料中新增多個可命名的密碼欄位。'),
      photos:t('Google’s help does not list photo attachments for saved logins.',
        'Google 官方說明未列出在登入資料中附加照片的功能。'),
      vault:t('Chrome can store passwords locally when signed out, or in your Google Account when signed in.',
        '未登入 Chrome 時，密碼存在裝置上。登入後可選擇存到 Google 帳戶。'),
      sync:t('Passwords saved to your Google Account are available on your other signed-in devices.',
        '存到 Google 帳戶的密碼，可在登入同一帳戶的其他裝置上使用。'),
      move:t('Sign in to the same Google Account. Transfer any passwords saved only on the old device separately.',
        '登入同一個 Google 帳戶。只存在舊手機的密碼需要另外移轉。'),
      fill:t('Autofills passwords in Chrome and Android apps. Can alert you to compromised passwords.',
        '可在 Chrome 和 Android App 自動填入密碼，也能提醒你哪些密碼可能已外洩。'),
      passkeys:t('Can save and use passkeys on supported devices.', '可在相容裝置上儲存及使用通行金鑰。'),
      plan:t('Built into Chrome and Android.', 'Chrome 和 Android 內建。'),
      sources:[
        [t('Google Password Manager','Google 密碼管理工具'), `https://support.google.com/accounts/answer/6208650?hl=${googleLang}`],
        [t('Android logins and notes','Android 登入與附註'), `https://support.google.com/chrome/answer/95606?hl=${googleLang}&amp;co=GENIE.Platform%3DAndroid`],
        [t('Multiple logins in Chrome','Chrome 多筆登入資料'), `https://support.google.com/chrome/answer/95606?hl=${googleLang}&amp;co=GENIE.Platform%3DDesktop`],
        [t('Android integration','Android 整合'), 'https://passwords.google/']
      ]
    },
    {
      id:'bitwarden', name:'Bitwarden',
      benefit:t('Save new logins offline','斷網也能存新密碼'),
      reason:t('Create and update logins without waiting for a connection or running a server.',
        '隨時都能新增或修改帳密，不必等網路恢復，也不用架設伺服器。'),
      alternative:t('Sync changes between your phone and computer on the free plan when online.',
        '免費版就能在連線時同步手機和電腦上的密碼。'),
      demo:['password-3',t('Try the password generator tutorial','看如何產生和儲存密碼')],
      question:t('What if I lose signal before I save a password?', '剛改完密碼就斷線，來得及存嗎？'),
      answer:t('If the train goes into a tunnel just after you change a password online, you can still save it in SecureVault. No need to leave it in a notes app. An unlocked Bitwarden vault is read-only offline.',
        '搭車時，剛在網站改完密碼就進了隧道。你仍能直接把新密碼存進 SecureVault，省去先抄在備忘錄、稍後再補登的麻煩。Bitwarden 離線時只能讀取已解鎖的保管庫。'),
      fields:t('Add named custom fields to a login. The Hidden type masks the value on screen.',
        '可在登入資料中加入自訂欄位並命名。選擇「Hidden」類型即可遮蔽欄位內容。'),
      photos:t('Premium and other paid plans support encrypted file attachments, including images.',
        'Premium 等付費方案支援加密檔案附件，包含圖片。'),
      vault:t('Use a Bitwarden account with the hosted service or a server you run yourself.',
        '使用 Bitwarden 帳號，可以選用官方雲端或自架伺服器。'),
      sync:t('Online changes sync through the server. You can read an unlocked vault offline.',
        '連線時透過伺服器同步。離線時可以查看已解鎖的保管庫。'),
      move:t('Sign in and complete any required verification to download the latest synced vault.',
        '登入帳號並完成必要的驗證，即可下載最近同步的保管庫。'),
      fill:t('Autofills logins in Android apps and browsers using matches for the app or site.',
        '依 App 或網站比對登入資料，可在 Android App 與瀏覽器自動填入。'),
      passkeys:androidPasskeys,
      plan:t('Free personal plan with sync. Paid upgrades are optional.', '個人免費版包含同步，也可付費升級。'),
      sources:[
        [t('Offline mode','離線模式'),'https://bitwarden.com/help/using-bitwarden-offline/'],
        [t('Vault sync','保管庫同步'),'https://bitwarden.com/help/vault-sync/'],
        [t('Autofill','自動填入'),'https://bitwarden.com/help/auto-fill-android/'],
        [t('Passkeys','通行金鑰'),'https://bitwarden.com/help/storing-passkeys/'],
        [t('Attachments','檔案附件'),'https://bitwarden.com/help/attachments/'],
        [t('Custom fields','自訂欄位'),'https://bitwarden.com/help/custom-fields/'],
        [t('Personal plans','個人方案'),'https://bitwarden.com/pricing/']
      ]
    },
    {
      id:'1password', name:'1Password',
      benefit:t('Pay once, no renewals','一次買斷，免續訂'),
      reason:t('One Android purchase covers the vault, password generator, Autofill and encrypted backups.',
        '買一次就能使用保管庫、密碼產生器、自動填入和加密備份，不用每年續訂。'),
      alternative:t('A membership keeps your logins up to date across multiple devices and browser extensions.',
        '訂閱後可在多台裝置和瀏覽器擴充功能間自動同步帳密。'),
      demo:['autofill',t('See Android Autofill in action','看 Android 如何自動填入')],
      question:t('If I mostly use one phone, do I need a subscription?', '平常只用一支手機，需要付月費嗎？'),
      answer:t('If you look up and fill passwords on one Android phone, SecureVault lets you do both without another recurring bill. If you often switch between a laptop and phone, 1Password can save you the work of updating both copies.',
        '如果你平常都在同一支 Android 手機查密碼、填帳號，選 SecureVault 就能省下一筆固定開銷。若經常在手機和電腦之間切換，1Password 的同步功能能省去兩邊更新的工夫。'),
      fields:t('Add named Password fields to a login. The official guide shows how on the web and desktop.',
        '支援新增並命名「Password」自訂欄位。官方文件示範網頁版與桌面版的設定方式。'),
      photos:t('Store images and other files in a vault, either separately or attached to items.',
        '可將圖片與其他檔案存入保管庫，獨立保存或附在項目中。'),
      vault:t('Sign in to a 1Password account to access your encrypted vaults in the apps and browser extension.',
        '使用 1Password 帳號，在 App 和瀏覽器擴充功能裡存取加密保管庫。'),
      sync:t('Changes sync across devices. Previously synced data stays available offline.',
        '自動同步各裝置上的變更，已同步的資料可以離線查看。'),
      move:t('Add your account on the new device. For password-based accounts, keep your Secret Key and account password handy.',
        '在新裝置加入帳號。使用帳號密碼登入時，請備妥 Secret Key 和帳號密碼。'),
      fill:t('Saves and fills logins in compatible apps and browsers. Watchtower flags weak or compromised passwords.',
        '可在相容的 App 和瀏覽器儲存與填入帳密。Watchtower 也會提醒你留意弱密碼和外洩風險。'),
      passkeys:androidPasskeys,
      plan:t('Paid individual subscription after the trial.', '個人方案試用期結束後需付費訂閱。'),
      sources:[
        [t('Sync and offline access','同步與離線使用'),'https://support.1password.com/sync/'],
        [t('Emergency Kit','緊急救援包'),'https://support.1password.com/emergency-kit/'],
        [t('Android sign-in','Android 登入功能'),'https://support.1password.com/android-autofill/'],
        [t('Images and files','圖片與檔案'),'https://support.1password.com/files/'],
        [t('Password fields','密碼欄位'),'https://support.1password.com/custom-fields/'],
        [t('Individual plan','個人方案'),'https://1password.com/pricing/personal']
      ]
    },
    {
      id:'keepassdx', name:'KeePassDX',
      benefit:t('Keep five recent backups','自動留存最近五份備份'),
      reason:t('Set up automatic backups in the app. Keep the five most recent encrypted copies in a folder you choose.',
        '在 App 內就能設定自動備份，指定資料夾會保留最近五份自動產生的加密副本。'),
      alternative:t('Keep using your existing KeePass database with other compatible apps.',
        '可直接沿用現有的 KeePass 資料庫，也能用其他相容工具開啟。'),
      demo:['backup-2',t('See how folder backups work','看如何設定備份資料夾')],
      question:t('Both work offline. How do I keep a backup current?', '兩款都能離線用，怎麼避免忘記備份？'),
      answer:t('With automatic backups enabled, editing a login triggers a backup in SecureVault. KeePassDX users can copy the database manually or automate it with a separate tool. With either app, keep a backup off your phone in case you lose it.',
        '在 SecureVault 開啟自動備份後，改完帳密就會觸發備份。使用 KeePassDX 時，你可以手動複製資料庫，或搭配其他工具自動備份。為防手機遺失，兩款都建議在手機以外的地方另存一份。'),
      fields:t('KeePassDX templates support named protected fields that mask values like a password.',
        '可在 KeePassDX 範本中設定具名的受保護欄位，像密碼一樣遮蔽內容。'),
      photos:t('Attach images and other files to an entry. Attachments are encrypted in the KeePass database.',
        '可將圖片和其他檔案附加到項目，一起加密保存在 KeePass 資料庫。'),
      vault:t('Open a local KeePass database such as a .kdbx file. A KeePassDX account is unnecessary.',
        '直接開啟本機的 KeePass 資料庫，例如 .kdbx 檔，不用註冊 KeePassDX 帳號。'),
      sync:t('Edit a local file offline. A compatible file manager or cloud app can transfer it between devices.',
        '可以離線編輯本機檔案。跨裝置傳送檔案由相容的檔案管理器或雲端 App 負責。'),
      move:t('Open the database on the new phone with its master password, key file or both, as configured.',
        '在新手機開啟資料庫，依原設定使用主密碼、金鑰檔或兩者解鎖。'),
      fill:t('Android Autofill and the optional Magikeyboard can fill fields from your database.',
        '可以用 Android 自動填入，也可以透過 Magikeyboard 鍵盤填寫欄位。'),
      passkeys:androidPasskeys,
      plan:t('Free, open-source core features. An optional Pro version supports development.',
        '開放原始碼，核心功能免費。可選購 Pro 版支持開發。'),
      sources:[
        [t('Features and editions','功能與版本'),'https://github.com/Kunzisoft/KeePassDX'],
        [t('File management and sync','檔案管理與同步'),'https://github.com/Kunzisoft/KeePassDX/wiki/File-Manager-and-Sync'],
        [t('Attachments','檔案附件'),'https://github.com/Kunzisoft/KeePassDX/wiki/Attachments'],
        [t('Templates','欄位範本'),'https://github.com/Kunzisoft/KeePassDX/wiki/Templates'],
        [t('Database backups','資料庫備份'),'https://github.com/Kunzisoft/KeePassDX/wiki/Backup'],
        [t('Passkeys','通行金鑰'),'https://github.com/Kunzisoft/KeePassDX/wiki/Passkeys']
      ]
    }
  ];
}

export function compare({ t, section }) {
  const peers = products(t);
  const rows = [
    ['fields','lock',t('Multiple passwords','同一筆多組密碼'),
      t('Name each field. Generate passwords of 4–64 characters using letters, digits or symbols, or PINs of 4–12 digits.',
        '密碼和 PIN 可分欄命名。產生密碼時可選 4–64 個字元，搭配大小寫字母、數字或符號。PIN 可選 4–12 位數字。')],
    ['photos','photo',t('Photos & files','照片與附件'),
      t('Up to four photos per entry. Compressed copies and thumbnails are encrypted on device and included in encrypted backups.',
        '每筆最多可拍攝或選取四張照片。手機會壓縮照片，將副本與縮圖一起加密存放，並納入加密備份。')],
    ['vault','folder',t('Storage & account','儲存與帳號'),
      t('Save and edit entries on your phone offline. No SecureVault account or internet permission required.',
        '密碼存在手機上，可離線新增、修改。App 不要求網路權限，也不用註冊 SecureVault 帳號。')],
    ['sync','backup',t('Device sync','跨裝置同步'),
      t('No built-in sync. You can back up to a folder automatically. A separate cloud app can upload those files.',
        '沒有內建跨裝置同步。可自動備份到指定資料夾，上傳由你選用的雲端 App 負責。')],
    ['move','phone',t('New phone','換手機'),
      t('Restore the key with your 24 recovery words, then import the matching .svbackup file. You need both.',
        '先用 24 個復原詞還原金鑰，再匯入對應的 .svbackup 加密檔。兩者缺一不可。')],
    ['fill','fingerprint',t('Password autofill','密碼自動填入'),
      t('Choose by name when multiple passwords match. Confirm unfamiliar apps or sites before filling.',
        '相容的 App 或網站要求密碼時，若有多組可填入，就依名稱選擇。未精確比對時會再請你確認。')],
    ['passkeys','key',t('Passkeys','通行金鑰（Passkey）'),
      t('SecureVault cannot save or use passkeys yet.', '尚未支援通行金鑰。')],
    ['plan','tag',t('Pricing model','收費方式'),
      t('One-time purchase on Google Play. No subscription.', 'Google Play 一次買斷，免訂閱。')]
  ];
  const guide = t('guide.html','guide.zh-Hant.html');
  const comparisonTitle = t('Android password managers','Android 密碼管理工具比較');
  return `
    <div class="compare-intro">
      <div class="wrap">
        <div class="eyebrow">${comparisonTitle}</div>
        <h1>${t('Why choose <em>SecureVault</em>?', '為什麼選 <em>SecureVault</em>？')}</h1>
        <p>${t('Manage passwords mostly on one Android phone? Pay once and choose where your encrypted backups go. SecureVault needs no sign-up or internet permission.',
          '主要用一支 Android 手機管理密碼？SecureVault 一次買斷，免註冊，也不要求網路權限。加密備份要存在哪裡，由你決定。')}</p>
      </div>
    </div>
    <div class="wrap comparisons">
      <nav class="product-choices" aria-label="${t('SecureVault benefits by comparison','選擇比較對象，查看 SecureVault 的優勢')}">
        ${peers.map(p=>`<a href="#${p.id}" aria-controls="${p.id}">
          <span>vs. ${p.name}</span>
          <strong>${p.benefit}</strong>
        </a>`).join('\n        ')}
      </nav>
${peers.map((p,i)=>`
      <article class="comparison" id="${p.id}" aria-labelledby="question-${p.id}">
        <div class="print-heading">
          <span>FaradayLab · ${comparisonTitle}</span>
          <span>${i+1} / ${peers.length}</span>
        </div>
        <div class="buyer-question">
          <h2 id="question-${p.id}">${p.question}</h2>
          <div>
            <p>${p.answer}</p>
            <a class="text-link" href="${guide}#${p.demo[0]}">${p.demo[1]} ${icon('arrow')}</a>
          </div>
        </div>
        <table aria-label="${t('SecureVault compared with ','SecureVault 比較對象為 ')}${p.name}">
          <thead><tr>
            <th scope="col">${t('Feature','比較項目')}</th>
            <th scope="col">${icon('shield')}SecureVault</th>
            <th scope="col">${p.name}</th>
          </tr></thead>
          <tbody>
            <tr class="advantages">
              <th scope="row">${icon('check')}${t('Key strengths','主要優勢')}</th>
              <td>${p.reason}</td>
              <td>${p.alternative}</td>
            </tr>
            ${rows.map(([key,img,label,value])=>`<tr>
              <th scope="row">${icon(img)}${label}</th>
              <td>${value}</td>
              <td>${p[key]}</td>
            </tr>`).join('\n            ')}
          </tbody>
        </table>
        <p class="print-note"><strong>${t('Before you switch','換用前請留意')}</strong>
          ${t('Low-risk data only. Keep IDs out of the vault and retain original photos. CSV and KeePass logins need manual entry. Store recovery words offline, separate from your backup.',
            '僅建議存放低風險資料，請勿存放身分證件。照片為壓縮副本。現有的 CSV 檔案或 KeePass 資料庫無法直接匯入，需手動新增。請將復原詞離線保管，並與加密備份檔分開存放。')}</p>
        <div class="compare-sources">
          <strong>${t('Official sources','官方資料')}</strong>
          ${p.sources.map(([label,url])=>`<a href="${url}" referrerpolicy="no-referrer">${label}${icon('arrow')}</a>`).join('\n          ')}
        </div>
        <p class="review-date">SecureVault ${version} · ${t('Personal use on Android · Checked','Android 個人使用情境 · 資料查核日期')} <time datetime="${reviewed}">${reviewed}</time><br>
          ${t('Features depend on your plan, device and Android version.', '實際功能依方案、裝置與 Android 版本而異。')}</p>
      </article>`).join('')}
      <section class="before-switch">
        <div>
          <h2>${t('Before you switch','換用前的常見問題')}</h2>
          <a class="text-link" href="${guide}#backup">${t('Practice backup and restore','練習備份與還原')} ${icon('arrow')}</a>
        </div>
        <div>
          <h3>${t('What should I keep in SecureVault?','哪些資料適合放進 SecureVault？')}</h3>
          <p>${t('Use it for low-risk information only. As explained in the <a href="terms/en.html">terms of use</a>, keep banking and payment credentials, crypto wallet recovery phrases and identity documents out of the vault.',
            '建議僅用來管理低風險資料。依照<a href="terms/zh-Hant.html">服務條款</a>，請勿存放銀行或支付帳戶憑證、加密貨幣錢包助記詞或身分證件。')}</p>
          <h3>${t('Can I delete my cloud originals after adding photos?','加入照片後，可以刪掉雲端原圖嗎？')}</h3>
          <p>${t('Keep any original you need. SecureVault saves a JPEG copy with a maximum long edge of 1,600 pixels. It leaves gallery and cloud originals untouched. Check the copy and test restoring an encrypted backup before cleaning up any duplicates. Keep a separate copy if you need full resolution.',
            '請先保留需要的原圖。SecureVault 儲存的是長邊最多 1,600 像素的 JPEG 副本，不會刪除相簿或雲端原圖。整理重複照片前，先檢查副本是否清晰，並實際測試加密備份能否還原。需要原始畫質時，請另外保存原檔。')}</p>
          <a class="text-link photo-lesson" href="${guide}#password-12">${t('See how to add a photo','練習加入加密照片')} ${icon('arrow')}</a>
          <h3>${t('Can I import my existing logins?','原本的密碼可以直接匯入嗎？')}</h3>
          <p>${t('SecureVault restores its own encrypted backups. It cannot import CSV or KeePass databases directly. If you switch, add entries manually and check them before removing any originals.',
            'SecureVault 只能還原自己的加密備份，無法直接匯入 CSV 或 KeePass 資料庫。若要換用，請手動新增並確認每筆資料，先保留原始紀錄。')}</p>
          <h3>${t('What if I lose my phone?','手機不見了，還拿得回資料嗎？')}</h3>
          <p>${t('Keep a tested backup away from your phone. Store the matching recovery words separately and offline. FaradayLab cannot reset your key or retrieve a lost backup.',
            '請在手機以外的地方保存一份測試過的備份，另將對應的復原詞離線保管。FaradayLab 無法替你重設金鑰或取回遺失的備份。')}</p>
          <a class="text-link" href="${section('security')}">${t('Read about vault security','了解保管庫的安全設計')} ${icon('arrow')}</a>
        </div>
      </section>
    </div>`;
}
