import { icon } from './icons.mjs';
import { device } from './screens.mjs';
import { labels } from './ui-labels.mjs';

// Keep fragment IDs independent of the page language so a shared step survives
// a language switch. Each step also reads as an instruction without the phone.
function lessons(t) {
  const ui = labels(t);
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
        t('After your first unlock, a supported phone may go straight to Android’s biometric prompt. If you see the suggestion shown here, tap <b>Turn on</b> and verify. Future unlocks require the pattern and biometric check.',
          '首次解鎖後，支援的手機可能會直接跳出 Android 生物辨識提示。如果看到圖中的建議，點「<b>開啟</b>」並依提示驗證。之後解鎖要先畫圖形，再通過生物辨識。'),
        t('You can check Biometric Unlock under <a href="#security-2">Settings &amp; Backup → Security</a>.',
          '日後可以到<a href="#security-2">設定與備份 → 安全性</a>查看「生物辨識解鎖」。')]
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
        t('Use an alias or color to tell accounts apart. To use an app’s icon, tap <b>Choose from apps on this phone</b> and select the app. This only changes the icon.',
          '可用別名或顏色區分帳號。想沿用手機上的 App 圖示，請點「<b>從手機上的 App 選擇</b>」，再選取 App。這只會更換圖示。')],
      ['dice',t('Find the dice icon','找到密碼欄位旁的骰子'),
        t('Scroll to <b>SECURE FIELDS</b>. Give the password a name. Enter an existing password directly, or tap the dice beside <b>Password Content</b> to generate a new one.',
          '往下滑到「<b>安全欄位</b>」，填入密碼名稱。已有密碼可直接輸入，想產生新密碼就點「<b>密碼內容</b>」右邊的骰子。'),
        t('Generating a password does not change it on the website. For an existing account, also change the password on the service itself.',
          '在保管庫裡產生新密碼不會改到網站的密碼。若要更換現有帳號的密碼，也要到該網站完成變更。')],
      ['generator',t('Choose a strong password','調整長度與字元'),
        t('Check the site’s rules. Pick a length (4–64 characters) and select uppercase, lowercase, digits or symbols. Tap ↻ for another suggestion, then <b>Use Password</b>.',
          '先確認網站規定，再調整長度（4–64 個字元），勾選需要的大寫字母、小寫字母、數字或符號。點 ↻ 可換一組，選好後點「<b>使用此密碼</b>」。'),
        t('Digits appear in blue and symbols in orange. Create a different password for every service. Never reuse this example.',
          '藍色代表數字，橘色代表符號。每個平台都要用不同的密碼，請勿使用畫面上的範例。')],
      ['save',t('Save the entry','儲存這筆資料'),
        t('Set a change reminder if you want one. Tap <b>Save</b> in the top right. Check that the entry appears in your vault. If you go back with unsaved edits, choose whether to discard them or keep editing.',
          '你可以設定「定期更新提醒」，也可以保留「不提醒」。最後點右上角的「<b>儲存</b>」，確認清單有這筆資料。若有未儲存的修改，按返回時會詢問「放棄修改？」，你也可以繼續編輯。'),
        t('The vault shows what’s due. You change the password on the site. <a href="#reminders">Practice separate reminders</a>.',
          '保管庫會列出到期項目，密碼仍要到原網站更換。<a href="#reminders">練習分別設定提醒</a>。')],
      ['copy',t('Open a saved password','查看與複製密碼'),
        t('Tap Gmail in the vault to open its details. If you need to paste a password, check the destination first, then tap the <b>copy icon</b> next to the masked value.',
          '在清單中點 Gmail，就會從下方展開詳細資料。先確認要貼上的地方正確，再點密碼旁的「<b>複製圖示</b>」。'),
        t('Use Autofill when possible. With <a href="#security-4">automatic clearing</a> on, SecureVault tries to clear the clipboard after about 20 seconds. This can also erase anything you copy in the meantime. If it’s off, clear the clipboard yourself after pasting. Check your keyboard’s clipboard history separately and delete any saved password.',
          '建議優先使用自動填入。開啟<a href="#security-4">自動清除</a>時，SecureVault 會在複製約 20 秒後嘗試清除剪貼簿，期間複製的其他內容也可能被清除。若已關閉，貼上後請手動清除剪貼簿。鍵盤可能另存一份密碼，請檢查剪貼簿紀錄並刪除留存的密碼。')],
      ['editCourse',t('One account, several passwords','一個帳號，多組密碼'),
        t('Try a course account that already has a website password and a practice PIN. Your teacher sends a password for a PDF. Open <b>Star Class</b> and tap <b>Edit Platform</b>.',
          '換個例子。「星光學苑」已經存了網站登入密碼和練習區 PIN。現在老師又寄來講義 PDF 的密碼。打開「<b>星光學苑</b>」，點「<b>編輯平台</b>」。'),
        t('Keep the three credentials in one entry. Give each its own name so you know which to use.',
          '三組密碼可以放在同一筆資料中，依用途分別命名。下次只要搜尋一次平台名稱。')],
      ['moreFields',t('Add a separate field','新增獨立欄位'),
        t('Scroll to <b>SECURE FIELDS</b> and tap <b>Add Field</b>. Leave the existing website password and PIN in place.',
          '往下滑到「<b>安全欄位</b>」，點「<b>新增欄位</b>」。保留原來的網站登入密碼與練習區 PIN。'),
        t('If you are changing just the website password, edit that field instead.',
          '如果只是更新原本的登入密碼，直接修改該欄位即可。')],
      ['fieldMenu',t('Choose a field type','選擇欄位類型'),
        t('Tap <b>Add Password</b> for the PDF. For a numeric code like the practice PIN, use <b>Add PIN</b>.',
          '講義 PDF 的密碼請選「<b>新增密碼 (Password)</b>」。如果要存的是純數字的練習區 PIN，則選「<b>新增 PIN 碼</b>」。'),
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
        t('Open <b>Security</b>. Under Advanced, tap <b>Autofill</b> to open Android’s service picker.',
          '進入「<b>安全性</b>」，在「進階」下點「<b>自動填入</b>」，開啟 Android 的服務選擇畫面。'),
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
      ['signin',t('Tap the box you want to fill','點你要填的那一格'),
        t('Tap a box, choose a platform, then choose a saved field. Only the box you tapped is filled. Check the web address, tap the email box and choose <b>Fill with SecureVault</b>.',
          '點輸入格 → 選平台 → 選欄位，只填你點的那一格。先核對網址，點電子郵件欄，再選「<b>用 SecureVault 填入</b>」。'),
        t('Don’t see SecureVault? Touch and hold the box and look for Autofill in the Android menu. Some forms don’t support it. Check the destination before you <a href="#password-6">copy and paste a saved password</a>.',
          '沒看到 SecureVault？長按輸入格，看看 Android 選單裡有沒有「自動填入」。部分表單不支援這項功能。若要<a href="#password-6">複製並貼上已存的密碼</a>，請先核對 App 或網址。')],
      ['unlock',t('Unlock when prompted','依提示解鎖保管庫'),
        t('If SecureVault asks, draw your <b>unlock pattern</b> and complete biometric verification if enabled. In <a href="#security-3">high-security mode</a>, you may need to verify again for each box.',
          'SecureVault 提示解鎖時，請畫出「<b>解鎖圖形</b>」。已啟用生物辨識時，再依提示驗證。開啟<a href="#security-3">高安全模式</a>後，每填一格都可能需要再次驗證。'),
        t('Stop if a website asks for your unlock pattern or your 24 recovery words.',
          '如果網站要求輸入解鎖圖形或 24 個復原詞，請停止操作。')],
      ['picker',t('Choose the platform','選擇平台'),
        t('Check that <b>Fill into</b> shows shop.example.com. Tap <b>Example Shop</b> or search for it. Even with one result, you still choose a field.',
          '核對「<b>填入到</b>」的網址是 shop.example.com，再點「<b>Example Shop</b>」。也可以搜尋平台。即使只找到一筆，仍要自己選欄位。'),
        t(`Cancel if the site is unfamiliar or you see an app signature warning. If asked <b>${ui('autofillConfirmTitle')}</b>, check the site and tap <b>${ui('autofillConfirmFill')}</b>. To remember the site for this platform, choose <b>${ui('autofillConfirmRemember')}</b> instead, if available. Closing the list without choosing a field fills nothing and saves no new site.`,
          `不認得網址或看到 App 簽章變更警告時，請取消。若出現「<b>${ui('autofillConfirmTitle')}</b>」，核對網址後選「<b>${ui('autofillConfirmFill')}</b>」。想讓這個平台記住網站時，可改選「<b>${ui('autofillConfirmRemember')}</b>」（若有此選項）。沒選欄位就關閉清單，不會填入，也不會記住新網站。`)],
      ['accountChoice',t('Choose the account field','選擇帳號欄位'),
        t(`SecureVault recognizes the email box as an account box. Tap <b>${ui('newLoginAccount')}</b> under <b>${ui('autofillSuggested')}</b> at the top. Even a suggested field needs a tap.`,
          `SecureVault 認出電子郵件欄要填帳號，就會把「<b>${ui('newLoginAccount')}</b>」排在最上方的「<b>${ui('autofillSuggested')}</b>」區。點選「帳號」才會填入這一格。`),
        t(`If SecureVault can’t tell what the box needs or the platform has no matching field, you’ll see “${ui('autofillNoSuggestion')}” Choose a field by name or close the list to leave the box unchanged.`,
          `如果看不出這一格的用途，或平台沒有對應欄位，畫面會顯示「${ui('autofillNoSuggestion')}」請依名稱選擇欄位，或關閉清單，讓這一格維持原樣。`)],
      ['passwordBox',t('Tap the password box','再點密碼欄'),
        t('Only the email box is filled. Tap the empty password box and choose <b>Fill with SecureVault</b> again.',
          '現在只有電子郵件填好了。點空白的密碼欄，再選「<b>用 SecureVault 填入</b>」。'),
        t('Check that the email address belongs to the account you want to use.',
          '確認剛填入的電子郵件是這次要登入的帳號。')],
      ['picker',t('Choose the same platform','選擇同一個平台'),
        t(`Check the site and account, then tap <b>Example Shop</b> again. If you chose <b>${ui('autofillConfirmFill')}</b>, check the destination again when prompted.`,
          `再次核對網址和帳號，點「<b>Example Shop</b>」。上次若選「<b>${ui('autofillConfirmFill')}</b>」，請依提示再次確認目的地。`),
        t('A recent choice may appear first. Check the account each time, especially if you have several for this site.',
          '剛選過的平台可能排在最前面。同一網站有多個帳號時，請再次核對。')],
      ['passwordChoice',t('Choose the sign-in password','選擇登入密碼'),
        t(`For a password box, <b>${ui('autofillSuggested')}</b> lists every password field first. Example Shop has two. Tap <b>Website login</b> to fill only the password box.`,
          `點密碼格時，所有密碼欄都會列在最上方的「<b>${ui('autofillSuggested')}</b>」區。Example Shop 有兩個密碼欄，這次請點「<b>網站登入</b>」，只填密碼格。`),
        t('If two passwords have the same label, check the field number. Nothing is filled until you choose.',
          '同名的密碼欄可以用編號分辨。即使只有一個建議，也要點選才會填入。')],
      ['filled',t('Check both boxes and sign in','核對兩格再登入'),
        t('Check that the email is correct and the password box now shows dots. Tap <b>Sign in</b> on the website or in the app.',
          '確認電子郵件正確，密碼欄也出現遮蔽圓點，再按網站或 App 的「<b>登入</b>」。'),
        t('A user code, an ID number and a password are different. Never put a saved password in a verification code box. If a prompt doesn’t match the box, cancel and enter the requested information yourself.',
          '使用者代號、身分證字號和密碼是不同的資料。請勿把密碼填入驗證碼欄。如果提示和欄位用途不符，請取消並手動輸入。')]
    ]},
    {id:'backup', title:t('Backup &amp; restore','備份與換機'), steps:[
      ['backup',t('Back up on your old phone','先在舊手機備份'),
        t('In the vault, tap the gear to open <b>Settings &amp; Backup</b>. Under Data Management, tap <b>Backup folder</b>.',
          '在舊手機的保管庫點右上角齒輪，進入「<b>設定與備份</b>」。在「資料管理」點「<b>備份資料夾</b>」。'),
        t('You need the encrypted .svbackup file and its 24 words. Already have both? <a href="#backup-5">Start on your new phone</a>.',
          '換機需要 .svbackup 加密備份檔和對應的 24 個復原詞。兩者都準備好了，可以直接<a href="#backup-5">從新手機開始</a>。')],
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
        t('With <b>Back up elsewhere</b>, Android reports the save. SecureVault does not read the file back to check it. SecureVault has no internet permission, so Drive handles the upload. Keep the old phone intact until you verify the restore.',
          '使用「<b>備份到其他位置</b>」時，Android 會回報儲存結果，SecureVault 沒有讀回檔案核對。SecureVault 沒有網路權限，上傳由 Drive 負責。確認新手機還原成功前，請保留舊手機上的資料。')],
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
    ]},
    {id:'reminders', title:t('Reminders','定期更新提醒'), steps:[
      ['editCourse',t('One account, two deadlines','一個帳號，兩個更新日期'),
        t('Open Star Class and tap <b>Edit Platform</b>. The school asks you to change your website password every 3 months and your practice PIN every 6.',
          '打開「星光學苑」，點「<b>編輯平台</b>」。這門課規定每 3 個月換登入密碼，每 6 個月換練習區 PIN。'),
        t('Need a second field? <a href="#password-7">Practice adding one</a>. Use reminders for deadlines that apply to you.',
          '還沒有第二個欄位？先<a href="#password-7">練習新增欄位</a>。依實際需要設定提醒即可。')],
      ['setInterval',t('Pick the login field','找到網站登入欄位'),
        t('The PIN already has a 6-month reminder. Under Website login, tap <b>Remind me to change it</b>.',
          '練習區 PIN 已設為每 6 個月提醒。找到「網站登入」，點選下方的「<b>定期更新提醒</b>」。'),
        t('Passwords, PINs, API keys and text fields each have their own setting. Leave it off for a field with no deadline.',
          '密碼、PIN、API 金鑰和文字欄位都能分別設定。沒有期限的欄位可保留「不提醒」。')],
      ['intervalMenu',t('Choose a reminder interval','選擇提醒週期'),
        t('Select <b>Every 3 months</b> for the login. The app counts from the last time you changed the value in your vault.',
          '為登入密碼選擇「<b>每 3 個月</b>」。App 從保管庫記錄的上次欄位內容變更時間起算。'),
        t('The choices are 3, 6 or 12 calendar months, or no reminder. Three months can differ from 90 days.',
          '可以選 3、6、12 個月或不提醒。週期按日曆月份計算，3 個月不一定剛好是 90 天。')],
      ['intervals',t('Save both schedules','儲存兩組設定'),
        t('Both values were last changed on March 1. The login is due June 1 and the PIN on September 1. Tap <b>Save</b>.',
          '兩組上次都在 3 月 1 日更新。登入密碼在 6 月 1 日到期，練習區 PIN 則是 9 月 1 日。點「<b>儲存</b>」。'),
        t('Changing a reminder leaves the password itself unchanged. The next screen jumps ahead to June.',
          '設定提醒不會更改密碼。下一步將示範 6 月到期時的畫面。')],
      ['dueBanner',t('Check what’s due','到期後查看提醒'),
        t('It’s June 1. Unlock SecureVault and tap the <b>reminder banner</b> above your entries.',
          '到了 6 月 1 日，解鎖 SecureVault，點清單上方的「<b>有 1 個欄位該更新了</b>」。'),
        t('Reminders appear inside the vault. SecureVault does not send background notifications.',
          '提醒會顯示在保管庫裡。SecureVault 不會在背景發送手機推播。')],
      ['dueSheet',t('Go straight to the field','直接找到該更新的欄位'),
        t('Check the platform, field and due date. Tap <b>Website login</b> to open that field. Complete any verification the app requests.',
          '核對平台、欄位名稱及到期日，點「<b>網站登入</b>」進入對應欄位。若 App 提示驗證，請依指示完成。'),
        t('The PIN is still current, so only the login appears here.',
          '練習區 PIN 還沒到期，所以這次清單只會出現網站登入密碼。')],
      ['updateLogin',t('Save the changed password','存回更新後的密碼'),
        t('Change the password on the actual course website first. Once the site accepts it, update Website login in SecureVault and tap <b>Save</b>.',
          '請先在課程網站更換密碼，確認網站接受新密碼後，再更新 SecureVault 的「網站登入」欄位並點「<b>儲存</b>」。'),
        t('Saving the new value restarts that field’s schedule. The PIN is still due September 1. If a password leaks, change it immediately.',
          '存入新密碼後，這個欄位會重新計時。PIN 的到期日仍是 9 月 1 日。若密碼外洩，請立即更換。')]
    ]},
    {id:'rekey', title:t('Change words','更換復原詞'), steps:[
      ['settingsSecurity',t('Lost your 24 words?','找不到 24 個復原詞？'),
        t('Keep the original phone and its app data. If you can still unlock the original vault, tap the gear and choose <b>Security</b> in Settings &amp; Backup.',
          '請保留原手機和 App 資料。若仍能解鎖原保管庫，點右上角齒輪，在「設定與備份」中選「<b>安全性</b>」。'),
        t('A phone screen lock alone is insufficient. Do not reset or uninstall the app. New words cannot open an old backup.',
          '只解開手機螢幕鎖還不夠。請勿重設或解除安裝 App。若只剩舊備份，新詞無法開啟它。')],
      ['changeSetting',t('Find the recovery option','找到更換功能'),
        t('Scroll to <b>Advanced</b> and tap <b>Change recovery phrase</b>. You’ll need to verify access to this vault again.',
          '向下滑到「<b>進階</b>」，點選「<b>更換復原詞</b>」。接下來需要再次驗證你能開啟這個保管庫。'),
        t('The app generates a new set of words. It cannot show you the missing ones.',
          'App 會產生新的一組復原詞，無法顯示原本遺失的那一組。')],
      ['changeIntro',t('Check your old backups','先確認舊備份的限制'),
        t('The app will re-encrypt the vault on this phone. Backups made before the change still need the old words. Read the notice and tap <b>Continue</b>.',
          'App 將在這支手機上重新加密保管庫。更換前建立的備份仍需要舊詞。讀完說明，點「<b>繼續</b>」。'),
        t('If you still have the old words, keep them for any older backups you need. Get paper and a pen ready.',
          '如果還保有舊詞，請為仍需使用的舊備份保留它們。接著準備好紙筆。')],
      ['confirmPattern',t('Verify the existing vault','再次驗證原保管庫'),
        t('In the Android app, draw your current <b>vault pattern</b>. If you enabled biometrics, follow the Android prompts.',
          '在 Android App 裡畫出目前的<b>保管庫解鎖圖形</b>。已啟用生物辨識時，請依 Android 的提示完成驗證。'),
        t('On this page, just tap the outline. Never enter a real pattern or recovery words on a website.',
          '在這個教學網頁只要點藍框即可。切勿在網頁上輸入真實圖形或復原詞。')],
      ['newPhrase',t('Generate 24 new words','產生新的 24 個字'),
        t('In a private place, tap <b>Generate 24-Word Recovery Phrase</b>. Only use the words your own SecureVault app generates.',
          '找個隱密的地方，點「<b>產生 24 個字的復原詞</b>」。只使用你自己手機上的 SecureVault 產生的詞。'),
        t('Keep the words off cameras, screenshots, cloud notes and messages.',
          '請勿拍照、截圖、存入雲端筆記，或用訊息傳送這些詞。')],
      ['words',t('Write them down in order','按順序抄下新詞'),
        t('Write all 24 words down offline. Check their spelling and order. Confirm you have a copy and tap <b>Start Verification</b>.',
          '離線抄下全部 24 個字，核對拼字和順序。勾選已抄寫的選項，再點「<b>開始驗證</b>」。'),
        t('Keep this copy separate from the phone and from the new backup. The dots in this lesson are only placeholders.',
          '這份紀錄要和手機、新備份分開保管。教學畫面用圓點遮蔽單字。')],
      ['quiz',t('Verify the new words','核對新詞'),
        t('Review the app’s safety checklist, then answer the questions using your written copy. Tap <b>Finish</b> and let the app re-encrypt your vault. Confirm any biometric prompts.',
          '讀完 App 的備份安全須知，再依照剛抄下的新詞回答驗證問題。點「<b>完成</b>」，等待保管庫重新加密。若有生物辨識提示，請依指示驗證。'),
        t('You do not need the old words to complete this check.',
          '這一步核對的是剛才抄下的新詞，不用輸入遺失的舊詞。')],
      ['changeDone',t('Lock the vault','上鎖以完成更換'),
        t('After the app confirms the change, tap <b>Lock and finish</b>. Keep the new words safe while you finish the switch.',
          '看到「已更換復原詞」後，點「<b>上鎖並完成</b>」。請妥善保存剛記下的新詞。'),
        t('Existing backup files do not change when the vault is re-encrypted.',
          '保管庫重新加密時，先前存放在其他位置的備份檔不會跟著更新。')],
      ['unlock',t('Unlock again to finish','重新解鎖保管庫'),
        t('Unlock with your usual pattern and complete any biometric check. Confirm your entries are present, then open Settings &amp; Backup.',
          '用平常的圖形重新解鎖，並依提示通過生物辨識。確認資料都在，再開啟「設定與備份」。'),
        t('If automatic folder backups are on, the app schedules a new backup after this unlock. Check that it finishes.',
          '如果已開啟資料夾自動備份，這次解鎖後 App 會安排新備份。請確認備份確實完成。')],
      ['backup',t('Make a fresh backup','建立新備份'),
        t('Open <b>Backup folder</b> to save a copy protected by your new recovery words.',
          '點「<b>備份資料夾</b>」，準備建立一份由新復原詞保護的加密備份。'),
        t('If you need to pick a different location, follow <a href="#backup-2">Back up elsewhere</a>.',
          '要另選儲存位置，可以參考<a href="#backup-2">備份到其他位置</a>。')],
      ['freshBackup',t('Save to your chosen folder','備份到指定資料夾'),
        t('With a folder selected, tap <b>Back up now</b>. Keep SecureVault open and unlocked until the backup finishes.',
          '已選好資料夾後，點「<b>立即備份</b>」。讓 SecureVault 保持開啟與解鎖，直到備份完成。'),
        t('Keep a copy away from your phone in case the device is lost or damaged.',
          '請在這支手機以外的地方保留一份備份，以免手機遺失或損壞。')],
      ['backupChecked',t('Check the new copy','確認新備份已完成'),
        t('<b>Backup saved and checked</b> means SecureVault read the file back from your chosen folder and verified its contents. Check the new .svbackup file and its timestamp. If you use cloud storage, confirm the upload in that service. Keep the new recovery words offline and separate.',
          '「<b>備份已儲存並確認無誤</b>」表示 SecureVault 已從指定資料夾讀回檔案並核對內容。請檢查新增的 .svbackup 檔與時間。若使用雲端儲存，請到該服務確認上傳完成。新的復原詞要另外離線保管。'),
        t('To test a restore, use a separate device. Keep the original vault intact. <a href="#backup-5">Review the restore steps</a>.',
          '若要測試還原，請用另一台裝置，保留原保管庫。<a href="#backup-5">複習換機還原步驟</a>。')]
    ]},
    {id:'size',title:t('Text size','字體大小'),steps:[
      ['gear',t('Open Settings &amp; Backup','開啟設定與備份'),
        t('Unlock SecureVault and tap the <b>gear</b> next to Search. You can enlarge the text in SecureVault without changing other apps.',
          '解鎖保管庫，點搜尋旁的「<b>齒輪</b>」。你可以單獨放大 SecureVault 裡的文字，其他 App 的字級維持原樣。'),
        t('The example starts at Small, the original size.','範例從預設的「小」開始，這是原來的字體大小。')],
      ['sizeSetting',t('Find Text size','找到字體大小'),
        t('Scroll to <b>APPEARANCE</b>. Tap <b>Text size</b> below Theme. The row shows your current choice.',
          '在「<b>外觀設定</b>」找到「主題」下方的「<b>字體大小</b>」。這一列也會顯示你現在的選擇。'),
        t('The app scales text on top of your phone’s current text size.',
          'SecureVault 會以手機目前的文字大小為基準，再套用你的選擇。')],
      ['sizeDialog',t('Try Large','試試大字體'),
        t('Choose <b>Large</b>. Small keeps the original size, Medium makes body text about 15% larger and Large about 30% larger.',
          '點選「<b>大</b>」。小會保留原字級，中會將內文放大約 15%，大則放大約 30%。'),
        t('The check mark shows the current size. Reopen this menu to change it again.',
          '勾號代表目前的大小。日後想改回來，隨時可以再開啟這個選單。')],
      ['largeList',t('Check the account line','回到清單看效果'),
        t('Return to the vault. Each account has its own line under the platform name. The title at the top adjusts to leave space for Search. Tap the <b>gear</b> to continue to Security.',
          '回到保管庫，帳號可以用滿平台名稱下方的一整行。頂端的 SecureVault 標題也會縮小，留出搜尋按鈕的位置。點「<b>齒輪</b>」接著看安全性設定。'),
        t('Only entries with the same platform name and account show a creation date below the account. Due dates for reminders are separate.',
          '只有平台名稱與帳號都相同的項目，才會在帳號下方加一行建立日期。定期更新提醒的到期日會另外顯示。')]
    ]},
    {id:'security',title:t('Security','安全性設定'),steps:[
      ['settingsSecurity',t('Check your security status','先看目前的安全狀態'),
        t('Tap the gear in the vault. Below Language, open <b>Security</b>. Its subtitle shows your unlock method and whether high-security mode is on.',
          '在保管庫點齒輪，捲到「語言」下方的「<b>安全性</b>」。這一列會列出目前的解鎖方式，以及高安全模式是否開啟。'),
        t('The example uses a pattern plus fingerprint. Your options depend on your phone.',
          '範例顯示「圖形＋指紋、高安全模式開」。可用的生物辨識方式依手機而定。')],
      ['unlockOptions',t('Hide your pattern as you draw','畫圖形時隱藏軌跡'),
        t('Under <b>Unlock</b>, you can change the pattern and manage biometric unlock. Turn on <b>Hide pattern while unlocking</b> to hide the connecting line and lit dots.',
          '在「<b>解鎖方式</b>」可以變更圖形、管理生物辨識。開啟「<b>解鎖時隱藏圖形軌跡</b>」後，解鎖時不會顯示連線，節點也不會亮起。'),
        t('You still feel a light tap for each dot. Shield your hand when someone is nearby.',
          '每連到一點仍會輕震一下。旁邊有人時，也請遮住手部動作。')],
      ['highMode',t('Verify before viewing passwords','查看密碼前再驗證'),
        t('Under <b>Protection</b>, check that <b>High-security mode</b> is on. Viewing or copying a password, using autofill, opening history or photos and weakening certain settings can prompt another check.',
          '在「<b>保護</b>」確認「<b>高安全模式</b>」已開啟。查看或複製密碼、自動填入、開啟歷史紀錄或照片，以及調低部分安全設定時，都可能需要再次驗證。'),
        t('Use your strong biometric if enabled, otherwise your pattern. A successful check lasts up to 30 seconds. Locking the vault or leaving the app ends it early.',
          '已開啟生物辨識時用強式生物辨識，僅用圖形時則畫圖形。通過後 30 秒內免重複驗證。上鎖或切到背景就會提前結束。')],
      ['screenGuard',t('Protect the screen','保護螢幕上的內容'),
        t('Turn on <b>Block screenshots</b> to hide previews in recent apps and prevent screenshots. <b>Blur when app not active</b> obscures the vault when you switch away or the app loses focus.',
          '確認「<b>螢幕安全 (禁止截圖)</b>」已開啟，讓 Android 阻擋截圖與最近使用的 App 縮圖預覽。「<b>背景時模糊畫面</b>」會在切到背景或失去焦點時遮住保管庫內容。'),
        t('Blurring hides the display. Use Auto-lock to control how long the vault stays unlocked.',
          '模糊畫面只會遮住內容。保管庫何時上鎖，要另外設定「自動鎖定」。')],
      ['rootGuard',t('Read the device check','確認裝置檢查結果'),
        t('Find <b>Block unlock on rooted devices</b>. With the switch on, SecureVault blocks unlocking if it detects signs of root.',
          '找到「<b>root 裝置禁止解鎖</b>」。開啟後，若 SecureVault 偵測到裝置可能已取得 root 權限，會阻擋保管庫解鎖。'),
        t('A clean result cannot rule out every compromise. Keep Android updated and use a device you trust.',
          '「沒有偵測到 root」無法排除所有入侵風險。請保持系統更新，並使用可信任的裝置。')],
      ['timer',t('Set an automatic lock time','調整自動鎖定時間'),
        t('Turn on <b>Auto-lock after</b> and drag the slider from 10 seconds to 10 minutes. The example shows one minute. A longer time may require verification in high-security mode.',
          '開啟「<b>自動鎖定時間</b>」，拖動滑桿選擇 10 秒到 10 分鐘。圖中設定為 1 分鐘。高安全模式下，調長時間可能需要驗證。'),
        t('The setting also applies in the background. Turning off idle locking leaves a 15-minute background limit.',
          '切到背景也會計時。即使關閉閒置自動鎖定，保管庫在背景仍有 15 分鐘的鎖定時限。')],
      ['advanced',t('Find the advanced options','找到進階功能'),
        t('Scroll to <b>Advanced</b> for <a href="#autofill">Autofill</a> and <a href="#rekey">Change recovery phrase</a>. The options shown depend on your device and pattern setup.',
          '往下捲到「<b>進階</b>」，就能找到<a href="#autofill">自動填入</a>與<a href="#rekey">更換復原詞</a>。實際項目會依手機支援情況和圖形設定而異。'),
        t('Before changing enrolled fingerprints, make sure you have a tested backup and its matching recovery words.',
          '在手機裡新增或刪除指紋前，請確認已保留測試過的備份和對應的復原詞。')]
    ]}
  ];
}

