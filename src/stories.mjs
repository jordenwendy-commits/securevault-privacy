import { icon } from './icons.mjs';
import { android, models, theoremCount } from './source.mjs';

export function about({t, contact, section}) {
  return `
    <div class="wrap story-head split">
      <div>
        <div class="eyebrow">${t('Behind SecureVault','開發者故事')}</div>
        <h1>Jordan Lee</h1>
        <p>${t('Wireless engineer in Taiwan. Independent developer at FaradayLab. Curious about the quantum world.','來自臺灣的無線通訊工程師、FaradayLab 獨立開發者，也是個對量子世界充滿好奇的人。')}</p>
        <a class="text-link" href="mailto:${contact}">${icon('mail')} ${t('Contact me','聯絡我')}</a>
      </div>
      <img class="cat" width="1536" height="1024" src="assets/schrodinger.webp" alt="${t('My avatar, Schrödinger’s cat in a box','我的頭像，躲在箱子裡的薛丁格貓')}">
    </div>
    <article class="reading">
      <h2>${t('Why I built SecureVault','我為什麼開發 SecureVault')}</h2>
      <p>${t('I spend my working days studying how to get a wireless signal through a noisy environment. With SecureVault I wanted to ask a different question. How much of my personal information actually needs to travel at all?','工作時，我研究如何在充滿雜訊的環境中，讓無線訊號正確抵達目的地。開發 SecureVault 時，我想的卻是另一個問題。我的個人資料，有多少真的需要離開手機？')}</p>
      <p>${t('AI gives more people the chance to learn and build things. I’m one of them. It also makes convincing scams easier to produce. I wanted a simple tool that would let me keep my own records without handing them over to another online service. I thought other people might want that choice, too.','AI 降低了學習與創作的門檻，我也是受益者之一。但同樣的技術也讓詐騙訊息愈來愈難辨認。我想有個簡單的工具，讓我能自己保管日常資料，不必再把它們交給另一個網路服務。我想，或許也有其他人需要這樣的選擇。')}</p>
      <p>${t('That’s why the Android app works without internet permission. When I need a backup, I choose where to save it. Those two decisions shaped the rest of SecureVault.','所以我讓 Android 版在沒有網路權限的情況下就能運作。需要備份時，我可以自己選擇檔案的位置。SecureVault 的設計就是從這兩個決定開始的。')}</p>
      <h2>${t('From Wi-Fi to quantum information','從 Wi-Fi 到量子資訊')}</h2>
      <p>${t('I studied at National Hsinchu Senior High School, then studied electrical engineering at National Chiao Tung University. During my graduate studies at National Taiwan University’s Graduate Institute of Communication Engineering, I had my first taste of quantum communication.','我就讀新竹中學、國立交通大學電機工程學系，後來到國立臺灣大學電信工程學研究所深造。研究所期間，我第一次接觸到量子通訊。')}</p>
      <p>${t('At the time, jobs in quantum research were hard to come by in Taiwan. I chose a path where I could build a career. For the past ten years I’ve worked at one of the world’s leading IC design companies, designing signal-processing architectures and analyzing signals for Wi-Fi systems.','那時候在臺灣，靠量子研究維生的機會很少。我選了就業機會比較多的通訊領域。這十年來，我在全球領先的 IC 設計公司之一，從事 Wi-Fi 系統的訊號處理架構設計與訊號分析。')}</p>
      <p>${t('But the questions that drew me to quantum mechanics stayed with me. How can a measurement change what we observe? Why do entangled particles defy our everyday intuition? Sometimes I feel that studying the quantum world is as close as I can come to touching the rules God used to design the universe.','但當年吸引我的問題一直都在。為什麼測量這個動作會影響我們觀察到的結果？為什麼糾纏粒子的行為如此違反日常直覺？有時候我覺得，研究量子世界，彷彿能觸碰到上帝設計這個宇宙時所用的規則。')}</p>
      <h2>${t('Making room for a dream','在家庭與夢想之間')}</h2>
      <p>${t('I want to pursue a PhD abroad in quantum computing, quantum information or quantum cryptography. My training is in communications, and I still have plenty of mathematics and physics to learn.','我希望有一天能出國攻讀博士，深入探索量子計算、量子資訊或量子密碼學。我的專業訓練來自通訊工程，還有許多數學與物理基礎需要補足。')}</p>
      <p>${t('I also have a family to look after. Paying for several years of study overseas while supporting my family is more than I can afford today. Building SecureVault in my spare time gives me a way to work towards both goals.','我也有家庭要照顧。要同時負擔家庭開銷和幾年海外求學的費用，現在的我還做不到。利用工作以外的時間開發 SecureVault，是我為了兼顧這兩個目標找到的方法。')}</p>
      <p>${t('If you choose to buy SecureVault, your support helps me keep building the app and save for graduate school. Thank you for being part of that journey.','如果你選擇購買 SecureVault，你的支持能讓我繼續開發，也能幫助我一點一滴累積求學的資源。謝謝你參與這段旅程。')}</p>
      <small>${t('SecureVault is my independent project. The views here are my own.','SecureVault 是我利用業餘時間獨立開發的專案，本站內容僅代表我個人的觀點。')}</small>
    </article>
    <div class="closing">
      <div class="farewell" aria-hidden="true">
        <img class="cat" src="assets/schrodinger.webp" width="1536" height="1024" alt="" loading="lazy">
        <canvas width="800" height="320"></canvas>
      </div>
      <blockquote>“${t('For ten years, I have worked on how information travels.','過去十年，我研究資訊如何傳遞。')}<br><em>${t('Now, I want to understand what information truly is.','接下來，我想探索資訊的本質。')}”</em></blockquote>
      <p>Jordan Lee</p>
      <a class="text-link" href="${section('home')}">${t('Back to SecureVault','回到 SecureVault')} ${icon('arrow')}</a>
    </div>`;
}

