import { icon } from './icons.mjs';

// The notebook, door and protected key share one stage for both explanations.
function illustration() {
  return `<svg class="safe-art" viewBox="0 0 720 400" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
    <defs>
      <linearGradient id="steel" x2=".65" y2="1">
        <stop stop-color="#d4f6ff"/><stop offset=".26" stop-color="#6ba8dc"/><stop offset=".55" stop-color="#214a79"/><stop offset=".8" stop-color="#528bbd"/><stop offset="1" stop-color="#1a3b68"/>
      </linearGradient>
      <linearGradient id="marine" x2=".7" y2="1">
        <stop stop-color="#346093"/><stop offset=".5" stop-color="#183762"/><stop offset="1" stop-color="#0b1a35"/>
      </linearGradient>
      <linearGradient id="aqua" x2=".8" y2="1">
        <stop stop-color="#6cf3fa"/><stop offset=".58" stop-color="#26b1eb"/><stop offset="1" stop-color="#0964ac"/>
      </linearGradient>
      <linearGradient id="gold" x2=".25" y2="1">
        <stop stop-color="#fff4b0"/><stop offset=".42" stop-color="#ffdb68"/><stop offset="1" stop-color="#f29b26"/>
      </linearGradient>
      <linearGradient id="palm" x2=".1" y2="1">
        <stop stop-color="#ffd4af"/><stop offset="1" stop-color="#c56842"/>
      </linearGradient>
      <radialGradient id="pool"><stop stop-color="#269df9" stop-opacity=".24"/><stop offset="1" stop-color="#0072fa" stop-opacity="0"/></radialGradient>
      <path id="key-shape" fill-rule="evenodd" d="M-18-10a32 32 0 1 0 0 20h35v13h14v-13h12v8h16V9h10V-2l-8-8ZM-56 0a9 9 0 1 1 18 0 9 9 0 1 1-18 0Z"/>
      <g id="gold-key">
        <use href="#key-shape" y="5" fill="#aa600e" stroke="#ffb733" stroke-width="2"/>
        <use href="#key-shape" fill="url(#gold)" stroke="#fff4b4" stroke-width="2"/>
        <path d="M-14-2H57" fill="none" stroke="#b06b17" stroke-width="4"/>
        <path d="M-14 0H57" fill="none" stroke="#fff39b" stroke-width="2"/>
      </g>
      <g id="dial-arm">
        <rect x="-7" y="-50" width="14" height="56" rx="6" fill="url(#steel)" stroke="#aedff5"/>
        <rect x="-9" y="-53" width="18" height="23" rx="6" fill="url(#marine)" stroke="#9fd3ff" stroke-width="2"/>
      </g>
    </defs>
    <ellipse cx="348" cy="215" rx="364" ry="221" fill="url(#pool)"/>
    <g stroke="#77c7ff" stroke-opacity=".23" fill="none">
      <ellipse cx="347" cy="327" rx="316" ry="49" stroke-dasharray="3 9"/>
      <ellipse cx="347" cy="327" rx="248" ry="34"/>
      <path d="M24 328h670" stroke-opacity=".12"/>
    </g>
    <g class="safe-cloud" opacity="0">
      <path d="M115 244a73 73 0 1 1 9-146C161-14 326 0 343 115a65 65 0 1 1 22 129Z" stroke="#72dafa" stroke-width="3" fill="#185482" fill-opacity=".55"/>
      <path d="M395 191v-51m-22 21 22-22 22 22" stroke="#a0ecff" stroke-width="6" fill="none"/>
      <path d="M433 194h65" stroke="#8acbff" stroke-dasharray="2 10" stroke-width="3"/>
    </g>
    <g class="safe-body" transform="translate(343 203)">
      <ellipse cy="128" rx="166" ry="21" fill="#020612" opacity=".7"/>
      <rect x="-99" y="110" width="43" height="22" rx="6" fill="#192f4c" stroke="#5d90c5"/>
      <rect x="56" y="110" width="43" height="22" rx="6" fill="#192f4c" stroke="#5d90c5"/>
      <rect x="-119" y="-135" width="238" height="252" rx="27" fill="url(#steel)" stroke="#7ab9ec" stroke-width="2"/>
      <rect x="-117" y="-124" width="234" height="245" rx="24" fill="url(#marine)" stroke="#97d9ff" stroke-width="2"/>
      <rect x="-100" y="-106" width="200" height="210" rx="13" fill="#061226" stroke="#071122" stroke-width="6"/>
      <rect x="-85" y="-91" width="170" height="176" rx="8" fill="#0d2444" stroke="#193e66"/>
      <path d="M-96 99l13-14H83l13 14" fill="#244b75"/>
      <path d="M-76-91H76" stroke="#6fdcff" stroke-width="3"/>
      <g class="safe-book" transform="translate(-237 2) rotate(-11)">
        <rect x="-57" y="-77" width="119" height="161" rx="11" fill="#09264b" stroke="#54b5e1" stroke-width="2"/>
        <rect x="-56" y="-74" width="115" height="153" rx="8" fill="#d8ecff"/>
        <path d="M-40 75h94" stroke="#91b4d2" stroke-width="2"/>
        <rect x="-61" y="-83" width="116" height="155" rx="10" fill="url(#aqua)" stroke="#9cf6ff" stroke-width="2"/>
        <path d="M-40-82V71" stroke="#155e97" stroke-opacity=".74" stroke-width="3"/>
        <path d="M-52-50h-14m14 33h-14m14 33h-14m14 33h-14" stroke="#d7f4ff" stroke-width="6"/>
        <rect x="-25" y="-33" width="65" height="41" rx="8" fill="#0b3761"/>
        <path d="M-11-13h37" stroke="#f0faff" stroke-width="7" stroke-dasharray=".1 12"/>
        <path d="M-18 26h51m-51 11h32" stroke="#aeedff" stroke-width="3"/>
      </g>
      <g transform="translate(97 0)">
        <g class="safe-door" transform="matrix(-.31 -.21 0 1 0 0)">
          <rect x="-199" y="-107" width="201" height="214" rx="14" fill="url(#steel)" stroke="#8ac4ef" stroke-width="3"/>
          <rect x="-191" y="-99" width="184" height="197" rx="10" fill="url(#marine)" stroke="#102746" stroke-width="3"/>
          <g transform="translate(-100 0)">
            <circle r="68" fill="#07152b" stroke="url(#steel)" stroke-width="7"/>
            <circle r="59" stroke="#90cfff" stroke-width="5" stroke-dasharray=".5 7.22" fill="url(#marine)"/>
            <g class="safe-dial">
              <use href="#dial-arm"/><use href="#dial-arm" transform="rotate(120)"/><use href="#dial-arm" transform="rotate(240)"/>
              <circle r="22" fill="url(#steel)" stroke="#0b2038" stroke-width="3"/>
              <circle r="15" fill="#122e55"/>
              <path d="M-7 0l5 5L8-6" fill="none" stroke="#68fbc0" stroke-width="4"/>
            </g>
            <rect class="safe-led" x="-15" y="-86" width="30" height="7" rx="3.5" fill="#77ffd2"/>
            <path d="M-15 81H15" stroke="#6f94bb" stroke-width="3"/>
          </g>
        </g>
        <rect x="-6" y="-76" width="16" height="43" rx="5" fill="url(#steel)"/>
        <rect x="-6" y="33" width="16" height="43" rx="5" fill="url(#steel)"/>
      </g>
    </g>
    <g class="safe-hand">
      <path d="M679 242l-37-14-42-23q-12-6-26-1l-16 6q-8 5-1 12l14 4-27 1-29-12q-16-7-20 4-2 7 8 14l42 28q15 9 31 11l51 3 40 13Z" fill="url(#palm)" stroke="#ffcdac" stroke-width="2"/>
      <path d="M599 254l-62-9-29-16q-11-5-14-11m146 14-37-14-48 1q-9 11 6 16l31 3" stroke="#b55f3b" stroke-width="3" fill="none"/>
      <path d="M621 218l-42-1q-16 1-11 13l35 6" fill="#ffcea5"/>
      <path d="M653 225l53 16-15 67-59-18Z" fill="url(#marine)" stroke="#68a3dc" stroke-width="2"/>
      <path d="M654 225l-19 65" stroke="#7eddff" stroke-width="9"/>
      <circle cx="679" cy="285" r="5" fill="#c4dcfe"/>
      <g transform="translate(591 157) rotate(-15)"><use href="#gold-key"/></g>
    </g>
    <g class="safe-phone" opacity="0" transform="translate(560 199)">
      <rect x="-94" y="-159" width="188" height="318" rx="29" fill="#070e20" stroke="url(#steel)" stroke-width="6"/>
      <rect x="-85" y="-149" width="170" height="298" rx="22" fill="url(#marine)"/>
      <circle cy="-136" r="5" fill="#030915"/>
      <path d="M-24 139H24" stroke="#9ac3fa" stroke-width="5"/>
      <g class="safe-wrapped">
        <use href="#gold-key" transform="translate(5 0) scale(.82)"/>
        <g class="safe-pattern"><g id="safe-pattern-lock">
          <rect x="-69" y="-43" width="138" height="86" rx="17" fill="#0a3158" stroke="#67dfff" stroke-width="3"/>
          <path d="M-24-23V0L0 22l24-22v-23" fill="none" stroke="#70deff" stroke-width="5"/>
          ${[-23,0,22].map(y=>`<path d="M-24 ${y}h49" stroke="#c4f5ff" stroke-width="8" stroke-dasharray=".1 23.9"/>`).join('')}
        </g></g>
        <g class="safe-bio"><g id="safe-bio-lock" fill="none" stroke="#7ef9c4" stroke-width="4">
          <rect x="-77" y="-58" width="154" height="116" rx="20" fill="#0c403f" stroke-width="3"/>
          <path d="M-29-10a31 31 0 0 1 60 10q0 12 6 19M-29 2q0 11-6 17m11 9q6-12 6-27a18 18 0 1 1 36 0q0 16 8 26M-12 32q6-14 6-31a6 6 0 1 1 12 0q-1 18 7 32M0 17l-2 14"/>
        </g></g>
      </g>
      <g class="safe-working-key" opacity="0">
        <use href="#gold-key" transform="translate(5 0) scale(.82)"/>
        <use class="safe-peel-pattern" href="#safe-pattern-lock"/>
        <use class="safe-peel-bio" href="#safe-bio-lock"/>
      </g>
    </g>
  </svg>`;
}