// Optional form flow, separate from the sign-in demo. Labels checked against
// SecureVault ca631353145690c600eda4502bc59b3dbb49e7be (app_en/zh.arb and the Android autofill menu).
function personalInfo(t) {
  return `<details class="personal-info">
    <summary>${t('Fill in a form for yourself or a family member','如何替自己或家人填表？')}${icon('chevron')}</summary>
    <ol>
      <li>${t('Create a separate vault entry for each person. Ask permission before saving a family member’s details. Choose <b>Add Field</b> → <b>Personal info</b>. Name the field (for example, “Family name”), enter its value and save. Tags are optional.',
        '每人各存一筆。替家人儲存前，請先取得同意。選「<b>新增欄位</b>」→「<b>個人資料</b>」，自行取名（例如「英文姓」），輸入內容後儲存。標籤可留空。')}</li>
      <li>${t('Tap a text field and choose <b>Fill personal info with SecureVault</b>. Unlock if prompted. Search by person, field name or tag, then select a result.',
        '點選表單的文字欄位，選「<b>用 SecureVault 填入個人資料</b>」。依提示解鎖後，可用人名、欄位名稱或標籤搜尋，再選取結果。')}</li>
      <li>${t('Missing a field? If you see <b>Add personal info</b>, choose it. Select a person or <b>New entry</b>. Check the suggested field name, enter the value and tap <b>Save and fill</b>. This saves the field before you confirm the fill.',
        '找不到欄位時，可點「<b>新增個人資料</b>」（若有此選項），選擇要存入的項目或「<b>新增一筆</b>」。核對欄位名稱、輸入內容，按「<b>儲存並填入</b>」。這一步會先儲存，再請你確認是否填入。')}</li>
      <li>${t('Check the person, field and destination app or website. Tap <b>Fill</b> to fill only that box. If anything looks wrong, cancel. Canceling here leaves a newly saved field in your vault.',
        '核對人名、欄位名稱和接收資料的 App 或網站。按「<b>填入</b>」只會填這一格。有疑慮就取消。這時取消填入，剛儲存的欄位仍會留在保管庫。')}</li>
    </ol>
    <p>${t('If the form gives Android too little information, the option may be missing. Use the form’s picker for dates and times.',
      '若表單提供給 Android 的資訊不足，選單可能不會出現。日期和時間請用表單的選擇器填寫。')}</p>
  </details>`;
}

