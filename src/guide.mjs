import { icon } from './icons.mjs';
import { device } from './screens.mjs';

// Keep fragment IDs independent of the page language so a shared step survives
// a language switch. Each step also reads as an instruction without the phone.
function lessons(t) {
  return [
    {id:'create', title:t('Create a vault','建立保管庫'), steps:[
      ['welcome', t('Start with a new vault','建立新保管庫'),
        t('Open SecureVault on Android. Read the storage notice, then tap <b>Create New Vault</b>. Only store low-risk information.',
          '在 Android 手機上開啟 SecureVault，閱讀資料保存風險後，點選「<b>建立新保管庫</b>」。請只存放低風險資料。'),
        t('Switching phones? Go to <a href="#backup">Backup &amp; restore</a> to keep your existing logins.',
          '如果你是要換手機，請看「<a href="#backup">備份與換機</a>」，沿用原本的保管庫。')],
      ['generate', t('Generate your 24 words','產生 24 個復原詞'),
        t('Review any terms and privacy prompts. If you agree, continue. Get a pen and paper ready in a private place, then tap <b>Generate 24-Word Recovery Phrase</b>.',
          '若出現服務條款與隱私權政策，請閱讀並確認同意後再繼續。找個隱密的地方，準備好紙筆，點「<b>產生 24 個字的復原詞</b>」。'),
        t('Never take a screenshot or send the words to anyone. Only your app should display them.',
          '不要截圖、拍照或傳給任何人。這份教學會把單字全部遮住。')],
      ['words', t('Write the words in order','照順序抄下每個單字'),
        t('Write down all 24 words with their numbers. Check the spelling and order, scroll to the bottom, tick the confirmation and tap <b>Start Verification</b>.',
          '按照編號從 1 抄到 24，逐一核對拼字和順序。滑到最下方，勾選已抄寫全部單字，再點「<b>開始驗證</b>」。'),
        t('The illustration shows only the end of the list. If you regenerate the words, replace your entire list.',
          '圖中只顯示清單末段。若按了「重新產生」，請重新抄寫整組復原詞。')],
      ['rules', t('Keep the copy safe','確認三項保存原則'),
        t('Review the three precautions in the <b>Backup Survival Guide</b>. Tick each one, then tap <b>Start Verification</b>.',
          '在「<b>備份生存法則</b>」中依序確認三件事，妥善藏好實體副本、做好防火防水、不留數位副本。逐一勾選後，再點「<b>開始驗證</b>」。'),
        t('Keep this copy separate from your phone and encrypted backup. FaradayLab cannot replace lost words.',
          '復原詞要和手機、加密備份分開存放。遺失後，開發者也無法代為找回。')],
      ['quiz', t('Check your written copy','完成 6 題驗證'),
        t('Look up the requested number on your written copy. Select that word and tap <b>Next</b>. After six questions tap <b>Finish</b>.',
          '題目會指定一個編號，例如第 11 個單字。對照自己抄下的內容選出答案，點「<b>下一個</b>」。答完 6 題後點「<b>完成</b>」。'),
        t('The numbers vary. If Android asks you to verify your identity, follow the prompt on your phone.',
          '每次抽到的編號可能不同。如果 Android 要求驗證身分，請依手機提示完成。')],
      ['pattern', t('Draw your unlock pattern','設定解鎖圖形'),
        t('Connect at least four dots, then draw the same pattern again. Wait for setup to finish. Draw it again when the vault asks you to unlock.',
          '在九宮格上連接至少 4 個點，再畫一次相同的圖形確認。等設定完成，看到解鎖畫面時，再用剛才的圖形解鎖。'),
        t('Use six or more dots and avoid obvious shapes. Choose a pattern you can remember.',
          '建議至少連 6 個點，避開容易猜到的簡單圖案，並選擇自己記得住的路徑。')],
      ['fingerprint', t('Add fingerprint protection','加上指紋保護'),
        t('On supported phones, tap <b>Turn on</b> and confirm with Android. Future unlocks will require your pattern followed by your fingerprint.',
          '支援指紋的手機可能會在解鎖後詢問是否開啟保護。點「<b>開啟</b>」並依照系統提示驗證。之後解鎖，要先畫圖形，再按指紋。'),
        t('If you choose Later, you can enable Biometric Unlock in Settings &amp; Backup. Your empty vault is ready.',
          '若選擇「稍後」，日後可以到「設定與備份」開啟「生物辨識解鎖」。看到空的保管庫，就可以新增第一筆資料了。')]
    ]},
    {id:'password', title:t('Add a password','新增密碼'), steps:[
      ['add',t('Add your first login','新增第一筆登入資料'),
        t('Unlock the vault with your pattern and, if enabled, your fingerprint. Tap the blue <b>+ Add</b> button in the bottom right.',
          '用圖形解鎖保管庫。如果有開啟指紋保護，再按一次指紋。點選畫面右下角藍色的「<b>＋ 新增</b>」。'),
        t('This walkthrough uses a fictional login. Enter your own details only in the app.',
          '以下使用虛構帳號示範，真實帳號和密碼請只在 App 裡輸入。')],
      ['details',t('Name the platform','填入平台名稱與帳號'),
        t('In <b>Add Platform</b>, enter the service name and the username or email you use to sign in. Here the example is Gmail.',
          '在「<b>新增平台</b>」畫面輸入平台名稱，例如 Gmail，再填寫登入用的帳號或 Email。'),
        t('An alias and a color can help you tell personal and work accounts apart.',
          '同一個平台有好幾個帳號時，可以加上「個人」或「工作」等別名，再選不同的顏色。')],
      ['dice',t('Find the dice icon','找到密碼欄位旁的骰子'),
        t('Scroll to <b>Secure fields</b>. Give the password a name. Enter an existing password directly, or tap the dice beside <b>Password Content</b> to generate a new one.',
          '往下滑到「<b>安全欄位</b>」，填入密碼名稱。已有密碼可直接輸入，想產生新密碼就點「<b>密碼內容</b>」右邊的骰子。'),
        t('Generating a password does not change it on the website. For an existing account, also change the password on the service itself.',
          '在保管庫裡產生新密碼不會改到網站的密碼。若要更換現有帳號的密碼，也要到該網站完成變更。')],
      ['generator',t('Choose a strong password','調整長度與字元'),
        t('Check the site’s rules. Pick a length (4–64 characters) and select uppercase, lowercase, digits or symbols. Tap ↻ for another suggestion, then <b>Use Password</b>.',
          '先確認網站規定，再調整長度（4–64 個字元），勾選需要的大寫字母、小寫字母、數字或符號。點 ↻ 可換一組，選好後點「<b>使用此密碼</b>」。'),
        t('Digits appear in blue and symbols in orange. Create a different password for every service. Never reuse this example.',
          '藍色代表數字，橘色代表符號。每個平台都要用不同的密碼，請勿使用畫面上的範例。')],
      ['save',t('Save the entry','儲存這筆資料'),
        t('Set a change reminder if you want one. Tap <b>Save</b> in the top right. The new entry should appear in your vault.',
          '你可以設定「定期更新提醒」，也可以保留「不提醒」。最後點右上角的「<b>儲存</b>」，確認新項目已出現在保管庫清單。'),
        t('A reminder only prompts you. It never changes a password for you.',
          '提醒時間到了，App 會提示你更新密碼，密碼仍需自行更換。')],
      ['copy',t('Open a saved password','查看與複製密碼'),
        t('Tap Gmail in the vault to open its details. If you need to paste a password, check the destination first, then tap the <b>copy icon</b> next to the masked value.',
          '在清單中點 Gmail，就會從下方展開詳細資料。先確認要貼上的地方正確，再點密碼旁的「<b>複製圖示</b>」。'),
        t('SecureVault tries to clear the copy after 20 seconds. Use Autofill when possible to avoid the clipboard.',
          'App 會在約 20 秒後嘗試清除複製的內容。若網站支援自動填入，建議優先使用，減少密碼留在剪貼簿的機會。')],
      ['editCourse',t('One account, several passwords','一個帳號，多組密碼'),
        t('Try a course account that already has a website password and a practice PIN. Your teacher sends a password for a PDF. Open <b>Star Class</b> and tap <b>Edit Platform</b>.',
          '換個例子。「星光學苑」已經存了網站登入密碼和練習區 PIN。現在老師又寄來講義 PDF 的密碼。打開「<b>星光學苑</b>」，點「<b>編輯平台</b>」。'),
        t('Keep the three credentials in one entry. Give each its own name so you know which to use.',
          '三組密碼可以放在同一筆資料中，依用途分別命名。下次只要搜尋一次平台名稱。')],
      ['moreFields',t('Add a separate field','新增獨立欄位'),
        t('Scroll to <b>Secure fields</b> and tap <b>Add Field</b>. Leave the existing website password and PIN in place.',
          '往下滑到「<b>安全欄位</b>」，點「<b>新增欄位</b>」。保留原來的網站登入密碼與練習區 PIN。'),
        t('If you are changing just the website password, edit that field instead.',
          '如果只是更新原本的登入密碼，直接修改該欄位即可。')],
      ['fieldMenu',t('Choose a field type','選擇欄位類型'),
        t('Tap <b>Add Password</b> for the PDF. For a numeric code like the practice PIN, use <b>Add PIN</b>.',
          '講義 PDF 的密碼請選「<b>新增密碼</b>」。如果要存的是純數字的練習區 PIN，則選「<b>新增 PIN 碼</b>」。'),
        t('When you set a PIN yourself, the PIN generator lets you choose 4–12 digits. Follow the service’s length requirement.',
          '需要自己設定 PIN 時，PIN 碼產生器可選 4–12 位數字。請依服務規定選擇長度。')],
      ['saveField',t('Name the new password','依用途命名密碼'),
        t('Name it <b>Handout PDF</b>. Enter the password your teacher provided, then tap <b>Save</b>.',
          '在「密碼名稱」填入「<b>講義 PDF</b>」，在「密碼內容」輸入老師提供的密碼，再點「<b>儲存</b>」。'),
        t('The generator is for passwords you can set yourself. Generating a new value here cannot change a PDF’s password.',
          '收到的密碼要照原樣保存。產生器適合用在自己能設定密碼的情況，產生新密碼不會改變 PDF 的開檔密碼。')],
      ['multiple',t('Pick the right password','依名稱選對密碼'),
        t('Open <b>Star Class</b> again. To read the handout, use the copy icon next to <b>Handout PDF</b> and paste it only into the intended document.',
          '重新打開「<b>星光學苑</b>」，就能看到三個欄位。需要開講義時，點「<b>講義 PDF</b>」旁的複製圖示，確認檔案正確再貼上。'),
        t('On compatible sign-in screens, SecureVault asks which field to fill when more than one is available. This demo never copies anything.',
          '在支援自動填入的登入畫面，有多組可用密碼時，SecureVault 會讓你依名稱選擇。此示範不會複製任何內容。')],
      ['photoAdd',t('Add a recipe card (optional)','加入配方卡照片（選用）'),
        t('Open <b>Star Class</b> and tap <b>Edit Platform</b>. Under <b>Encrypted photos</b>, tap the image icon to add a recipe from baking class or the camera to take a photo.',
          '打開「<b>星光學苑</b>」，點「<b>編輯平台</b>」。在「<b>加密照片</b>」旁點圖片圖示，選取烘焙課的配方卡，或點相機圖示拍照。'),
        t('This demo uses a sample image and never reads your gallery. Choose low-risk photos only. Avoid IDs and sensitive personal data.<br><a href="#autofill">Skip the photo tutorial</a>',
          '示範使用範例圖，不會讀取你的相簿。請只選低風險照片，勿存放證件或敏感個資。<br><a href="#autofill">略過照片教學</a>')],
      ['photoSave',t('Check the photo before saving','儲存前，先看清楚照片'),
        t('In the app, tap the thumbnail. Check that you can read the quantities and that no personal details appear in the background. Return to the editor and tap <b>Save</b>. Your next encrypted backup will include the photo and thumbnail.',
          '在 App 裡點縮圖，檢查食材份量是否清晰、背景有沒有拍到個資。確認後回到編輯頁點「<b>儲存</b>」。下次加密備份會包含照片副本與縮圖。'),
        t('The app saves a compressed JPEG up to 1,600 pixels on its longest side. It leaves the gallery and cloud originals in place. Keep any full-resolution original you need.',
          'App 會存成長邊最多 1,600 像素的壓縮 JPEG，不會刪除相簿或雲端裡的原圖。需要原始畫質時，請另外保留原檔。')]
    ]},
    {id:'autofill', title:t('Autofill','自動填入'), steps:[
      ['gear',t('Open settings','開啟設定與備份'),
        t('Unlock the vault and tap the <b>gear</b> at the top right. Have a login saved for the service you want to try.',
          '解鎖保管庫後，點右上角的「<b>齒輪</b>」進入設定與備份。請先確認你已經存好想登入的帳號與密碼。'),
        t('Autofill needs Android 8 or later. This guide uses a fictional site called Example Shop.',
          '自動填入需要 Android 8 以上版本。以下使用虛構的購物網站 Example Shop 示範。')],
      ['autofill',t('Find Autofill','找到自動填入'),
        t('Scroll down to <b>Security</b> and tap <b>Autofill</b>. Android opens the list of services available on your phone.',
          '向下滑到「<b>安全性</b>」區塊，點「<b>自動填入</b>」。手機會開啟 Android 的服務選擇畫面。'),
        t('If SecureVault is already selected, skip to the browser or sign-in step.',
          '若已設定 SecureVault 為自動填入服務，可直接跳到瀏覽器設定或登入步驟。')],
      ['service',t('Select SecureVault','選擇 SecureVault'),
        t('Select <b>SecureVault</b> as the Android autofill service. Read the system permission prompt and confirm if you trust the app. Return to SecureVault to check the setting.',
          '在 Android 的自動填入服務中選擇「<b>SecureVault</b>」。閱讀系統權限提示，確認信任後再點「確定」，回到 App 檢查設定。'),
        t('The setting may be called “Preferred service” on your phone. Its name and location depend on your Android version.',
          '有些手機會顯示「偏好的服務」。不同廠牌和 Android 版本的名稱與位置可能不同。')],
      ['chrome',t('Check Chrome settings','在 Chrome 允許其他服務'),
        t('In Chrome, open <b>Settings → Autofill services</b> and choose <b>Autofill using another service</b>. Restart Chrome if asked.',
          '使用 Chrome 時，開啟「<b>設定 → 自動填入服務</b>」，選「<b>使用其他服務自動填入</b>」。若有提示，請重新啟動 Chrome。'),
        t('Skip this step when signing in to another Android app. Browser menus vary by version.',
          '如果要登入的是其他 Android App，可略過這一步。瀏覽器的選單也會因版本而異。')],
      ['signin',t('Tap the sign-in field','點選登入欄位'),
        t('Open the intended website or app and check the address. Tap the username or email field. Choose <b>Fill with SecureVault</b>.',
          '開啟要登入的 App 或網站，確認網址正確。點一下帳號或電子郵件欄位，再點「<b>用 SecureVault 填入</b>」。'),
        t('Look above your keyboard if you don’t see a pop-up. Some sign-in forms do not support Android Autofill.',
          '如果沒看到選單，可以看看鍵盤上方的建議列。有些登入表單不支援 Android 自動填入。')],
      ['unlock',t('Unlock on your phone','解鎖保管庫'),
        t('When prompted by SecureVault, draw your <b>unlock pattern</b> and complete biometric verification if enabled.',
          'SecureVault 提示解鎖時，請在手機上畫出「<b>解鎖圖形</b>」。已啟用生物辨識時，再依系統提示驗證。'),
        t('A website should never ask you for your unlock pattern or your 24 recovery words.',
          '如果網站要求輸入解鎖圖形或 24 個復原詞，請停止操作。')],
      ['picker',t('Check the destination','核對網址與帳號'),
        t('Check <b>Fill into</b> at the top. If the domain matches, select the saved login under <b>Suggested</b> or search for it. Here it is Example Shop at shop.example.com.',
          '先核對上方「<b>填入到</b>」的網域。範例是 shop.example.com。確認正確後，才從「<b>建議</b>」選 Example Shop，或搜尋已存的帳號。'),
        t('If a confirmation appears, check the destination again. Cancel if the app signature has changed or the domain looks unfamiliar.',
          '如果跳出「要填入這裡嗎？」請再次核對。遇到 App 簽章改變的警告或陌生網域，先取消填入。')],
      ['filled',t('Review and sign in','確認填入結果再登入'),
        t('After you return to the sign-in screen, check the account and masked password. Tap <b>Sign in</b> on the website or in the app.',
          '回到登入畫面後，確認帳號正確，密碼欄也已填入，再點網站或 App 的「<b>登入</b>」。'),
        t('If there is more than one password in an entry, SecureVault may first ask which one to use.',
          '如果同一筆資料有多個密碼，SecureVault 可能會先詢問你要填入哪一個。')]
    ]},
    {id:'backup', title:t('Backup &amp; restore','備份與換機'), steps:[
      ['backup',t('Back up on your old phone','先在舊手機備份'),
        t('In the vault, tap the gear to open <b>Settings &amp; Backup</b>. Under Data Management, tap <b>Backup folder</b>.',
          '在舊手機的保管庫點右上角齒輪，進入「<b>設定與備份</b>」。在「資料管理」點「<b>備份資料夾</b>」。'),
        t('You need both the encrypted file and its 24 words. Already have both? <a href="#backup-5">Start on your new phone</a>.',
          '換機需要加密備份檔和對應的 24 個復原詞。兩者都準備好了，可以直接<a href="#backup-5">從新手機開始</a>。')],
      ['elsewhere',t('Choose where to save','選擇備份到其他位置'),
        t('For a copy in Google Drive, tap <b>Back up elsewhere</b>. This opens Android’s save screen, even if Drive is missing from the folder list.',
          '想存到 Google 雲端硬碟，請點「<b>備份到其他位置</b>」，開啟 Android 的儲存畫面。即使「選擇資料夾」裡沒有 Drive，也可以走這條路徑。'),
        t('For automatic backups, choose a folder and enable backups after changes. Keep the app open and unlocked until it finishes. Unlocking alone does not trigger a backup.',
          '若要自動備份，請先選資料夾並開啟「新增或修改資料後自動備份」。資料變動後保持 App 開啟且已解鎖，等備份完成。單純解鎖不會觸發備份。')],
      ['drive',t('Save a copy in Drive','存到 Google 雲端硬碟'),
        t('In the system file picker, select <b>Drive</b>, check the Google account and choose a folder. Keep the <b>.svbackup</b> extension and tap <b>Save</b>.',
          '在系統檔案選擇器中選「<b>雲端硬碟</b>」，核對 Google 帳號，選擇要存放的資料夾。保留 <b>.svbackup</b> 副檔名，再按「<b>儲存</b>」。'),
        t('If Drive is unavailable, sign in to the Drive app or save locally and upload the encrypted file with Drive. Keep the words offline.',
          '如果找不到雲端硬碟，請先登入 Drive App，或存到本機再用 Drive 上傳加密檔。復原詞請另外離線保存。')],
      ['check',t('Verify the upload','到 Drive 確認上傳完成'),
        t('Open Drive and check that the latest <b>.svbackup</b> file is in the folder you chose. Confirm its date and that the upload has finished before switching phones.',
          '開啟 Drive，到剛才選的資料夾查看最新的 <b>.svbackup</b> 檔案。核對日期，確認上傳已完成後，再開始換機。'),
        t('Drive handles the upload. SecureVault has no internet permission. Keep the old phone intact until you verify the restore.',
          'SecureVault 沒有網路權限，上傳是由 Drive 負責。確認新手機還原成功以前，先保留舊手機上的資料。')],
      ['recover',t('Move to the new phone','在新手機還原保管庫'),
        t('Install SecureVault and make sure your backup is accessible on the new phone. Tap <b>Restore with my 24 words</b> on the welcome screen. Review the terms and privacy policy before continuing.',
          '在新手機安裝 SecureVault，確認能開啟存放備份的 Drive 帳號。在歡迎畫面點「<b>用 24 個字還原保管庫</b>」，閱讀條款及隱私權政策，確認同意後繼續。'),
        t('Creating a new vault would generate a different key. It would not open your old backup.',
          '「建立新保管庫」會產生另一把金鑰，無法解開原先的備份。')],
      ['phrase',t('Restore the key','用復原詞找回金鑰'),
        t('In the SecureVault app, enter the 24 words in order with a space between words. Tap <b>Verify and Restore</b>. Complete any Android identity prompt.',
          '只在 SecureVault App 內依序輸入原本的 24 個單字，每個單字間留一個空格。點「<b>驗證並還原</b>」，若系統要求驗證身分，依提示完成。'),
        t('Use the words that were active when you made this backup. Never enter a crypto wallet phrase.',
          '如果曾更換復原詞，要用建立這份備份時的那一組。請勿輸入加密貨幣錢包的助記詞。')],
      ['pattern',t('Set a new pattern','設定新手機的解鎖圖形'),
        t('Draw a new pattern and repeat it to confirm. After setup, unlock using that pattern and complete any biometric prompt.',
          '在新手機畫出解鎖圖形，連接至少 4 個點，建議 6 個以上。再畫一次確認。等設定完成，用新圖形解鎖，並依提示完成生物辨識。'),
        t('An empty vault at this point is expected. Your key is ready, and the file still needs to be imported.',
          '這時看到空的保管庫是正常的。金鑰已經還原，下一步才會匯入帳號資料。')],
      ['prompt',t('Bring back the data','接著匯入備份檔'),
        t('When SecureVault asks if you want your data back, tap <b>Choose backup file</b> to open the system file picker.',
          '看到「金鑰已還原，要把資料拿回來嗎？」請點「<b>選擇備份檔</b>」，開啟系統檔案選擇器。'),
        t('If you skipped this prompt, open Settings &amp; Backup → Import Backup.',
          '如果已經按了「先跳過」，可以到「設定與備份 → 匯入備份」重新選檔。')],
      ['file',t('Choose the matching file','選取對應的加密檔'),
        t('Open Drive, select the same Google account and folder, then choose the latest <b>.svbackup</b> made with these words. Follow the import prompts.',
          '選擇雲端硬碟，切到原先的 Google 帳號與資料夾，選取這組復原詞對應的最新 <b>.svbackup</b> 檔案，再依照提示匯入。'),
        t('Earlier versions saved Drive backups under My Drive → SecureVault Backups. In newer versions, look in the folder you chose.',
          '舊版直接備份到 Drive 的檔案，可到「我的雲端硬碟 → SecureVault Backups」找。新版則以你儲存時選的位置為準。')],
      ['restored',t('Check the restored vault','確認資料已回來'),
        t('Review the import result and compare the entries with your old phone. Open a recently updated item, then lock and unlock the vault again.',
          '查看匯入結果，和舊手機比對清單。打開一筆最近修改的資料確認內容，再將保管庫上鎖並重新解鎖。'),
        t('If an entry is missing, keep the original phone and check the backup date and account. Set up future backups on the new phone.',
          '如果缺少資料，請保留舊手機，先核對備份日期和帳號。確認還原成功後，記得在新手機重新設定日後的備份。')]
    ]}
  ];
}