export function safeStory(t) {
  const stories = [
    [t('Encrypted backup','加密備份'), [
      [t('Pack your password book','放入密碼簿'),t('Picture your saved logins as a notebook. Your phone puts a copy in a small safe.','把儲存的帳密想成一本密碼簿。備份時，手機把它的副本放進小保險櫃。')],
      [t('Lock it on your phone','先在手機上鎖'),t('SecureVault encrypts the backup before saving it. Your 24 recovery words can recreate the key.','SecureVault 在手機上加密備份。你保管的 24 個復原詞可以重建開鎖的金鑰。')],
      [t('Keep the key separate','備份可以帶走，鑰匙自己留'),t('Even a cloud folder gets only the locked copy. Keep the words offline and a second backup elsewhere in case the file is deleted.','即使把備份交給雲端硬碟，對方拿到的也是鎖好的副本。復原詞請離線分開保存。檔案仍可能被刪除，請在別處另留一份。')]
    ]],
    [t('Everyday access','日常解鎖'), [
      [t('Protect the vault key','把保管庫金鑰鎖好'),t('Your phone derives a key from your pattern to encrypt the vault key. On supported phones, a hardware-backed device key also helps derive it.','手機從你的解鎖圖形衍生出一把金鑰，用來加密保管庫金鑰。支援的手機還會在衍生時加入受硬體保護的裝置金鑰。')],
      [t('Add a biometric lock if you choose','可選的生物辨識保護'),t('With biometrics enabled, Android Keystore adds another lock. Your phone saves the protected copy.','如果開啟生物辨識，Android Keystore 會在外面再加一層鎖。手機保存的是受保護的金鑰副本。')],
      [t('Unlock from the outside in','讀取時，從外往內解鎖'),t('Draw your pattern. If enabled, strong biometrics unlock the outer layer first. The pattern-derived key then opens the inner layer.','先畫圖形。若已開啟生物辨識，通過強式驗證後先解開外層，再用圖形衍生的金鑰解開內層。')],
      [t('Read, then lock','讀完再上鎖'),t('The vault key lets you read your passwords. Locking clears its main copy in memory. The encrypted copy stays on your phone.','保管庫金鑰讓你讀取密碼。上鎖時，App 會清除記憶體中的主要金鑰副本，手機上仍保留加密後的副本。')]
    ]]
  ];
  return `<section id="safe" class="safe-story" aria-labelledby="safe-title">
    <div class="safe-title">
      <div class="eyebrow">${t('How SecureVault works','SecureVault 的運作方式')}</div>
      <h2 id="safe-title">${t('A safe in your pocket','口袋裡的小保險櫃')}</h2>
      <div class="safe-modes" hidden role="group" aria-label="${t('Choose an animation','選擇動畫')}">
        ${stories.map(([title],i)=>`<button type="button" aria-pressed="${!i}" aria-controls="safe-part-${i}">${title}</button>`).join('')}
      </div>
    </div>
    <div class="safe-scene">
      ${illustration()}
      <div class="safe-controls" hidden>
        <button type="button" class="safe-play">
          <span>${icon('play')}${t('Play','播放')}</span>
          <span hidden>${icon('pause')}${t('Pause','暫停')}</span>
          <span hidden>${icon('backup')}${t('Replay','重播')}</span>
        </button>
        <div class="safe-track" aria-hidden="true"><i></i></div>
      </div>
    </div>
    <div class="safe-notes">
      ${stories.map(([title,steps],i)=>`<div id="safe-part-${i}">
        <h3>${title}</h3>
        <ol>${steps.map(([name,desc])=>`<li><strong>${name}</strong><p>${desc}</p></li>`).join('')}</ol>
      </div>`).join('')}
    </div>
  </section>`;
}