function fieldChoices(t) {
  const ui = labels(t);
  return `<details class="personal-info field-choices">
    <summary>${t('Which fields can I choose?', '有哪些欄位可以選？')}${icon('chevron')}</summary>
    <p>${t('You can choose an account, password, PIN, API key, text or personal info. Wallet recovery phrases and cryptocurrency addresses are excluded.',
      '可以選帳號、密碼、PIN、API 金鑰、文字和個人資料。錢包助記詞和加密貨幣地址不會列出。')}</p>
    <p>${t(`If a suggestion doesn’t fit, look under <b>${ui('autofillOtherFields')}</b>. If a book club asks for a nickname, choose the text field where you saved your club nickname.`,
      `建議不合適時，可以到「<b>${ui('autofillOtherFields')}</b>」找。例如，讀書會網站要求輸入暱稱，就選你存的「讀書會暱稱」文字欄。`)}</p>
    <p>${t(`If asked <b>${ui('autofillManualConfirmTitle')}</b>, check the destination and field before tapping <b>${ui('autofillManualFillThisBox')}</b>. Cancel if anything looks wrong. Keep passwords out of visible text boxes.`,
      `若出現「<b>${ui('autofillManualConfirmTitle')}</b>」，核對目的地和欄位後再按「<b>${ui('autofillManualFillThisBox')}</b>」。有疑慮就取消。請勿將密碼填進會顯示內容的文字格。`)}</p>
  </details>`;
}

