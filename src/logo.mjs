// Each trace follows one of the three interlocking bands on the app icon.
// A layer shows the whole mark in its own colour. Joining the layers keeps
// only the matching band on each, so no extra image or canvas is needed.
const bands = {
  gate: `<path d="M108 315l76 45q13 8 26 0l85-50q12-7 0-14l-33-19-2-29 57 33q9 5 9 14v18q0 9-9 14l-89 53 20 11q9 6 18 0l75-43q9-5 9-15v-57q0-9-9-14l-18-11h-23v-25h25l34 20q10 6 10 19v86q0 13-12 20l-86 51q-15 9-30 0l-120-70q-13-8-13-23Z"/>
    <path stroke-width="1.75" opacity=".73" d="M151 355l90 52h17l34-20 4-14 44-24m-27 40 8-12 31-19 6-14v-61M211 383l-9-6 63-37 4-8 43-25v-16l-38-22"/>
    <path stroke-width="7" d="M298 238h22m-58 60v13m13-11v4"/>`,
  shield: `<path d="M250 268l-57-33q-9-5-9-15v-16q0-9 9-14l111-66q12-7 24 0l64 38q12 7 12 21v146q0 14-12 21l-7 5v-90q0-12-11-18l-75-44q-9-5-17 0v9h-20v-12q0-6 6-10l15-8q10-5 19 0l68 40v-29q0-9-8-14l-44-25q-10-6-21 0l-82 49q-11 7 0 14l32 19Z"/>
    <path stroke-width="1.75" opacity=".73" d="M240 252l-39-23v-27l36-21 6-14m20-1 41-24h18l47 27 15 15v29l9 10m-46-76 25 14m-96 49v-12l16-9 89 52 14 17v54"/>
    <path stroke-width="7" d="M249 212v-10m-12 10v-4"/>`,
  core: `<path d="M286 98l-134 79q-10 6-10 17v77q0 10 10 16l48 28q10 6 20 0l7-4v-11h23v14q0 6-6 10l-24 14q-12 7-25 0l-74-43q-13-8-13-23v-89q0-14 13-22l119-72q16-9 31 0Z"/>
    <path stroke-width="1.75" opacity=".73" d="M118 226v-43l7-11 50-31m-43 93v-46l6-10 65-38 5-19 36-17M111 247l15 13v16l7 11 42 24m-39-54v14l6 12 44 26 6 17h21l24-14v-9"/>
    <path stroke-width="7" d="M212 262h-16m16 12h-16m16 12h-16"/>`
};

function artwork() {
  const parts = Object.keys(bands);
  return `<svg id="logo-art" viewBox="0 0 540 560" aria-hidden="true" fill="none" stroke-linejoin="round" stroke-linecap="round">
    <defs>
      <linearGradient id="glass" x2=".25" y2="1">
        <stop stop-color="#1a3044"/><stop offset="1" stop-color="#050c19"/>
      </linearGradient>
      <filter id="bloom" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="6"/>
      </filter>
      <path id="plate" d="M239 58q17-10 34 0l143 83q17 10 17 29v172q0 19-17 29l-143 83q-17 10-34 0L96 371q-17-10-17-29V170q0-19 17-29Z"/>
      ${parts.map(part => `<g id="trace-${part}">${bands[part]}</g>`).join('\n      ')}
    </defs>
    <g transform="translate(285 280)">
      <path class="guides" d="M-186-177v294M186-117v294M-34-39v298" stroke="#7eabc4" stroke-dasharray="3 7" opacity=".4"/>
      ${parts.map((part, i) => `<g class="layer ${part}">
        <g class="plane">
          <g transform="translate(-256 -256)">
            <g class="housing" stroke="currentColor">
              <use href="#plate" y="18" fill="#030913" stroke-opacity=".35" stroke-width="2"/>
              <use href="#plate" y="8" stroke-opacity=".25" stroke-width="7" filter="url(#bloom)"/>
              <use href="#plate" fill="url(#glass)" stroke-width="2.5" stroke-opacity=".8"/>
              <use href="#plate" fill="currentColor" fill-opacity=".05" stroke-width="9" stroke-opacity=".08"/>
              <path d="M79 200v-30q0-19 17-29l19-11m269 259 32-18q17-10 17-29v-22M210 437l29 17q17 10 34 0l29-17" stroke-width="4"/>
              <path d="M217 215h78v82h-78z" fill="#060e1c" stroke-opacity=".45" stroke-width="2"/>
            </g>
            ${parts.map(name => `<g class="${part===name?'band':'band companion'}" stroke="currentColor" stroke-width="6">
              <use href="#trace-${name}" stroke-width="12" filter="url(#bloom)" opacity=".67"/>
              <use href="#trace-${name}"/>
            </g>`).join('\n            ')}
          </g>
        </g>
        <g class="pointer" transform="translate(-241 ${(i - 1)*148})">
          <path d="M23 0h45" stroke="currentColor" opacity=".7"/>
          <circle cx="68" r="3.5" fill="currentColor"/>
          <circle r="21" stroke="currentColor" stroke-opacity=".45" fill="#081422"/>
          <text y="6" fill="currentColor" font-size="18" font-weight="700" text-anchor="middle">0${i+1}</text>
        </g>
      </g>`).reverse().join('\n      ')}
    </g>
  </svg>`;
}

