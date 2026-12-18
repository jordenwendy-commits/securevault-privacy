// These three paths trace the green, red and blue bands of the Android launcher icon.
const bands = {
  pattern: `<path d="M108 315l76 45q13 8 26 0l85-50q12-7 0-14l-33-19-2-29 57 33q9 5 9 14v18q0 9-9 14l-89 53 20 11q9 6 18 0l75-43q9-5 9-15v-57q0-9-9-14l-18-11h-23v-25h25l34 20q10 6 10 19v86q0 13-12 20l-86 51q-15 9-30 0l-120-70q-13-8-13-23Z"/>
    <path stroke-width="1.75" opacity=".73" d="M151 355l90 52h17l34-20 4-14 44-24m-27 40 8-12 31-19 6-14v-61M211 383l-9-6 63-37 4-8 43-25v-16l-38-22"/>
    <path stroke-width="7" d="M298 238h22m-58 60v13m13-11v4"/>`,
  biometric: `<path d="M250 268l-57-33q-9-5-9-15v-16q0-9 9-14l111-66q12-7 24 0l64 38q12 7 12 21v146q0 14-12 21l-7 5v-90q0-12-11-18l-75-44q-9-5-17 0v9h-20v-12q0-6 6-10l15-8q10-5 19 0l68 40v-29q0-9-8-14l-44-25q-10-6-21 0l-82 49q-11 7 0 14l32 19Z"/>
    <path stroke-width="1.75" opacity=".73" d="M240 252l-39-23v-27l36-21 6-14m20-1 41-24h18l47 27 15 15v29l9 10m-46-76 25 14m-96 49v-12l16-9 89 52 14 17v54"/>
    <path stroke-width="7" d="M249 212v-10m-12 10v-4"/>`,
  hardware: `<path d="M286 98l-134 79q-10 6-10 17v77q0 10 10 16l48 28q10 6 20 0l7-4v-11h23v14q0 6-6 10l-24 14q-12 7-25 0l-74-43q-13-8-13-23v-89q0-14 13-22l119-72q16-9 31 0Z"/>
    <path stroke-width="1.75" opacity=".73" d="M118 226v-43l7-11 50-31m-43 93v-46l6-10 65-38 5-19 36-17M111 247l15 13v16l7 11 42 24m-39-54v14l6 12 44 26 6 17h21l24-14v-9"/>
    <path stroke-width="7" d="M212 262h-16m16 12h-16m16 12h-16"/>`
};

const order = ['pattern', 'biometric', 'hardware', 'dek'];

// Symbols on the three glass plates. The chip itself forms the fourth plane.
const symbols = {
  pattern: `<g stroke-width="4.5">
    <path class="stroke" pathLength="1" d="M-32 30V-30L32 30V0"/>
    ${[-30,0,30].map(y=>[-32,0,32].map(x=>
      `<circle cx="${x}" cy="${y}" r="5.4" fill="${x===0 && y!==0 || x===32 && y===-30 ? '#0d2732':'currentColor'}" stroke-width="2.4"/>`
    ).join('')).join('')}
  </g>`,
  biometric: `<g stroke-width="3.7">
    <path d="M-20-32Q0-44 20-32M-32-14C-17-40 23-35 32-8M-37 8c-1-35 49-47 62-14 6 14 0 19 13 26M-32 20c9-14-1-31 22-39C5-25 20-11 19 2q0 22 12 26M-24 27C-12 12-25-6-6-11 4-14 11-6 11 4q0 21 12 29M-16 33C-3 17-15-3 0-3c7 0-4 17 13 39M-6 35Q1 18 0 6M2 30l3 8"/>
    <path class="scan" d="M-48 0h96" stroke-width="2.4" stroke="#ffede9"/>
  </g>`,
  hardware: `<g stroke-width="5" transform="rotate(-34)">
    <path d="M-4-6a20 20 0 1 0 0 12h20v10h10V6h9v6h10V-6Z"/>
    <circle cx="-29" r="4" stroke-width="3.6"/>
    <path d="M2 0h40" stroke-width="1.6"/>
  </g>`
};

