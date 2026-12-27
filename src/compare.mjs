import { icon } from './icons.mjs';
import { android } from './source.mjs';

const version = android.version.split('+')[0];

// Compare common workflows. A single tool can fit more than one group.
// The last column gives readers checks to run on their own setup.
function categories(t) {
  return [
    {
      id:'browser', name:t('Built-in browser tools','瀏覽器內建工具'),
      prompt:t('Several passwords per login?', '一個帳號能存幾組？'),
      reason:t('Name each password or PIN under one account and pick the right one by its label.',
        '同一筆帳號下，每組密碼或 PIN 都能依用途命名。要用時，看名稱就能挑對。'),
      alternative:t('A convenient starting point if you mostly sign in to websites and prefer to use the browser you already have.',
        '平常只需要登入網站，用熟悉的瀏覽器就能存取密碼，省去另外安裝工具的步驟。'),
      demo:['password-7',t('Try adding a second password','練習在同一筆帳號新增密碼')],
      question:t('One course, three passwords. Which one opens the PDF?', '一門課有三組密碼，怎麼分？'),
      answer:t('Give each field a name. Generate a 16-character website password, set a six-digit practice PIN and save the PDF password exactly as your teacher sent it. All three stay under the same course.',
        '把「網站登入」、「練習區 PIN」和「講義 PDF」放在同一筆課程帳號裡。用產生器設定 16 個字元的登入密碼、6 位數的 PIN，再把老師給的 PDF 密碼照原樣存好。'),
      fields:t('Can you name several password fields under one login, or do you need a separate entry for each one?',
        '同一個帳號能放多個可命名的密碼欄位嗎？還是每組都得分開存？'),
      reminders:t('Look for a schedule you can set yourself. A warning about a leaked password serves a different purpose.',
        '除了外洩警示，能不能自己設定下次要更新密碼的日期？'),
      photos:t('Can you attach a photo to the login and protect it with the same lock?',
        '能在登入資料裡附照片，並用同一把鎖保護嗎？'),
      vault:t('Check whether the browser saves each login on this device or to a signed-in account.',
        '儲存時，留意密碼是存在這台裝置，還是跟著登入的帳號走。'),
      sync:t('Which devices receive new passwords when browser sync is on?',
        '開啟瀏覽器同步後，新密碼會出現在哪些裝置上？'),
      move:t('Check for device-only logins before signing out of your old phone.',
        '登出舊手機前，先找出只存在本機的登入資料。'),
      rekey:t('If you lose access to the browser account, what else do you need to recover saved passwords?',
        '如果無法登入瀏覽器帳號，還需要什麼才能取回密碼？'),
      fill:t('Try filling a login in an app outside the browser. Check how it handles several logins for one site.',
        '試試在瀏覽器以外的 App 填入密碼，也看看同一網站有多筆帳號時怎麼挑選。'),
      passkeys:t('Check which account holds your passkeys and where else you can use them.',
        '通行金鑰綁在哪個帳號？換到其他裝置還能用嗎？'),
      plan:t('Check what is included with the browser and which features require sign-in.',
        '哪些功能隨瀏覽器提供？哪些需要先登入帳號？')
    },
    {
      id:'cloud', name:t('Cloud accounts','雲端帳號同步'),
      prompt:t('Can I save offline?', '斷網也能存密碼嗎？'),
      reason:t('Add or change a password on your phone even when there is no signal.',
        '沒有網路也能新增、修改和讀取手機上的密碼。'),
      alternative:t('Account sync is handy if you switch between a phone and a computer several times a day.',
        '每天在手機和電腦之間切換時，透過帳號同步就能省去手動搬移檔案的步驟。'),
      demo:['password-3',t('Try the password generator','練習產生和儲存密碼')],
      question:t('What if the train loses signal just after a password change?', '網站剛改完密碼，列車就進了隧道？'),
      answer:t('Once the website confirms the change, you can save the new password in SecureVault even if the connection drops. If you back up to a synced folder, check the upload once you reconnect.',
        '網站確認改密碼成功後，即使手機突然斷線，你也能把新密碼存進 SecureVault。若選用雲端同步資料夾，等恢復連線後再確認備份是否上傳完成。'),
      fields:t('When you add a custom field on your phone, does it stay hidden on the desktop too?',
        '手機新增的自訂密碼欄位，在電腦上也會遮蔽內容嗎？'),
      reminders:t('Can you schedule reminders for individual fields? Where do the alerts appear?',
        '能分別替每個欄位排定提醒嗎？提醒會在哪些裝置出現？'),
      photos:t('Check attachment storage limits and whether pictures open offline.',
        '附件有容量限制嗎？離線時還能打開照片嗎？'),
      vault:t('With a test entry, try opening, editing and saving it in airplane mode.',
        '用測試資料開啟飛航模式，分別試試讀取、修改和儲存。'),
      sync:t('If two devices change the same password offline, how do you choose which version to keep?',
        '兩台裝置離線修改同一組密碼，重新連線後怎麼決定保留哪一版？'),
      move:t('Check which sign-in steps need your old phone or a backup code.',
        '換機登入的哪些步驟需要舊手機或備用驗證碼？'),
      rekey:t('Check whether resetting the account password also restores access to the encrypted vault.',
        '重設帳號密碼後，還能解開原本的加密保管庫嗎？'),
      fill:t('Try filling a saved login with no connection and after signing out.',
        '斷網時和登出帳號後，哪些資料還能自動填入？'),
      passkeys:t('Do passkeys sync to every device you use, including your computer?',
        '通行金鑰能同步到常用的手機和電腦嗎？'),
      plan:t('Check device limits, attachment quotas and what changes if you stop paying.',
        '留意裝置數、附件容量，以及停用付費方案後還能用哪些功能。')
    },
    {
      id:'family', name:t('Family subscriptions','家庭訂閱方案'),
      prompt:t('Can I pay just once?', '自己用能買斷嗎？'),
      reason:t('One purchase covers personal use without a recurring fee or a family administrator.',
        '個人使用一次買斷，不必續訂，也不需要家庭管理員。'),
      alternative:t('A shared vault can save work when several people need the same login and access changes over time.',
        '多人共用影音帳號時，共享保管庫方便一起更新密碼，也便於調整成員權限。'),
      demo:['autofill',t('Practice filling a login','練習自動填入密碼')],
      question:t('Do you need to share a login or just keep your own?', '只管理自己的帳號，還是全家一起用？'),
      answer:t('For your own logins, SecureVault keeps the vault on your phone. If family members need separate sign-ins to a shared vault, look for member permissions and a way to revoke access. SecureVault has no family roles.',
        '如果只管理自己的帳號，SecureVault 可以直接把資料存在手機上。如果全家需要各自登入、共用部分密碼，選用時就要看能否分配和撤銷權限。SecureVault 沒有家庭成員權限管理。'),
      fields:t('Can you share just one field, or does sharing expose the whole entry?',
        '能單獨分享其中一組密碼嗎？還是整筆資料都會一起分享？'),
      reminders:t('Who sees a reminder for a shared login, and who is allowed to update it?',
        '共用密碼到期時誰會收到提醒？誰能修改？'),
      photos:t('Check whether everyone who can see a shared login can also download its photos.',
        '有權查看共用帳號的人，也能下載裡面的照片嗎？'),
      vault:t('Which vaults are personal? What can a family organizer see or change?',
        '哪些資料留在個人保管庫？家庭管理員能看見或修改什麼？'),
      sync:t('When you remove a member, what happens to copies already saved offline?',
        '移除成員後，對方已經離線保存的副本會怎麼處理？'),
      move:t('Can each member set up a new phone without the organizer’s help?',
        '每位成員都能獨自完成換機嗎？哪些步驟需要管理員協助？'),
      rekey:t('Can an organizer help recover access? What needs to be set up in advance?',
        '管理員能協助復原嗎？需要事前設定哪些選項？'),
      fill:t('If a site has both personal and shared logins, can you tell them apart before filling?',
        '同一網站有私人與共用帳號時，填入前容易分辨嗎？'),
      passkeys:t('Check whether members can share passkeys and who can revoke access.',
        '成員之間能分享通行金鑰嗎？誰可以撤銷權限？'),
      plan:t('Compare the renewal price, number of members and access to data after cancellation.',
        '比較續訂價格、可加入的人數，以及取消後還能否取回資料。')
    },
    {
      id:'file', name:t('Local vault files','本機保管庫檔案'),
      prompt:t('Can I automate backups?', '能自動備份嗎？'),
      reason:t('Choose a folder. SecureVault aims to keep the last five automatic backups it tracks there. Manual copies are separate.',
        '開啟自動備份後，App 會嘗試保留指定資料夾裡由它追蹤的最近五份自動備份，手動備份另計。'),
      alternative:t('If you already maintain a vault file, a compatible editor lets you keep the file and your existing workflow.',
        '已經有保管庫檔案的人，選擇支援相同格式的工具，就能沿用原檔和熟悉的管理方式。'),
      demo:['backup-2',t('Choose a backup folder','練習設定備份資料夾')],
      question:t('How do I keep a backup current without copying files by hand?', '每改一次密碼，都要手動複製備份嗎？'),
      answer:t('With automatic backups on, SecureVault schedules a backup after an edit. Keep the vault unlocked until the write finishes. For a synced folder, check the upload separately and test a restore before removing any old copies.',
        '啟用自動備份後，SecureVault 會在修改資料後安排備份。請保持保管庫解鎖直到寫入完成。若用的是同步資料夾，請另外確認上傳進度，刪除舊檔前先測試還原。'),
      fields:t('Open a test file in a second compatible app. Do the custom fields keep their labels and masking?',
        '用另一個相容工具開啟測試檔，自訂欄位的名稱和遮蔽設定還在嗎？'),
      reminders:t('Does expiry apply to the whole entry or to individual passwords? Is it saved in the file?',
        '到期日是設在整筆資料還是個別密碼？設定會跟著檔案走嗎？'),
      photos:t('Are attachments embedded or stored alongside the file? Check what you need to copy.',
        '照片是放在保管庫檔案內，還是另外存放？備份時需要複製哪些檔案？'),
      vault:t('Check where the working file lives and whether other apps can edit it.',
        '目前開啟的檔案存在哪裡？還有哪些工具有權修改它？'),
      sync:t('When two copies change, can you merge entries or must you pick one entire file?',
        '兩份檔案都改過時，能逐筆合併嗎？還是只能整份擇一保留？'),
      move:t('Check which file formats the new phone can open and whether a separate key file is needed.',
        '新手機能開啟原本的檔案格式嗎？是否還要另帶金鑰檔？'),
      rekey:t('After a key change, what will you need to open older copies?',
        '更換金鑰後，先前留下的舊檔需要什麼才能開啟？'),
      fill:t('Does the phone support autofill directly from the file, or does it need another component?',
        '手機能直接從保管庫檔案自動填入嗎？需要加裝其他元件嗎？'),
      passkeys:t('Check whether the file format and all your readers support passkeys.',
        '保管庫格式和你常用的每個讀取工具都支援通行金鑰嗎？'),
      plan:t('Check what you pay for each editor and any separate tool you use for backups.',
        '核對各裝置上的編輯工具費用，以及額外備份工具的成本。')
    },
    {
      id:'own-cloud', name:t('Your own cloud storage','自選雲端空間'),
      prompt:t('Separate reminders?', '能分開設定提醒嗎？'),
      reason:t('Set a different interval for each password. Open the due list and jump straight to the field that needs attention.',
        '每組密碼可以設定不同週期。打開到期清單，就能直接前往需要更新的欄位。'),
      alternative:t('A tool that connects to your preferred storage service can fit an existing backup routine across devices.',
        '如果多台裝置已經共用雲端空間，支援該服務的工具能配合既有的檔案管理習慣。'),
      demo:['reminders',t('Try setting two schedules','練習設定兩組更新週期')],
      question:t('One account has two deadlines. Can I track them separately?', '同一個帳號，兩組密碼的更新日期不同？'),
      answer:t('Suppose a course requires a new login password every three months and a new practice PIN every six. Set each interval once. When you unlock SecureVault, the due list points to the right field. Your storage app handles any cloud transfer.',
        '假設課程規定登入密碼每三個月更換，練習區 PIN 則是每六個月。分別設定後，解鎖時就能從到期清單直達該更新的欄位。若要同步備份，雲端傳輸由你選用的儲存 App 負責。'),
      fields:t('Do custom names, hidden fields and password rules carry over to every device?',
        '自訂名稱、遮蔽欄位和密碼規則會一起同步到其他裝置嗎？'),
      reminders:t('Can two fields have different schedules? Does editing one reset the other?',
        '兩個欄位能各設週期嗎？改了其中一組，另一組也會重新計時嗎？'),
      photos:t('Check which attachments sync, how much space they use and which copies remain after deletion.',
        '哪些附件會同步？占用多少空間？刪除後還會留下哪些副本？'),
      vault:t('Check whether the tool requests access to a single folder or the entire storage account.',
        '授權時能否只開放指定資料夾？還是要允許存取整個雲端空間？'),
      sync:t('Which app uploads changes? Where can you confirm completion or resolve a conflict?',
        '哪個 App 負責上傳？去哪裡確認已完成同步或處理版本衝突？'),
      move:t('If the old phone is gone, can you still sign in to the storage account and decrypt the file?',
        '舊手機不在手邊時，你還能登入雲端帳號並解開備份嗎？'),
      rekey:t('If cloud storage keeps older versions, which key opens each one?',
        '如果雲端保留歷史版本，各個版本分別需要哪一把金鑰？'),
      fill:t('Check which version autofill uses while the latest file is still downloading.',
        '最新檔案還沒下載完成時，自動填入會使用哪一版密碼？'),
      passkeys:t('If you switch storage services, can you still use your saved passkeys?',
        '更換儲存服務後，已儲存的通行金鑰還能使用嗎？'),
      plan:t('Check the price of the app and the storage plan separately.',
        '分開計算工具本身的費用與雲端空間的費用。')
    }
  ];
}