function newPassword(t) {
  const ui = labels(t);
  return `<details class="personal-info new-password">
    <summary>${t('Creating or changing a password?', '如何建立或變更新密碼？')}${icon('chevron')}</summary>
    <p>${t(`To use a saved value in either the new password box or the confirmation box, tap <b>${ui('autofillUseSaved')}</b>. Choose the platform, then the field. Only the box you tapped is filled.`,
      `新密碼格和確認格都可以用已存的資料。點「<b>${ui('autofillUseSaved')}</b>」，再選平台和欄位，只會填你點的那一格。`)}</p>
    <ol>
      <li>${t(`If you’re editing this platform, finish your changes and close the edit screen. Check the app or site and the account. Tap the new password box and choose <b>${ui('autofillNewPassword')}</b>.`,
        `若正在編輯同一個平台，請先完成編輯並關閉編輯頁。核對 App 或網址和帳號後，點新密碼欄，選「<b>${ui('autofillNewPassword')}</b>」。`)}</li>
      <li>${t(`For a new account, choose <b>${ui('autofillSaveNew')}</b> under <b>${ui('autofillSaveTo')}</b>. Use a distinct name. If you’re unsure which password to replace, save it separately this way to keep the original entry.`,
        `註冊新帳號時，在「<b>${ui('autofillSaveTo')}</b>」選「<b>${ui('autofillSaveNew')}</b>」，取個好辨認的名稱。不確定要取代哪一欄時，也可以選「新平台」另存，保留原本的資料。`)}
        <p>${t(`To change a password, choose <b>${ui('autofillReplacePassword',{name:'Example Shop'})}</b>. If <b>${ui('autofillReplaceWhich')}</b> appears, check the name and number (e.g. <b>${ui('autofillReplaceFieldPlace',{number:2})}</b>). If one tap selects more than one field or the order has changed, cancel and check the platform again. With the history limit set to 0, there’s no history to restore.`,
          `要更換現有帳號的密碼，才選「<b>${ui('autofillReplacePassword',{name:'Example Shop'})}</b>」。若出現「<b>${ui('autofillReplaceWhich')}</b>」，先核對欄名和編號，例如「<b>${ui('autofillReplaceFieldPlace',{number:2})}</b>」。若點一欄卻選到多欄，或欄位順序有變，請取消取代，重新核對平台。若紀錄保留上限為 0，已覆蓋的密碼無法從修改紀錄找回。`)}</p></li>
      <li>${t(`Tap <b>${ui('autofillSaveAndFill')}</b>. If <b>${ui('autofillManualConfirmTitle')}</b> appears, check the field name. Cancel if it doesn’t match your selection or the password would be visible.`,
        `點「<b>${ui('autofillSaveAndFill')}</b>」。看到「<b>${ui('autofillManualConfirmTitle')}</b>」時，請核對欄名。欄名與所選不符，或提示密碼會顯示在畫面上，請取消。`)}
        <p>${t(`<b>Couldn’t save?</b> Nothing was filled in. Close Autofill, check the latest fields in SecureVault, then tap the box again.`,
          `<b>無法儲存</b>時，這一格也沒有填入。請關閉自動填入畫面，到 SecureVault 核對最新欄位，再回來點同一格。`)}</p>
        <p>${t(`<b>Saved but not filled?</b> Tap the same box again. Choose <b>${ui('autofillUseSaved')}</b>, then the platform and the password you just saved. Don’t generate another one.`,
          `<b>已儲存但未填入</b>時，再點同一格，按「<b>${ui('autofillUseSaved')}</b>」，選剛才儲存的平台和密碼，避免再產生另一組。`)}</p></li>
      <li>${t(`Tap the confirmation box on the same form. Check the account before choosing <b>${ui('autofillFillMadePassword')}</b>. If the shortcut is missing, tap <b>${ui('autofillUseSaved')}</b> and choose the same platform and password.`,
        `點同一張表單的確認格。核對帳號後，選「<b>${ui('autofillFillMadePassword')}</b>」。若沒有這個快捷選項，按「<b>${ui('autofillUseSaved')}</b>」，選同一個平台和剛建立的密碼。`)}</li>
    </ol>
    <p>${t(`<b>Did the form send back a different password?</b> The site may not have accepted it. Choose <b>${ui('autofillCheckReplace')}</b> only if you’ve confirmed the site accepted the form’s password and the entry hasn’t changed since the prompt opened.`,
      `<b>表單回傳的密碼不同？</b> 網站可能沒有接受這次變更。請先確認網站採用的是表單回傳的密碼，且提示出現後平台資料沒有變動，再選「<b>${ui('autofillCheckReplace')}</b>」。`)}</p>
    <p>${t(`If you’re unsure, <b>${ui('autofillCheckKeep')}</b> leaves the vault unchanged and discards the form’s value.`,
      `若不確定，選「<b>${ui('autofillCheckKeep')}</b>」會維持保管庫現況，捨棄表單回傳的密碼。`)}</p>
    <p>${t('If you see <b>“The platform changed while you were deciding”</b>, SecureVault didn’t save the password the form sent back. In either case, check the account and password field in SecureVault. Try signing in on the official site and reset your password there if needed.',
      '若看到「<b>確認期間平台資料有變動</b>」，SecureVault 沒有改存表單回傳的密碼。這兩種情況都請先在 SecureVault 核對帳號和密碼欄位，再到官方網站確認能否登入，必要時在該站重設密碼。')}</p>
    <p>${t('Cancel if you’re unsure which form or field you’re filling. Keep passwords out of visible text boxes. Never put your old password in either new password box.',
      '不確定是哪張表單或哪一格時，請取消。請勿將密碼填進會顯示內容的文字格。新密碼欄和確認欄都不要填舊密碼。')}</p>
  </details>`;
}