function chip() {
  const contacts = Array.from({length:13},(_,i)=>`<path d="M${i*13-78} 0v17"/>`).join('');
  return `<g class="chip">
    <g stroke="currentColor" stroke-width="6">
      <g transform="translate(0 53)">${contacts}</g>
      <g transform="translate(0 -53) scale(1 -1)">${contacts}</g>
      ${[-1,1].map(sign=>`<g transform="scale(${sign} 1)">
        <path d="M95-40h18M95-27h18M95-14h18M95-1h18M95 12h18M95 25h18M95 38h18"/>
      </g>`).join('')}
    </g>
    <rect x="-96" y="-48" width="192" height="109" rx="16" fill="#301c0c" stroke="#da8438" stroke-width="3"/>
    <rect x="-96" y="-55" width="192" height="109" rx="16" fill="url(#core-metal)" stroke="#ffeab6" stroke-width="2.5"/>
    <rect x="-88" y="-47" width="176" height="93" rx="10" fill="#251c1a" stroke="#60320d" stroke-width="3"/>
    <circle cx="-74" cy="-33" r="3.4" fill="#ffcf7c"/>
    <path d="M64 36h7l6-6" stroke="currentColor" stroke-width="2"/>
    <g text-anchor="middle" fill="currentColor" font-weight="800">
      <text class="chip-title" y="5" letter-spacing="4" font-size="43">DEK</text>
      <text class="chip-algorithm" y="33" font-size="22" letter-spacing="2">AES-256</text>
    </g>
  </g>`;
}

function circuits() {
  return `<g id="die-board">
    <path id="die-edge" d="M-19-192q19-11 38 0l150 86q17 10 17 29V77q0 19-17 29L19 192q-19 11-38 0l-150-86q-17-10-17-29V-77q0-19 17-29Z"/>
    <use href="#die-edge" transform="scale(.96)" fill="currentColor" fill-opacity=".04" stroke="currentColor" stroke-width="1.2" opacity=".7"/>
    <use href="#die-edge" transform="scale(.91)" stroke="currentColor" opacity=".33" stroke-width="1.5"/>
    <g stroke="currentColor">
      ${[0,180].map(angle=>`<g transform="rotate(${angle})">
        <path stroke-width="1.9" opacity=".55" d="M85-6h32l23-23v-66M88-19h18l22-22v-25M89 19h44l25 25v28M88 31h29l32 32v26M130 5h17l13-13v-60M0 83v51l15 15h12M-45 66v40l32 32v17M21 69v44l20 20h19M61 61v39l20 20M-62 70v40l17 17v22"/>
        <path stroke-width="3.4" opacity=".82" d="M88 6h32l32-32v-53M95 44h14l24 24v26l-14 13M-32 104v-17m-1 25 13 13M11 102v28l12 11h17"/>
        <g fill="currentColor">
          <circle cx="128" cy="-66" r="3.5"/><circle cx="140" cy="-95" r="3.5"/>
          <circle cx="119" cy="107" r="4"/><circle cx="81" cy="120" r="3.8"/>
          <circle cx="-45" cy="149" r="3.6"/><circle cx="160" cy="-68" r="3"/>
        </g>
      </g>`).join('')}
    </g>
  </g>`;
}

const height = i => (i - 1.5)*142;

function layer(name,i) {
  const core = name === 'dek';
  const lift = height(i);
  return `<g class="layer ${name}" transform="translate(0 ${lift})">
    <g class="slide" style="--home:${-lift}px">
      <g class="surface" transform="matrix(.99 -.074 .18 .4 0 0)" stroke="currentColor">
        <use href="#die-edge" x="-5" y="31" stroke-opacity=".6" fill="#060f1c" stroke-width="3"/>
        <use href="#die-edge" x="-3" y="18" opacity=".36" stroke-width="3"/>
        <use href="#die-edge" stroke-width="15" filter="url(#die-glow)" opacity=".3"/>
        <use href="#die-edge" fill="url(#die-glass)" stroke-width="2.8"/>
        <use href="#die-board" fill="none" stroke="none"/>
        <path stroke-width="5" d="M-186 28v49q0 19 17 29l28 16M186-36v-41q0-19-17-29l-28-16M-29 186l10 6q19 11 38 0l13-8"/>
      </g>${core ? '' : `
      <g class="circuit-band" stroke="currentColor" stroke-width="6">
        <use href="#band-${name}" stroke-width="13" opacity=".7" filter="url(#die-glow)"/>
        <use href="#band-${name}"/>
      </g>
      <g class="symbol" transform="matrix(1 -.075 .16 .88 0 0)" stroke="currentColor">
        <path d="M-22-58h44L72-27v54L22 58h-44L-72 27v-54Z" fill="#091323" stroke-width="2" stroke-opacity=".65"/>
        <path d="M-32-45l-31 19v24M32 45l31-19V2" opacity=".8" stroke-width="2.5"/>
        <g class="glyph">${symbols[name]}</g>
      </g>`}
    </g>
    <g class="pointer" transform="translate(-248 3)">
      <path d="M22 0h44" stroke="currentColor" opacity=".72"/>
      <circle cx="66" r="3.5" fill="currentColor"/>
      <circle r="21" stroke="currentColor" stroke-opacity=".6" fill="#081422"/>
      <text y="6" fill="currentColor" font-size="18" font-weight="750" text-anchor="middle">0${i+1}</text>
    </g>
  </g>`;
}