export function compare({ t, section }) {
  const options = categories(t);
  const rows = [
    ['fields','lock',t('Multiple passwords','同一筆多組密碼'),
      t('Name each field. Generate passwords of 4–64 characters using letters, digits or symbols, or PINs of 4–12 digits.',
        '密碼和 PIN 可分欄命名。產生密碼時可選 4–64 個字元，搭配大小寫字母、數字或符號。PIN 可選 4–12 位數字。')],
    ['reminders','calendar',t('Change reminders','定期更新提醒'),
      t('Choose 3, 6 or 12 months per field, or leave it off. Open the vault to see what’s due. No background notifications.',
        '每個欄位可選 3、6、12 個月或不提醒。解鎖保管庫後查看到期清單，沒有背景推播。'),
      t('Set two reminders','練習分別設定')],
    ['photos','photo',t('Photos & files','照片與附件'),
      t('Up to four photos per entry. Compressed copies and thumbnails are encrypted on device and included in encrypted backups.',
        '每筆最多可拍攝或選取四張照片。手機會壓縮照片，將副本與縮圖一起加密存放，並納入加密備份。')],
    ['vault','folder',t('Storage & account','儲存與帳號'),
      t('Save and edit entries on your phone offline. No SecureVault account or internet permission required.',
        '密碼存在手機上，可離線新增、修改。App 不要求網路權限，也不用註冊 SecureVault 帳號。')],
    ['sync','backup',t('Device sync','跨裝置同步'),
      t('Merge or load a newer backup of the same vault from a shared folder. Your cloud app transfers the files.',
        '兩支手機共用同一保管庫的備份資料夾時，可逐筆合併或整份載入較新的備份。雲端傳輸由你選用的 App 負責。')],
    ['move','phone',t('New phone','換手機'),
      t('Restore the key with your 24 recovery words, then import the matching .svbackup file. You need both.',
        '先用 24 個復原詞還原金鑰，再匯入對應的 .svbackup 加密檔。兩者缺一不可。')],
    ['rekey','refresh',t('Recovery options','仍能解鎖時的復原選項'),
      t('Unlock and verify the original vault to replace its 24 words and re-encrypt it locally. Make a new backup. Old backups need the old words.',
        '解鎖原保管庫並再次驗證，可換 24 個新詞並在手機重新加密。請立即做新備份，舊備份仍需舊詞。'),
      t('Replace lost words','練習更換復原詞')],
    ['fill','fingerprint',t('Android Autofill','Android 自動填入'),
      t('Check the destination and choose a login by name. Confirm each field when filling personal details. Typed a login yourself? If Android offers to save it, choose Yes, unlock SecureVault and confirm to save a new platform.',
        '核對來源後，依名稱選擇要填入的帳密。個人資料可逐欄確認後填入。若是自己輸入的帳密，Android 詢問是否儲存時選「是」，解鎖 SecureVault 並確認後，即可另存成新平台。')],
    ['passkeys','key',t('Passkeys','通行金鑰（Passkey）'),
      t('SecureVault cannot save or use passkeys yet.', '尚未支援通行金鑰。')],
    ['plan','tag',t('Pricing model','收費方式'),
      t('One-time purchase. Check the price in your region at checkout.', '一次買斷，當地價格以結帳畫面為準。')]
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
      <p class="compare-prompt" id="compare-prompt">${t('Choose the setup you use today to see how SecureVault handles the same task.', '選擇你習慣的管理方式，看看 SecureVault 怎麼做。')}</p>
      <nav class="product-choices" aria-labelledby="compare-prompt">
        ${options.map(p=>`<a href="#${p.id}" aria-controls="${p.id}">
          <span>${p.name}</span>
          <strong>${p.prompt}</strong>
        </a>`).join('\n        ')}
      </nav>
${options.map((p,i)=>`
      <article class="comparison" id="${p.id}" aria-labelledby="question-${p.id}">
        <div class="print-heading">
          <span>FaradayLab · ${comparisonTitle}</span>
          <span>${i+1} / ${options.length}</span>
        </div>
        <div class="buyer-question">
          <h2 id="question-${p.id}">${p.question}</h2>
          <div>
            <p>${p.answer}</p>
            <a class="text-link" href="${guide}#${p.demo[0]}">${p.demo[1]} ${icon('arrow')}</a>
          </div>
        </div>
        <table aria-label="${t('SecureVault compared with ', 'SecureVault 對照表・')}${p.name}">
          <thead><tr>
            <th scope="col">${t('Feature','比較項目')}</th>
            <th scope="col">${icon('shield')}SecureVault</th>
            <th scope="col">${p.name}<small>${t('What to check','選用時可留意')}</small></th>
          </tr></thead>
          <tbody>
            <tr class="advantages">
              <th scope="row">${icon('check')}${t('Best for','適合的情境')}</th>
              <td>${p.reason}</td>
              <td>${p.alternative}</td>
            </tr>
            ${rows.map(([key,img,label,value,lesson])=>`<tr>
              <th scope="row">${icon(img)}${label}</th>
              <td>${value}${lesson?`<a class="row-lesson" href="${guide}#${key}">${lesson} ${icon('arrow')}</a>`:''}</td>
              <td>${p[key]}</td>
            </tr>`).join('\n            ')}
          </tbody>
        </table>
        <p class="print-note"><strong>${t('Before you switch','換用前請留意')}</strong>
          ${t('Low-risk data only. Keep IDs out of the vault and retain original photos. Add logins from other tools manually. Store recovery words offline, separate from your backup.',
            '僅建議存放低風險資料，請勿存放身分證件。照片為壓縮副本。其他工具的資料需手動新增。請將復原詞離線保管，並與加密備份檔分開存放。')}</p>
        <div class="compare-sources">
          <strong>${t('Explore SecureVault','進一步了解 SecureVault')}</strong>
          <a href="${section('vault-key')}">${t('How your key is protected','金鑰保護方式')}${icon('arrow')}</a>
          <a href="${section('backup-check')}">${t('Check your backup','如何確認備份')}${icon('arrow')}</a>
          <a href="${guide}#backup">${t('Practice a restore','練習換機還原')}${icon('arrow')}</a>
        </div>
        <p class="review-date">SecureVault ${version} · Android<br>
          ${t('A tool can fit several categories. Features and pricing vary by device, plan and version.', '同一款工具可能適用多種情境。實際功能與費用依裝置、方案和版本而異。')}</p>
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
          <p>${t('SecureVault restores its own encrypted backups. It cannot import CSV files or other vault formats directly. If you switch, add entries manually and check them before removing any originals.',
            'SecureVault 只能還原自己的加密備份，無法直接匯入 CSV 檔或其他工具的保管庫。若要換用，請手動新增並確認每筆資料，先保留原始紀錄。')}</p>
          <h3>${t('What if I lose my phone?','手機不見了，還拿得回資料嗎？')}</h3>
          <p>${t('Keep a tested backup away from your phone. Store the matching recovery words separately and offline. FaradayLab cannot reset your key or retrieve a lost backup.',
            '請在手機以外的地方保存一份測試過的備份，另將對應的復原詞離線保管。FaradayLab 無法替你重設金鑰或取回遺失的備份。')}</p>
          <a class="text-link" href="${section('security')}">${t('Read about vault security','了解保管庫的安全設計')} ${icon('arrow')}</a>
        </div>
      </section>
    </div>`;
}