const number = n => String(n).padStart(2,'0');
const idFor = (lesson,i) => lesson.id+(i?'-'+(i+1):'');
export function guide({t}) {
  const chapters = lessons(t);
  const steps = chapters.flatMap(chapter => chapter.steps.map(([view,title,body,tip],i) =>
    ({chapter,i,id:idFor(chapter,i),view,title,body,tip})));
  return `<div class="guide-head wrap">
    <h1>${t('User guide','使用教學')}</h1>
    <small>${t('Tap the blue outline to practice','點藍框練習，無需輸入資料')}</small>
    <nav class="chapters" aria-label="${t('Tutorials','教學主題')}">
    ${chapters.map((c,i)=>`<a href="#${c.id}"><span>${number(i+1)}</span>${c.title}</a>`).join('')}
    </nav>
  </div>
  <div class="guide-stage">
    ${steps.map(({chapter,i,id,view,title,body,tip},n)=>{
      const last = n===steps.length-1;
      const next = steps[n+1] || steps[0];
      const nextText = last?t('Start over','從頭複習'):next.chapter!==chapter?t('Next lesson','下一課'):t('Next step','下一步');
      const previous = n===0?t('Back home','回首頁'):t('Previous','上一步');
      const count = chapter.steps.length;
      return `<section id="${id}" class="walk wrap" data-lesson="${chapter.id}" aria-labelledby="title-${id}">
        <div class="directions">
          <div class="sv-kicker">${icon('android')} SecureVault <span>·</span> ${chapter.title}</div>
          <h2 id="title-${id}" tabindex="-1">${title}</h2>
          <p>${body}</p>
          <aside>${icon('info')}<div>${tip}</div></aside>
        </div>
        <div class="demo">${last?'':`<a class="demo-next" href="#${next.id}" aria-label="${nextText} · ${next.title}">`}
          <div class="device" aria-hidden="true">${device(t,view,!last)}</div>${last?'':'</a>'}
        </div>
        <div class="guide-actions">
          <div class="step-count">${t('Step','步驟')} ${number(i+1)} <span>/ ${number(count)}</span>
            <div class="segments">${chapter.steps.map((s,j)=>`<a href="#${idFor(chapter,j)}" ${j===i?'aria-current="step"':''} title="${s[1]}" aria-label="${j+1}. ${s[1]}"></a>`).join('')}</div>
          </div>
          <div class="ctas">
            <a class="button secondary" href="${n?'#'+steps[n-1].id:t('index.html','index.zh-Hant.html')}">${icon('arrow')} ${previous}</a>
            <a class="button primary" href="#${next.id}">${nextText} ${icon(last?'backup':'arrow')}</a>
          </div>
          <small>${icon('lock')}${last?t('Practice complete. No data was changed.','示範結束，沒有變更任何資料。'):t('Tap the blue outline to practice. No typing required.','點手機畫面中的藍框練習，無需輸入任何資料。')}</small>
        </div>
      </section>`;
    }).join('\n')}
  </div>`;
}