function artwork() {
  return `<svg id="logo-art" viewBox="0 0 536 618" aria-hidden="true" fill="none" stroke-linejoin="round" stroke-linecap="round">
    <defs>
      <linearGradient id="die-glass" x1=".2" y1="0" x2=".7" y2="1">
        <stop stop-color="#24405c"/><stop offset=".52" stop-color="#0b192a"/><stop offset="1" stop-color="#0c1420"/>
      </linearGradient>
      <linearGradient id="core-metal" x2="1" y2=".4">
        <stop stop-color="#d88c35"/><stop offset=".36" stop-color="#ffebba"/><stop offset=".55" stop-color="#bd722b"/><stop offset="1" stop-color="#ffcf79"/>
      </linearGradient>
      <filter id="die-glow" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB">
        <feGaussianBlur stdDeviation="6"/>
      </filter>
      ${circuits()}
      ${Object.entries(bands).map(([key,paths])=>`<g id="band-${key}" transform="translate(-256 -256)">${paths}</g>`).join('')}
    </defs>
    <g transform="translate(282 302)">
      <path class="guides" d="M-185-188v414M185-220v414M35-140v416" stroke="#92bcda" stroke-dasharray="3 7" opacity=".48"/>
      ${order.map(layer).reverse().join('\n      ')}
      <g class="dek foreground" transform="translate(0 ${height(3)})">
        <g class="slide" style="--home:${-height(3)}px">${chip()}</g>
      </g>
    </g>
  </svg>`;
}

export function logoStory(t) {
  const steps = [
    [t('Draw your pattern', '畫出解鎖圖形'),
      t('Draw your pattern first. SecureVault checks it only after the outer lock opens.',
        '先畫圖形。等外層的鎖打開，SecureVault 才能驗證圖形是否正確。')],
    [t('Authorize with a fingerprint', '用指紋授權'),
      t('Android uses strong biometrics, such as your fingerprint, to authorize one use of a hardware-backed key.',
        '通過指紋等強式生物辨識後，Android 會授權 App 使用一次硬體金鑰。')],
    [t('Open the outer lock', '硬體金鑰解開外層'),
      t('Android Keystore uses that key to remove the outer encryption. The vault key inside is still encrypted.',
        'Android Keystore 用這把金鑰解開外層。裡面的保管庫金鑰仍受圖形保護。')],
    [t('Unlock the core · DEK', '解開核心金鑰 DEK'),
      t('Your phone derives a key (KEK) from the pattern to unlock the data encryption key (DEK). The DEK decrypts your passwords and photos.',
        '圖形衍生的金鑰（KEK）解開內層，取出資料加密金鑰（DEK），用來解密密碼和照片。')]
  ];
  return `<section id="logo" class="wrap logo-story" aria-labelledby="logo-title">
      <div class="logo-intro">
        <div class="eyebrow">${t('Behind the logo','標誌的故事')}</div>
        <h2 id="logo-title">${t('One S, four steps','一個 S，四步解鎖')}</h2>
        <p>${t('Three circuit traces form the S. The chip at its center represents your AES-256 vault key. Here’s how you reach it with biometrics on.',
          '三條電路交織成 S，中央的晶片象徵保管庫的 AES-256 金鑰。開啟生物辨識後，從畫圖形到讀取資料，會經過這四步。')}</p>
      </div>
      <div class="logo-figure">
        ${artwork()}
        <div class="logo-controls" hidden>
          <button class="logo-play" type="button" aria-controls="logo-art">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><path class="start" d="M6 4v16l14-8z"/><path class="stop" d="M5 5h14v14H5z"/></svg>
            <span class="start">${t('Play unlock','播放解鎖')}</span><span class="stop">${t('Stop','停止播放')}</span>
          </button>
          <button class="logo-toggle" type="button" aria-controls="logo-art">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8"><path d="m2 7 10-5 10 5-10 5M2 12l10 5 10-5M2 17l10 5 10-5"/></svg>
            <span class="assemble">${t('Assemble logo','組合標誌')}</span>
            <span class="separate" hidden>${t('Show layers','展開四層')}</span>
          </button>
        </div>
      </div>
      <div class="logo-copy">
        <ol class="logo-layers">
          ${steps.map(([title, body], i) => `<li class="${order[i]}">
            <span aria-hidden="true">0${i+1}</span>
            <div><h3>${title}</h3><p>${body}</p></div>
          </li>`).join('\n          ')}
        </ol>
        <p class="logo-note">${t('Pattern-only mode skips steps 2 and 3. In either mode, a separate hardware-backed device key can help derive the inner key on supported phones.',
          '只用圖形時會略過第 2、3 步。無論是否開啟生物辨識，支援的手機都能用另一把受硬體保護的裝置金鑰，協助衍生內層金鑰。')} <a href="#vault-key">${t('How it works','金鑰保護原理')}</a></p>
      </div>
    </section>`;
}