function manualLogin(t) {
  return `<details class="personal-info manual-login">
    <summary>${t('How do I save a login I typed myself?', '如何儲存自己輸入的帳號密碼？')}${icon('chevron')}</summary>
    <ol>
      <li>${t('After you sign in, Android may ask to save the login with SecureVault. Choose <b>Yes</b> to review it. This step alone does not save it.',
        '手動輸入帳密並登入後，如果 Android 詢問是否用 SecureVault 儲存，選「<b>是</b>」進入確認流程。這時還沒存進保管庫。')}</li>
      <li>${t('Open SecureVault if needed and unlock it. Check the source app or website, platform name, account and password. If needed, tap <b>Use as account</b> or <b>Use as password</b>, then check both fields again.',
        '若 SecureVault 沒有自動開啟，請自行開啟。解鎖後核對來源、平台名稱、帳號和密碼。必要時點「<b>當成帳號</b>」或「<b>當成密碼</b>」，再檢查一次兩個欄位。')}</li>
      <li>${t('Within 10 minutes of choosing Yes, tap <b>Save</b> on the <b>Save as a new platform</b> screen. This creates a separate entry and leaves existing platforms unchanged.',
        '從選「是」起算，請在 10 分鐘內按「<b>存成新平台</b>」。這會另存一筆，既有平台不變。')}</li>
    </ol>
    <p>${t('If the source or fields look wrong, tap <b>Don&#39;t save</b>. Some apps and websites do not trigger the Android prompt.',
      '來源或欄位不對時，請按「<b>不儲存</b>」。部分 App 和網站不會觸發 Android 的儲存提示。')}</p>
  </details>`;
}

