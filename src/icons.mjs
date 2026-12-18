// Inline line icons inherit text color and work even when opened locally.
const shapes = {
  verified: '<path d="m12 2 8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5z"/><path d="m8 11 3 3 5-6"/>',
  type: '<path d="M3 8V5h11v3M8.5 5v14m-3 0h6m2-6v-2H21v2m-3.8-2v8m-2.2 0h4.4"/>',
  palette: '<path d="M20 14c-1.2 1.5-3.3 1.3-5.4 1.1-2-.2-2.9 1.5-2.1 3.1.9 1.8.4 3.5-2.2 3.3C5 21 2 17.2 2 12a10 10 0 0 1 20 0q-.1 1-2 2Z"/><path d="M6 12h.1M8 8h.1m4-2h.1m4 2h.1" stroke-width="2.6"/>',
  trail: '<path d="m5 8 7 9 7-9"/><circle cx="5" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><circle cx="19" cy="6" r="2"/>',
  hidden: '<path d="m3 3 18 18M9 5.5a9 9 0 0 1 3-.5c7 0 10 7 10 7s-.9 2-3 4M6.5 6.5C3.5 8.7 2 12 2 12s3 7 10 7a10 10 0 0 0 5.5-1.5M10 10a3 3 0 0 0 4 4"/>',
  timer: '<circle cx="12" cy="14" r="8"/><path d="M12 10v4m-2-12h4m4 6 2-2"/>',
  blur: '<path stroke-dasharray=".2 4.8" stroke-width="2.9" d="M7 3h11M2 8h21M2 13h21M2 18h21M7 22h11"/>',
  pause: '<circle cx="12" cy="12" r="9.8"/><path d="M9.5 8v8m5-8v8" stroke-width="2.6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5"/>',
  refresh: '<path d="M20 5v5h-5M4 19v-5h5M20 10a8.3 8.3 0 0 0-15-3M4 14a8.3 8.3 0 0 0 15 3"/>',
  photo: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-4-4a1.5 1.5 0 0 0-2 0L5 21"/>',
  camera: '<path d="M9 4h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3z"/><circle cx="12" cy="13" r="4"/>',
  remove: '<path d="M4 6h16M9 6V3h6v3m3 0-1 15H7L6 6m4 4v7m4-7v7"/>',
  tag: '<path d="M3 3h9l9 9a1.6 1.6 0 0 1 0 2l-7 7a1.6 1.6 0 0 1-2 0l-9-9z"/><circle cx="8" cy="8" r="1.45"/>',
  atom: '<ellipse cx="12" cy="12" rx="10.5" ry="4.4" transform="rotate(-45 12 12)"/><ellipse cx="12" cy="12" rx="10.5" ry="4.4" transform="rotate(45 12 12)"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  dice: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 8h.1m4 4h.1m4 4h.1m-8 0h.1m8-8h.1" stroke-width="2.6"/>',
  info: '<circle cx="12" cy="12" r="9.75"/><path d="M12 11v6M12 7h.01"/>',
  file: '<path d="M5 2h9l5 5v15H5zM14 2v6h5"/>',
  more: '<path d="M12 5h.01M12 12h.01M12 19h.01" stroke-width="3.2"/>',
  down: '<path d="M12 4v16m-7-7 7 7 7-7"/>',
  arrow: '<path d="M3.5 12h17m-7-7 7 7-7 7"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  plus: '<path d="M4 12h16M12 4v16"/>',
  play: '<circle cx="12" cy="12" r="9.8"/><path fill="currentColor" stroke="none" d="M9.8 7.7 16.6 12l-6.8 4.3Z"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  globe: '<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.4" ry="10"/><path d="M2 12h20"/>',
  shield: '<path d="M12 2c2.5 2.1 5.4 3 8.4 3.6v6c0 4.6-3.7 8.4-8.4 10.4-4.7-2-8.4-5.8-8.4-10.4v-6C6.6 5 9.5 4.1 12 2Z"/><path d="m8.6 11.9 2.3 2.4 4.9-5"/>',
  lock: '<rect x="4.5" y="10" width="15" height="11.5" rx="2.2"/><path d="M7.5 10V6.5a4.5 4.5 0 1 1 9 0V10m-4.5 4.4V17"/>',
  offline: '<path d="M2 2l20 20M8.3 5a16 16 0 0 1 13.9 3M2 8c.9-.8 1.8-1.4 2.9-1.9M13.5 9a12 12 0 0 1 5.7 2.4m-14.4.1a12 12 0 0 1 3.6-2M8 15a6.6 6.6 0 0 1 5-1.3"/><circle cx="12" cy="19" r="1" fill="currentColor"/>',
  user: '<circle cx="10" cy="7" r="4"/><path d="M2 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2m.2-14 4.2 4.2m0-4.2-4.2 4.2"/>',
  proof: '<path d="M20 9v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10"/><path d="m8 11.5 4 4L22 3"/>',
  search: '<circle cx="10.4" cy="10.4" r="6.9"/><path d="m16 16 5 5"/>',
  gear: '<path d="m10 2-.6 2.3-2 .9-2.3-.9-2 3.6L5 9.6v2.8L3.1 14l2 3.7 2.3-.9 2 .9.6 2.3h4l.6-2.3 2-.9 2.3.9 2-3.7-1.9-1.6V9.6l1.9-1.7-2-3.6-2.3.9-2-.9L14 2Z"/><circle cx="12" cy="11" r="3.2"/>',
  folder: '<path d="M2 19V5a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Zm0-9h20"/>',
  key: '<circle cx="8" cy="15" r="5.2"/><path d="M12 11 21 2m-5 5 3 3m0-6 3 3"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2.2"/><path d="M15 5V4a1.5 1.5 0 0 0-1.5-1.5H4A1.5 1.5 0 0 0 2.5 4v9.5A1.5 1.5 0 0 0 4 15h1"/>',
  backup: '<path d="M4 4v5h5M4 9a8.6 8.6 0 1 1-.5 5M12 7v5l3 2"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  phone: '<rect x="5" y="2" width="14" height="20" rx="2.5"/><path d="M10 18.5h4"/>',
  android: '<path stroke="none" fill="currentColor" fill-rule="evenodd" d="M1 18A11 11 0 0 1 23 18ZM6.3 13a1 1 0 1 0 2 0 1 1 0 1 0-2 0m9.4 0a1 1 0 1 0 2 0 1 1 0 1 0-2 0"/><path d="m5.5 4 2.4 4m10.6-4-2.4 4"/>',
  mail: '<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
  fingerprint: '<path d="M5 6a9 9 0 0 1 15 5m-3 9c1-2 1-5 1-8a6 6 0 1 0-12 0c0 2-.2 4-1 5m-2-4q-.2-2 .4-4m5 11c.4-1 1-4 1-8a2.6 2.6 0 0 1 5.2 0c0 2 .1 6-1.4 10M12 12q0 4-.7 6m9.4-4-.2 2"/>'
};

export function icon(name) {
  if (!shapes[name]) throw Error(name);
  return `<svg class="icon i-${name}" viewBox="0 0 24 24" aria-hidden="true" fill="none"
    stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
}