export function logoStory(t) {
  const layers = [
    ['gate', t('Outer layer · Unlocking', '外層 · 解鎖驗證'),
      t('For everyday access, draw your pattern. On supported phones you can also require a strong biometric check each time you unlock.',
        '平常用你設定的圖形解鎖。在支援的手機上，你也可以設定每次解鎖都要再通過 Android 的強式生物辨識。')],
    ['shield', t('Shield · Protecting the key', '中層 · 保護金鑰'),
      t('Your phone derives a key from your pattern and, where supported, a hardware-backed device key. It uses this key to encrypt the vault key. With biometrics enabled, a separate Android Keystore key adds a second layer of encryption.',
        '手機從圖形衍生出一把金鑰，用來加密保管庫金鑰。支援的手機會在衍生時加入受硬體保護的裝置金鑰。開啟生物辨識後，Android Keystore 會用另一把金鑰再加密一層。')],
    ['core', t('Core · Encrypting your data', '內核 · 加密資料'),
      t('The vault key encrypts passwords, photos and backups with AES-256-GCM. When the vault locks, SecureVault overwrites its main copy of the key in memory.',
        'SecureVault 用保管庫金鑰以 AES-256-GCM 加密密碼、照片和備份。上鎖時，App 會將記憶體中這把金鑰的主要副本覆寫為零。')]
  ];
  return `<section id="logo" class="wrap logo-story" aria-labelledby="logo-title">
      <div class="logo-intro">
        <div class="eyebrow">${t('Behind the logo','標誌的故事')}</div>
        <h2 id="logo-title">${t('One S, three layers','一個 S，三層保護')}</h2>
        <p>${t('I drew the S in SecureVault with three interlocking circuit traces. Each color represents one layer of protection, from unlocking the vault to reading a password.',
          '我把三條電路交織成 SecureVault 的 S。從畫下解鎖圖形到讀出一組密碼，每種顏色都代表一層保護。')}</p>
      </div>
      <div class="logo-figure">
        ${artwork()}
        <button class="logo-toggle" type="button" hidden aria-controls="logo-art">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8"><path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/></svg>
          <span class="assemble">${t('Assemble the logo','組合成標誌')}</span>
          <span class="separate" hidden>${t('Separate the layers','展開三層')}</span>
        </button>
      </div>
      <ol class="logo-layers">
        ${layers.map(([part, title, body], i) => `<li class="${part}">
          <span aria-hidden="true">0${i+1}</span>
          <div><h3>${title}</h3><p>${body}</p></div>
        </li>`).join('\n        ')}
      </ol>
    </section>`;
}
