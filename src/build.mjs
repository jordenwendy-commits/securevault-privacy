// Run with node src/build.mjs. Static pages require no server-side runtime.
import { readFileSync, writeFileSync } from 'node:fs';
import { icon } from './icons.mjs';
import { phone, features, featurePanel } from './preview.mjs';
import { guide } from './guide.mjs';
import { compare } from './compare.mjs';
import { verification, about } from './stories.mjs';
import { logoStory } from './logo.mjs';
import { safeStory } from './safe.mjs';
import { materialSymbols } from './material.mjs';
import { models, theoremCount } from './source.mjs';

const root = new URL('../', import.meta.url);
const contact = 'securevault.faradaylab@gmail.com';
const site = 'https://jordenwendy-commits.github.io/securevault-privacy/';
const path = (page, zh) => page + (zh ? '.zh-Hant' : '') + '.html';
const logo = '<img src="assets/orbit.svg" alt="" width="39" height="39">FaradayLab';

function pageShell(page, zh, render) {
  const t = (english, chinese) => zh ? chinese : english;
  const lang = t('en','zh-Hant');
  const home = path('index', zh);
  const section = (id) => (page === 'index' ? '' : home) + '#' + id;
  const nav = [
    ['home', t('Home','首頁'), section('home')],
    ['features', t('Features','功能'), section('features')],
    ['compare', t('Compare','產品比較'), path('compare',zh)],
    ['guide', t('User guide','使用教學'), path('guide',zh)],
    ['security', t('Security','安全性'), section('security')],
    ['verification', t('Formal verification','形式化驗證'), path('verification',zh)],
    ['about', t('About','關於我'), path('about',zh)]
  ];
  const titles = {
    compare:t('Compare Android password managers – SecureVault','Android 密碼管理工具比較｜SecureVault'),
    guide:t('Android user guide – SecureVault','Android 使用教學｜SecureVault'),
    index:t('SecureVault – Offline password manager for Android','SecureVault｜Android 離線密碼管理工具'),
    verification:t('Formal verification in Lean 4 – SecureVault','Lean 4 形式化驗證｜SecureVault'),
    about:t('Jordan Lee – The story behind SecureVault','Jordan Lee｜SecureVault 背後的故事')
  };
  const description = {
    compare:t('Compare SecureVault with five ways to manage passwords on Android. Explore offline editing, named password fields, family sharing, backups and reminders.','從瀏覽器內建工具、雲端同步到本機保管庫，依五種使用情境比較 SecureVault 的多組密碼、離線編輯、備份與更新提醒。'),
    guide:t('Practice eight Android tasks, including adjusting text size, using Security settings, setting reminders, changing recovery words and restoring a backup.','透過八堂 Android 互動教學，練習建立保管庫、新增密碼、自動填入、備份與換機、定期更新提醒、更換復原詞、調整字體大小和設定安全性。'),
    index:t('SecureVault encrypts passwords, PINs and photos offline on Android. The app does not send your vault to FaradayLab. You choose where to store encrypted backups.','SecureVault 在 Android 手機上離線加密密碼、PIN 碼與照片。App 不會把保管庫傳給 FaradayLab，加密備份存在哪裡由你決定。'),
    verification:t('Explore Lean 4 models of pattern delays, background locking, recovery word changes and sync decisions. Browse the theorem index and the limits of each proof.','探索 Lean 4 如何驗證圖形解鎖等待時間、背景鎖定、更換復原詞與同步決策。查看定理索引及證明範圍。'),
    about:t('Meet Jordan Lee, a wireless engineer in Taiwan, and discover how his interest in quantum information shapes his work on SecureVault.','認識來自臺灣的無線通訊工程師 Jordan Lee，了解他開發 SecureVault 的初衷與量子研究夢想。')
  };
  const pageHref = l => path(page,l);
  const resources = ['<link rel="stylesheet" href="assets/site.css">'];
  if (page === 'index') resources.push('<link rel="stylesheet" href="assets/logo.css">',
    '<link rel="stylesheet" href="assets/safe.css">', '<script defer src="assets/safe.js"></script>');
  if (page === 'index' || page === 'guide') {
    resources.push('<link rel="stylesheet" href="assets/screens.css">');
  }
  if (page === 'guide') {
    resources.push('<link rel="stylesheet" href="assets/guide.css">', '<script defer src="assets/guide.js"></script>');
  }
  if (page === 'compare') {
    resources.push('<link rel="stylesheet" href="assets/compare.css">', '<script defer src="assets/compare.js"></script>');
  }
  const current = page === 'index' ? 'home' : page;
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${titles[page]} | FaradayLab</title>
  <meta name="description" content="${description[page]}">
  <meta name="theme-color" content="#050a15">
  <link rel="icon" href="assets/orbit.svg">
  <link rel="preload" as="font" type="font/woff2" href="assets/manrope.woff2" crossorigin>
  <link rel="alternate" hreflang="en" href="${site + pageHref(false)}">
  <link rel="alternate" hreflang="zh-Hant" href="${site + pageHref(true)}">
  ${resources.join('\n  ')}
  <noscript><link rel="stylesheet" href="assets/without-js.css"></noscript>
  <script defer src="assets/site.js"></script>
</head>
<body class="${page}">
  <a class="skip" href="#main">${t('Skip to content','跳到主要內容')}</a>
  <header class="site-header">
    <div class="wrap topbar">
      <a class="brand" href="${section('home')}">${logo}</a>
      <nav id="navigation" aria-label="${t('Main','主選單')}">
        ${nav.map(([id,label,href])=>`<a data-page="${id}" href="${href}" ${current===id?'aria-current="page"':''}>${label}</a>`).join('\n        ')}
      </nav>
      <div class="actions">
        <a class="privacy-link" data-page="privacy" href="${section('privacy')}">${t('Privacy','隱私權')}</a>
        <details class="language">
          <summary aria-label="${t('Language, English','語言，繁體中文')}">${icon('globe')}${t('EN','繁中')}${icon('chevron')}</summary>
          <div>
            <a href="${pageHref(false)}" lang="en" hreflang="en" ${zh?'':'aria-current="true"'}>English${zh?'':icon('check')}</a>
            <a href="${pageHref(true)}" lang="zh-Hant" hreflang="zh-Hant" ${zh?'aria-current="true"':''}>繁體中文${zh?icon('check'):''}</a>
          </div>
        </details>
        <button class="menu" aria-expanded="false" aria-label="${t('Navigation menu','導覽選單')}" aria-controls="navigation">${icon('menu')}${icon('close')}</button>
      </div>
    </div>
  </header>
  <main id="main">${page==='guide'||page==='index'?materialSymbols():''}${render({t, lang, zh, section, contact})}</main>
  <footer>
    <div class="wrap footer-row">
      <a class="brand" href="${section('home')}">${logo}</a>
      <div class="foot-links">
        <a href="privacy/${lang}.html">${t('Privacy policy','隱私權政策')}</a>
        <a href="terms/${lang}.html">${t('Terms of service','服務條款')}</a>
        <a href="mailto:${contact}">${t('Contact','聯絡我')} ${icon('mail')}</a>
      </div>
      <small>© FaradayLab</small>
    </div>
  </footer>
</body>
</html>
`;
}

// Keep the original policy readable on the published root URL and preserve
// the existing privacy/ and terms/ URLs for all 13 supported languages.
function policy(lang,t) {
  const source = readFileSync(new URL(`privacy/${lang}.html`,root),'utf8');
  const body = source.match(/<body>([\s\S]*?)<\/body>/)[1];
  const nav = body.match(/<nav>(.*?)<\/nav>/)[1];
  const text = body.slice(body.indexOf('<h1>')).replaceAll('../terms/','terms/')
    .replaceAll('../archive/','archive/')
    .replace('>Terms of Service</a>', t('>Terms of Service</a>', '>服務條款</a>'))
    .replaceAll('h2>','h3>').replaceAll('h1>','h2>');
  return `<section id="privacy" class="policy">
    <div class="wrap">
      <div class="policy-text">
        ${text}
      </div>
      <aside><h3>${t('Policy languages','隱私權政策語言')}</h3>
        <div class="langs">${nav.replaceAll('../privacy/','privacy/')}</div>
      </aside>
    </div>
  </section>`;
}

function index({t, lang, zh}) {
  const slogan = '<span>We can’t lose</span> what we <em>never hold.</em>';
  const facts = [
    ['offline',t('Works offline','離線管理'),t('No internet permission','正式版無網路權限')],
    ['lock','AES-256-GCM',t('Passwords and photos','密碼與照片加密')],
    ['user',t('No sign-up','免註冊'),t('No SecureVault account','免建 SecureVault 帳號')],
    ['proof',t('Lean 4 proofs','Lean 4 證明'),t(`${Object.keys(models).length} models · ${theoremCount} theorems`,`${Object.keys(models).length} 個模型 · ${theoremCount} 條定理`)]
  ];
  const keyFlow = [
    ['file', t('24 recovery words','24 個復原詞'),
      t('SecureVault generates these words on your phone using BIP39.','SecureVault 在手機上依照 BIP39 標準產生這組單字。')],
    ['key', t('A 256-bit vault key','256 位元保管庫金鑰'),
      t('Your new phone can recreate the key from the same words in the same order.','換手機時，依原順序輸入這組單字，就能還原同一把金鑰。')],
    ['lock', 'AES-256-GCM',
      t('Your phone uses this key to encrypt passwords, photos and .svbackup files.','手機用這把金鑰保護密碼、照片和 .svbackup 備份檔。')]
  ];
  const topics = [
    ['vault-storage','offline', t('Does FaradayLab keep a copy of my vault?','FaradayLab 會保留我的保管庫副本嗎？'),
      t('No. SecureVault stores your vault on your Android phone. The app has no internet permission. FaradayLab doesn’t run a vault sync service. You can open, add and edit entries offline.',
        '不會。保管庫存在你的 Android 手機上。SecureVault 沒有網路權限，FaradayLab 也沒有提供保管庫同步服務。離線時，你仍可查看、新增和修改資料。'),
      t('You choose where to save encrypted backups. If you pick a cloud folder, your cloud storage app handles the upload. To restore on a new phone, you need the backup file and its 24 recovery words. Keep them separate.',
        '加密備份存在哪裡，由你決定。如果選擇雲端資料夾，上傳由你的雲端儲存 App 處理。換機時需要備份檔和對應的 24 個復原詞，請將兩者分開保管。')],
    ['vault-key','key', t('How does my phone protect the vault key?','手機如何保護保管庫金鑰？'),
      t('Your vault key encrypts your data. While the vault is open, SecureVault keeps this data encryption key (DEK) in its own process memory.',
        '保管庫金鑰負責加密你的資料，也稱為資料加密金鑰（DEK）。保管庫開啟時，SecureVault 會將 DEK 暫存在自己的程序記憶體中。'),
      t('<strong>On a normally functioning Android device, other ordinary apps cannot read this key directly.</strong> Android assigns each app a separate user ID (UID) by default. The Linux kernel isolates processes, and SELinux restricts access. Each process has its own virtual address space. Even if another app knows the address of the DEK, using that address in its own process cannot read SecureVault’s memory.',
        '<strong>在正常運作的 Android 手機上，其他一般 App 無法直接讀取這把金鑰。</strong>Android 預設為每個 App 分配獨立的使用者識別碼（UID）。Linux 核心負責隔離程序，SELinux 進一步限制存取權限。每個程序都有自己的虛擬位址空間，所以其他 App 即使知道 DEK 的位址，也無法在自己的程序裡用同一個位址讀到它。'),
      t('When you set a new pattern, SecureVault derives a key encryption key (KEK) to encrypt the DEK for storage. It uses your pattern, a random salt and 600,000 rounds of PBKDF2-HMAC-SHA256. On supported phones, a hardware-backed device key also contributes to the derivation. Choose a hard-to-guess pattern.',
        '設定新圖形時，SecureVault 會從圖形衍生出另一把金鑰（KEK），用來加密儲存在手機上的 DEK。衍生時會加入隨機鹽值，透過 PBKDF2-HMAC-SHA256 運算 60 萬次。支援的手機還會結合受硬體保護的裝置金鑰。請選擇難以猜測的圖形。'),
      t('If you enable biometrics, a separate hardware-backed Android Keystore key adds another layer of encryption. Each use of that key requires strong biometric authentication. SecureVault tries StrongBox first when creating it on supported phones. It can also use other hardware-backed Keystore implementations.',
        '開啟生物辨識後，Android Keystore 會用另一把受硬體保護的金鑰再加密一層。每次使用這把金鑰都需要通過強式生物辨識。建立這把金鑰時，支援的手機會優先嘗試 StrongBox，也可以使用其他受硬體保護的 Keystore 金鑰。'),
      t('Locking the vault overwrites the main copy of the DEK with zeros. This limits how long the key stays in memory. If the operating system or SecureVault’s own process is compromised, a memory dump could still expose the key or a temporary copy.',
        '上鎖時，SecureVault 會將 DEK 的主要副本覆寫為零，縮短金鑰留在記憶體裡的時間。如果作業系統或 SecureVault 自身的程序遭入侵，記憶體傾印仍可能暴露金鑰或暫存副本。'),
      t('<a href="https://source.android.com/docs/security/app-sandbox" referrerpolicy="no-referrer">How the Android app sandbox works</a>',
        '<a href="https://source.android.com/docs/security/app-sandbox?hl=zh-tw" referrerpolicy="no-referrer">閱讀 Android 官方的應用程式沙箱說明</a>')],
    ['high-security','shield',t('Why verify again after I unlock?','保管庫已解鎖，為什麼還要驗證？'),
      t('Imagine handing someone your phone to look at a photo while the vault is open. High-security mode adds a check before sensitive actions such as revealing or copying a password, autofill, opening photos or history and relaxing certain security settings.',
        '假設你把手機借給朋友看照片，保管庫卻還開著。高安全模式會在顯示或複製密碼、自動填入、查看照片或歷史紀錄，以及調低部分安全設定前，再次確認身分。'),
      t('New vaults created from scratch start with this mode on. Check your own status under Settings &amp; Backup → Security. You verify with a strong biometric if enabled, otherwise with your vault pattern. A successful check lasts up to 30 seconds. Locking the vault or sending the app to the background ends this period. <a href="guide.html#security">Explore Security settings</a>.',
        '全新建立的保管庫預設開啟高安全模式。到「設定與備份 → 安全性」查看目前狀態。已啟用生物辨識時使用強式生物辨識，僅用圖形時則畫圖形。通過後 30 秒內免重複驗證。保管庫上鎖或 App 進入背景就會提前結束。<a href="guide.zh-Hant.html#security">練習安全性設定</a>。')],
    ['fingerprint-change','fingerprint',t('What if I add or remove a fingerprint?','新增或刪除手機指紋會怎樣？'),
      t('Android may invalidate the biometric key for this vault. Before changing fingerprints, keep a tested encrypted backup and the matching recovery words separately. If the app reports that fingerprints changed, it does not count that as a wrong pattern.',
        'Android 可能會讓這個保管庫原本的生物辨識金鑰失效。變更指紋前，請先分開保存已測試的加密備份和對應的復原詞。App 顯示指紋設定變更時，不會將這次情況算成圖形錯誤。'),
      t('If you see this warning while the vault is still open, go to Security → Pattern Lock and set up the pattern again. This also sets up fingerprint protection again. If the vault has locked and its biometric key is invalid, use the recovery phrase to restore access.',
        '若看到提示時保管庫還開著，請到「安全性 → 圖形鎖」重新設定圖形，指紋保護會一起重新設定。如果保管庫已上鎖且生物辨識金鑰已失效，就需要用復原詞還原。')],
    ['encryption','lock', t('What does encryption protect?','加密能保護哪些資料？'),
      t('SecureVault uses AES-256-GCM for sensitive fields, photos and backup files. It generates a fresh random nonce for each encryption and checks the authentication tag before returning the content. The app has no account server and requests no internet permission in the Android release.','SecureVault 使用 AES-256-GCM 加密敏感欄位、照片與備份檔。每次加密都產生新的隨機初始值，解密時會先檢查驗證標籤。App 沒有帳號伺服器，Android 正式版也不要求網路權限。')],
    ['ecc','shield', t('Could breaking ECC expose my passwords?','如果 ECC 被破解，我的密碼會外洩嗎？'),
      t('Breaking elliptic curve cryptography (ECC) alone would not unlock your vault or an encrypted backup. SecureVault uses symmetric encryption. When you switch phones, the new phone derives the key from your recovery words. The two phones never need to exchange that key using ECC or RSA.','即使有人取得你的加密備份檔，光靠破解橢圓曲線密碼學（ECC）也無法解開它。SecureVault 使用對稱加密保護保管庫與備份。換機時，新手機能從復原詞重新產生同一把金鑰，兩支手機無需透過 ECC 或 RSA 交換金鑰。'),
      t('App update signatures and connections to cloud storage services may rely on public-key cryptography. Their security depends on the algorithms and software each service uses.','App 更新的數位簽章、雲端硬碟的連線加密，都可能用到公鑰密碼技術。這些環節是否受影響，要看各自使用的演算法和軟體。')],
    ['quantum','atom', t('What about quantum computers?','量子電腦會影響保管庫的安全嗎？'),
      t('A sufficiently powerful quantum computer could use Shor’s algorithm to break ECC and RSA. That method does not apply to AES-256. Quantum search could still speed up attempts to guess an AES key.','足夠強大的量子電腦可以用 Shor 演算法破解 ECC 和 RSA。這種方法不適用於 AES-256，但量子搜尋仍可能加快嘗試不同 AES 金鑰的速度。'),
      t('This distinction applies to the encryption of your saved data. We make no claim that the entire app or your phone is quantum-resistant.','這項分析只涵蓋已儲存資料的加密方式。單憑這點，無法保證整個 App 或手機都能抵抗量子攻擊。')],
    ['lost-words','key',t('I lost my recovery words. Can I still make a new backup?','復原詞遺失了，還能重新備份嗎？'),
      t('If you can still unlock the original vault and verify your pattern again, you can replace the 24 words on that phone. Complete any required biometric checks. Record the new words offline, lock and reopen the vault, then make and verify a fresh encrypted backup.',
        '如果你仍能在原手機解鎖保管庫、再次驗證圖形，並通過已啟用的生物辨識，就能更換 24 個復原詞。請離線記好新詞，依提示上鎖並重新解鎖，再建立並確認一份新的加密備份。'),
      t('Unlocking the phone alone is not enough. Earlier backups still need the old words. If all you have is an old backup without its words, a new phrase cannot open it. <a href="guide.html#rekey">Practice changing your recovery phrase</a>.',
        '只解開手機螢幕鎖還不夠。更換前的備份仍須使用舊詞。如果只剩舊備份且遺失了對應的詞，新詞也無法開啟它。<a href="guide.zh-Hant.html#rekey">練習更換復原詞</a>。')],
    ['recovery','backup',t('What if I lose my phone?','手機遺失時怎麼辦？'),
      t('Keep a tested encrypted backup away from your phone and the matching recovery words in a separate, offline location. The words recover the key. The file holds the data. FaradayLab can’t recover either for you. If you select a cloud folder, its provider handles uploads under its own policy.','請在手機以外的地方保存一份已測試的加密備份，並另外離線保管對應的復原詞。復原詞用來還原金鑰，檔案則保存資料。FaradayLab 無法代為取回兩者。若選擇雲端資料夾，上傳由該服務商依自己的政策處理。')],
    ['backup-check','backup',t('Is my backup already in the cloud?','看到備份完成，代表雲端也同步了嗎？'),
      t('SecureVault can check the file written to your chosen backup folder. Only the cloud provider can report whether it finished uploading. Check the timestamp there and test recovery before wiping your old phone.',
        '使用資料夾備份時，SecureVault 會讀回剛寫入的檔案核對內容。雲端上傳進度請到儲存服務查看。清除舊手機前，先核對備份時間並實際測試還原。')],
    ['support-data','phone',t('What can I send to support?','聯絡客服時要提供什麼？'),
      t('Include your app version and a description of what happened. We receive your email address and message. Never send passwords, recovery words, an unlock pattern or a backup. Crop or redact any screenshots before sending.',
        '請提供 App 版本、問題和重現步驟。我們會收到你的電子郵件地址和信件內容。請勿寄送密碼、復原詞、解鎖圖形或備份檔。若需附上截圖，請先遮蔽所有個資。')],
    ['sensitive-data','phone',t('What should I keep out of my vault?','哪些資料不適合存放？'),
      t('Use SecureVault for low-risk information. Keep banking credentials, identity documents and crypto wallet secrets out of the vault. A compromised or unlocked phone can expose data on screen or on the clipboard. Removing an entry may leave copies in older backups.','請只存放低風險資料。銀行憑證、身分證件及加密貨幣錢包的機密資料請另行保管。裝置若遭入侵或處於解鎖狀態，畫面和剪貼簿可能暴露內容。刪除項目後，舊備份仍可能保有副本。')]
  ];
  return `
  <section class="hero" id="home">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <a class="product" href="#logo" aria-label="${t('SecureVault logo story','SecureVault 標誌的故事')}"><img src="assets/securevault.png" alt="" width="44" height="44">SecureVault ${icon('chevron')}</a>
        ${zh ? `<h1>你的密碼，<br><em>由你保管。</em></h1>
        <div class="brand-line" lang="en">${slogan}</div>` : `<h1>${slogan}</h1>`}
        <p>${t('SecureVault encrypts passwords, PINs and photos offline on your Android phone. The app does not send your vault to FaradayLab. Pay once, no subscription.','SecureVault 在 Android 手機上離線加密多組密碼、PIN 碼與照片。App 不會把保管庫傳給 FaradayLab。一次買斷，免訂閱。')}</p>
        <div class="ctas">
          <a class="button primary" href="#features">${t('Explore features','探索功能')} ${icon('down')}</a>
          <a class="button secondary" href="${path('guide',zh)}">${icon('play')} ${t('User guide','使用教學')}</a>
        </div>
        <div class="purchase-info">
          <a href="#sensitive-data">${t('Low-risk data only','僅建議存放低風險資料')}</a>
          <a href="terms/${lang}.html#refunds">${t('Purchases and refunds','購買與退款')}</a>
        </div>
      </div>
      <div class="hero-art">${phone(t)}</div>
    </div>
  </section>
  <ul class="facts wrap">${facts.map(([img,title,desc])=>`
    <li>${icon(img)}<div><strong>${title}</strong><span>${desc}</span></div></li>`).join('')}
  </ul>
  <section id="features" class="block wrap">
    ${safeStory(t)}
    <div class="eyebrow">${t('Features','功能介紹')}</div>
    <div class="features-heading">
      <h2>${t('Inside SecureVault','探索 SecureVault')}</h2>
      <a class="text-link" href="${path('compare',zh)}">${t('Why choose SecureVault? Compare options','為什麼選 SecureVault？看產品比較')} ${icon('arrow')}</a>
    </div>
    <div class="showcase">
      <div class="switches" aria-label="${t('Explore a feature','選擇功能')}">
        ${features.map((f,i)=>`<button aria-pressed="${i===0}" aria-controls="feature-${i}">${icon(f.icon)} ${t(...f.name)} ${icon('arrow')}</button>`).join('\n        ')}
      </div>
      <div class="panels" aria-live="polite">
        ${features.map((f,i)=>featurePanel(t,f,i,'feature')).join('\n')}
        <small class="disclaimer">${t('Illustrative preview · Sample data','介面示意 · 範例資料')}</small>
      </div>
    </div>
  </section>
  <section id="security">
    ${logoStory(t)}
    <div class="block wrap split">
      <div class="section-lead">
        <div class="eyebrow">${t('Security','安全設計')}</div>
        <h2>${t('How your vault<br>stays private','保管庫如何<br>保護你的隱私')}</h2>
        <p>${t('SecureVault encrypts your data offline on Android, even when you choose to save a backup in the cloud.','即使你選擇把備份存到雲端，SecureVault 也會先在 Android 手機上離線加密。')}</p>
        <ol class="key-flow" aria-label="${t('How your recovery words protect your data','從復原詞到資料加密')}">
          ${keyFlow.map(([img,title,text])=>`<li>${icon(img)}<div><strong>${title}</strong><span>${text}</span></div></li>`).join('\n          ')}
        </ol>
        <a class="text-link" href="#privacy">${t('Read the privacy policy','閱讀隱私權政策')} ${icon('arrow')}</a>
      </div>
      <div class="answers">${topics.map(([id,img,title,...paragraphs],i)=>`
        <details id="${id}"${i===0?' open':''}>
          <summary>${icon(img)} ${title} ${icon('plus')}</summary>
          ${paragraphs.map(text=>`<p>${text}</p>`).join('\n          ')}
        </details>`).join('')}
      </div>
    </div>
  </section>
  <section class="wrap research split" id="verification">
    <div class="wave-figure" aria-hidden="true"><span>∀</span><span>λ</span><span>∃</span><b>Lean 4</b></div>
    <div class="section-lead">
      <div class="eyebrow">${t('Formal verification','形式化驗證')}</div>
      <h2>${t('What can we prove?','我們能證明什麼？')}</h2>
      <p>${t('Can an older backup bring back a deleted login? What if a recovery phrase change stops halfway? Explore four Lean models of sync, recovery, pattern delays and background locking.','舊備份會讓已刪除的帳號重新出現嗎？更換復原詞時突然關機怎麼辦？透過四個 Lean 模型，了解同步決策、復原詞更換、圖形錯誤等待與背景鎖定的規則。')}</p>
      <a class="text-link" href="${path('verification',zh)}">${t('Explore the proofs','探索形式化證明')} ${icon('arrow')}</a>
    </div>
  </section>
  <section class="wrap profile split" id="about">
    <div class="section-lead">
      <div class="eyebrow">${t('Behind SecureVault','開發者故事')}</div>
      <h2>${t('Hi, I’m Jordan Lee.','你好，我是 Jordan Lee。')}</h2>
      <p>${t('I’ve spent a decade working on Wi-Fi. I built SecureVault in my spare time, with a question about data privacy and a long-held dream of studying quantum information.','我在 Wi-Fi 領域工作了十年。帶著對個人資料安全的關心，以及研究量子資訊的夢想，我利用工作以外的時間開發了 SecureVault。')}</p>
      <a class="text-link" href="${path('about',zh)}">${t('Read my story','閱讀我的故事')} ${icon('arrow')}</a>
    </div>
    <img class="cat" src="assets/schrodinger.webp" alt="${t('Schrödinger’s black cat emerging from a box in a wave of blue light','薛丁格的黑貓在藍色波光中探出箱子')}" width="1536" height="1024" loading="lazy">
  </section>
  ${policy(lang,t)}
`;
}

for (const zh of [false,true]) {
  for (const [page,render] of Object.entries({index, guide, compare, verification, about})) {
    writeFileSync(new URL(path(page,zh),root), pageShell(page,zh,render));
  }
}