export function verification({t,section}) {
  const checks = [
    ['key', t('What happens after a wrong pattern?','輸錯圖形後會等多久？'),
     t('In the model, the first four mistakes have no delay. The fifth adds a 30-second wait. The delay doubles for each further mistake until it reaches one hour. Restarting the app preserves the counter. A correct pattern clears it.','在模型中，前四次輸錯不用等待，第五次要等 30 秒。之後每多錯一次，等待時間就加倍，最長為一小時。重新啟動 App 保留次數，輸入正確圖形才會清除計數。'),
     'Lockout.wait_monotone', t('Another failed attempt can never shorten the wait.','多一次錯誤嘗試，等待時間不會變短。')],
    ['lock', t('Can a vault stay open in the background?','保管庫會一直在背景解鎖嗎？'),
     t('Every setting in the model has a background time limit. Even when the foreground idle timer is off, the background limit is 15 minutes. Once elapsed time reaches the limit, the model stays locked as time advances.','模型中每個設定都有背景時限。即使關閉前景閒置自動鎖定，背景時限仍為 15 分鐘。超過時限後，時間繼續流逝，模型仍維持鎖定。'),
     'BackgroundLock.off_still_locks', t('With idle locking off, 900 seconds away is enough to lock the vault.','關閉閒置鎖定後，離開 900 秒仍會觸發背景鎖定。')],
    ['backup',t('What if a recovery word change is interrupted?','更換復原詞時中斷了怎麼辦？'),
     t('The model breaks the change into steps. It copies and seals the data under the new key, records progress, then replaces the old copies. It considers a stop between any two modeled steps.','模型將更換流程拆成數個步驟，先以新金鑰重新加密並複製資料，記錄進度，再逐一替換舊副本。模型考慮在任兩個步驟之間中斷的情況。'),
     'Rekey.every_stop_is_recoverable',t('Either one key can open every data store, or unlocking with the new words can finish the change.','所有資料庫都能用同一把金鑰開啟，或可在下次使用新復原詞解鎖時完成更換。')],
    ['refresh',t('Could a deleted login reappear?','已刪除的帳號會回來嗎？'),
     t('Imagine you deleted a course login on phone A. Phone B’s backup still contains an older copy and a new shop login. While the deletion record is available, the model gives two different results.',
       '假設你在手機 A 刪掉課程帳號，手機 B 的備份裡還有較舊的課程帳號，並新增了商店帳號。在刪除紀錄仍保留的前提下，模型會得到兩種結果。'),
     'SyncDecision.risk_iff_load_differs',t('The model flags exactly the entries whose visible result differs between a full load and a merge. Here, only the course login needs a warning.',
       '模型列出兩種做法會讓使用者看到不同結果的項目。這個例子裡，只有課程帳號需要警告。')]
  ];
  const example = `<dl class="sync-outcomes">
    <div><dt>${t('Merge','逐筆合併')}</dt><dd>${t('Add the shop login. Keep the course login deleted.','加入商店帳號，保留課程帳號的刪除紀錄。')}</dd></div>
    <div><dt>${t('Load all','整份載入')}</dt><dd>${t('Both logins appear, including the deleted one.','兩筆帳號都會出現，包含已刪除的課程帳號。')}</dd></div>
  </dl>`;
  const more = {
    SyncCommit: t('Sync interruptions','同步中斷'),
    FolderDiff: t('Folder changes','資料夾差異'),
    SessionGate: t('Session checks','工作階段確認'),
    RestoreFlow: t('Vault recovery','保管庫還原'),
    AutofillFlow: t('Autofill','自動填入')
  };
  const index = model => `<details class="theorem-list">
    <summary>${t('Theorem index','定理索引')} · ${models[model].length} ${icon('plus')}</summary>
    <ul>${models[model].map(name=>`<li><code>${name}</code></li>`).join('')}</ul>
  </details>`;
  return `
    <div class="proof-head wrap split">
      <div>
        <div class="eyebrow">${t('Formal verification','形式化驗證')}</div>
        <h1>${t('What can<br>we prove?','我們能證明<br>什麼？')}</h1>
        <p>${t('I turn a question about the app into a mathematical model. Lean checks that each proof follows from the rules I wrote down. Explore four everyday questions and the theorems behind them.','我把使用 App 時會遇到的問題寫成數學模型，讓 Lean 逐步檢查證明是否符合模型的規則。從下面四個日常情境，可以看到每個證明回答了什麼。')}</p>
        <div class="proof-count">${t(`${Object.keys(models).length} models · ${theoremCount} theorems`,`${Object.keys(models).length} 個模型 · ${theoremCount} 條定理`)} · Lean ${android.lean}</div>
      </div>
      <div class="wave-figure" aria-hidden="true"><span>∀</span><span>λ</span><span>∃</span><b>Lean 4</b></div>
    </div>
    <nav class="wrap proof-jumps" aria-label="${t('Lean models','Lean 模型')}">
      ${checks.map(([img,,,ref],i)=>`<a href="#${ref.split('.')[0]}">${icon(img)}${[t('Pattern delays','圖形錯誤等待'),t('Background lock','背景鎖定'),t('Recovery words','更換復原詞'),t('Sync decisions','同步決策')][i]}</a>`).join('')}
    </nav>
    <div class="wrap proofs">${checks.map(([img,title,text,ref,result])=>{
      const model = ref.split('.')[0];
      return `<section id="${model}">
        <div class="proof-icon">${icon(img)}</div>
        <div><h2>${title}</h2><p>${text}</p>${model==='SyncDecision'?example:''}</div>
        <div class="result"><code>${ref}</code><p>${result}</p>${index(model)}</div>
      </section>`;
    }).join('')}
    </div>
    <div class="reading limits">
      <h2>${t('Five more models in the index','索引中的其他五個模型')}</h2>
      ${Object.entries(more).map(([name,label])=>`<details class="theorem-list" id="${name}">
        <summary>${label} · ${models[name].length} ${icon('plus')}</summary>
        <ul>${models[name].map(item=>`<li><code>${item}</code></li>`).join('')}</ul>
      </details>`).join('')}
    </div>
    <div class="reading limits">
      <h2>${t('What the proofs assume','證明的前提與界限')}</h2>
      <p>${t('Before loading a whole backup, Android compares it with the vault again. If loading would undo a change the warning did not list, SecureVault stops the load and asks again at the next check.',
        '整份載入備份前，Android 版會再比對一次。如果載入會撤銷警告中沒列出的變更，SecureVault 就會停止載入，等下次檢查時再詢問。')}</p>
      <p>${t('For a full load with risks, the model requires fresh confirmation if the unlock session, vault revision, backup or warning list changes. We verified the check for additional losses in the app. The other conditions still need separate tests.',
        '整份載入有風險時，模型要求在解鎖工作階段、保管庫版本、備份或警告清單改變後重新確認。我們已核對 App 對新增損失的檢查，其餘條件仍需另行測試。')}</p>
      <p>${t('The sync proof compares saved timestamps. It does not check that both phones agree on the time. It covers platform entries and retained deletion records, excluding folder moves and deletion records that have expired.',
        '同步證明按儲存的時間戳記比較，無法確認兩支手機的時鐘一致。範圍涵蓋平台項目及仍保留的刪除紀錄，資料夾移動和已過期的刪除紀錄都在範圍之外。')}</p>
      <p>${t('The models assume that encryption behaves as specified, saved state survives a restart and completed writes persist. They describe decisions at defined steps. Real hardware can fail during a write, and Android can delay a timer when it suspends an app.','模型假設加密按規格運作、已儲存的狀態在重啟後仍可取得，而且已完成的寫入能持久保存。模型描述的是特定步驟之間的決策。真實硬體可能在寫入途中故障，Android 暫停 App 時，也可能延後計時器執行。')}</p>
      <p>${t('These proofs cover the models. The cryptographic algorithms, the storage format, the device itself and the correspondence between the models and the app code still need separate testing and review. Clipboard and autofill behavior also depend on Android.','這些證明適用於模型。密碼演算法、儲存格式、裝置本身，以及 App 實作是否符合模型，仍需要分別測試與審查。剪貼簿與自動填入的行為也取決於 Android。')}</p>
      <p><small>${t('The index includes helper theorems and worked examples. Each of the four examples highlights one theorem.','索引包含輔助定理和具體範例，四個範例各選一條代表定理說明。')}<br>
        Android ${android.version} · ${t('Source revision','原始碼版本')} <code>${android.commit.slice(0,12)}</code> · ${android.reviewed}</small></p>
      <a class="text-link" href="${section('security')}">${t('Back to security','回到安全設計')} ${icon('arrow')}</a>
    </div>`;
}
