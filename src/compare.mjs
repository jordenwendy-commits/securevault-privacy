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
      benefit:t('Keep photos with logins','帳密和照片一起找'),
      reason:t('Find the login, notes and photos in one place without switching between your browser and photo gallery.',
        '帳密、備註和照片放在同一筆紀錄，不必在瀏覽器和相簿之間來回找。'),
      alternative:t('Use the password manager built into Chrome and Android without buying another app.',
        '直接使用 Chrome 和 Android 內建的工具，不必再買 App。'),
      demo:['password',t('See how to add a login','看如何新增帳密')],
      question:t('I already use Chrome. Why buy another app?', 'Chrome 已經能記密碼，為什麼還要買一個 App？'),
      answer:t('Taking a photography class? Name the entry “Photography” and add the course login, room number and a photo of the schedule. One search brings up all three, and your encrypted backup includes the photo, too.',
        '報名攝影課後，把上課平台的帳密、教室位置和課表照片存成一筆叫「攝影課」的紀錄。出門前搜一次就能全部找到，換手機時也能從加密備份還原課表照片。'),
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
        [t('Storage in Chrome','Chrome 儲存方式'), `https://support.google.com/chrome/answer/95606?hl=${googleLang}&amp;co=GENIE.Platform%3DAndroid`],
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
        [t('Database backups','資料庫備份'),'https://github.com/Kunzisoft/KeePassDX/wiki/Backup'],
        [t('Passkeys','通行金鑰'),'https://github.com/Kunzisoft/KeePassDX/wiki/Passkeys']
      ]
    }
  ];
}

export function compare({ t, section }) {
  const peers = products(t);
  const rows = [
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
      t('Android Autofill shows the app or website. You confirm unfamiliar matches before filling.',
        '支援 Android 自動填入。畫面會顯示目標 App 或網站，未精確比對時會再次請你確認。')],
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
          ${t('Use SecureVault for low-risk logins only. You’ll need to add logins manually if they’re in a CSV file or KeePass database. Keep your recovery words offline, separate from your encrypted backup.',
            'SecureVault 僅建議用於低風險帳密。現有的 CSV 檔案或 KeePass 資料庫無法直接匯入，需手動新增。請將復原詞離線保管，並與加密備份檔分開存放。')}</p>
        <div class="compare-sources">
          <strong>${t('Official sources','官方資料')}</strong>
          ${p.sources.map(([label,url])=>`<a href="${url}" referrerpolicy="no-referrer">${label}${icon('arrow')}</a>`).join('\n          ')}
        </div>
        <p class="review-date">SecureVault ${version} · ${t('Personal use on Android · Checked','Android 個人使用情境 · 資料查核日期')} <time datetime="${reviewed}">${reviewed}</time><br>
          ${t('Features depend on your plan, device and Android version.', '實際功能依方案、裝置與 Android 版本而異。')}</p>
      </article>`).join('')}
      <section class="before-switch">
        <div>
          <h2>${t('Before you switch','換用前，先確認三件事')}</h2>
          <a class="text-link" href="${guide}#backup">${t('Practice backup and restore','練習備份與還原')} ${icon('arrow')}</a>
        </div>
        <div>
          <h3>${t('What should I keep in SecureVault?','哪些資料適合放進 SecureVault？')}</h3>
          <p>${t('Use it for low-risk logins. As explained in the <a href="terms/en.html">terms of use</a>, keep banking and payment credentials, crypto wallet recovery phrases and identity documents out of the vault.',
            '建議僅用來管理低風險的帳號密碼。依照<a href="terms/zh-Hant.html">服務條款</a>，請勿存放銀行或支付帳戶憑證、加密貨幣錢包助記詞或身分證件。')}</p>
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