const number = n => String(n).padStart(2,'0');
const idFor = (lesson,i) => lesson.id+(i?'-'+(i+1):'');
export function guide({t}) {
  const chapters = lessons(t);
  const steps = chapters.flatMap(chapter => chapter.steps.map(([view,title,body,tip],i) =>
    ({chapter,i,id:idFor(chapter,i),view,title,body,tip})));
  return `<div class="guide-head wrap">
    <h1>${t('User guide','使用教學')}</h1>
    <small>${t('Simulated screens · No typing','畫面模擬，無需輸入資料')}</small>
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
          <aside>${icon('info')}<div>${tip}</div></aside>${id==='autofill-5'?manualLogin(t)+personalInfo(t):''}${id==='autofill-7'?fieldChoices(t)+newPassword(t):''}
        </div>
        <div class="demo">${last?'':`<a class="demo-next" href="#${next.id}" aria-label="${nextText} · ${next.title}">`}
          <div class="device" aria-hidden="true">${device(t,view,!last)}</div>${last?'':'</a>'}
        </div>
        <div class="guide-actions">
          <div class="step-count">${t('Step','步驟')} ${number(i+1)} <span>/ ${number(count)}</span>
            <div class="segments">${chapter.steps.map((s,j)=>`<a href="#${idFor(chapter,j)}" ${j===i?'aria-current="step"':''} title="${s[1]}" aria-label="${j+1}. ${s[1]}"></a>`).join('')}</div>
${last?'':`<button type="button" class="hint-toggle" aria-pressed="true" hidden>${t('Hints','操作提示')}<i aria-hidden="true"></i></button>`}
          </div>
          <div class="ctas">
            <a class="button secondary" href="${n?'#'+steps[n-1].id:t('index.html','index.zh-Hant.html')}">${icon('arrow')} ${previous}</a>
            <a class="button primary" href="#${next.id}">${nextText} ${icon(last?'backup':'arrow')}</a>
          </div>
          <small>${icon('lock')}${last?t('Practice complete. No data was changed.','示範結束，沒有變更任何資料。'):t('Simulated screen. Tap the blue outline to practice. No typing required.','模擬畫面，點藍框或按下一步即可練習，無需輸入任何資料。')}</small>
        </div>
      </section>`;
    }).join('\n')}
  </div>`;
}
