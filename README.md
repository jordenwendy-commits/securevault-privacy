# SecureVault by FaradayLab

Static English and Traditional Chinese product pages for the SecureVault Android app. GitHub Pages can serve this directory as-is. Fonts, artwork and scripts are local. The site has no analytics, form submissions or external dependencies at runtime.

- [English](index.html) · [繁體中文](index.zh-Hant.html)
- [Two animated walkthroughs](index.html#safe) · [加密備份與日常解鎖動畫](index.zh-Hant.html#safe)
- [Inside the SecureVault logo](index.html#logo) · [標誌的故事](index.zh-Hant.html#logo)
- [Compare password managers](compare.html) · [產品比較](compare.zh-Hant.html)
- [Android user guide](guide.html) · [Android 使用教學](guide.zh-Hant.html)
- [Formal verification](verification.html) · [形式化驗證](verification.zh-Hant.html)
- [About Jordan Lee](about.html) · [關於開發者](about.zh-Hant.html)
- [Privacy Policy](privacy/en.html) · [Terms of Service](terms/en.html)

## Android source revision

官網對應 **SecureVault Android 1.1.0+4**（`pubspec.yaml`），查核日期 2026-12-18。
App source commit `d2fe01b5a909680f68fff04aa92a213686e6e011`.
Use this full Git revision to compare updates, since multiple source changes can share one Android version number.

| Area | Website | Android source to review |
| --- | --- | --- |
| Platform list and text size | [Preview](index.html#feature-8), [lesson](guide.html#size) | `vault_list_item.dart`, `settings_service.dart`, `main.dart` |
| Unlock, protection, auto-lock and advanced options | [Preview](index.html#feature-9), [lesson](guide.html#security), [FAQ](index.html#high-security) | `settings_screen.dart`, `sensitive_gate.dart`, `security_defaults.dart`, `dashboard_screen.dart` |
| Encrypted folder sync | [Comparison](compare.html), [sync model](verification.html#SyncDecision) | `folder_sync_service.dart`, `sync_offer_sheet.dart`, `dashboard_screen.dart` |
| Lean 4.15.0 | [Theorem index](verification.html#Lockout) | `formal/SecureVaultFormal.lean` and its four imports |

The [source record](src/source.mjs) lists the model declarations in source order. The counts include helper results and examples. The sync consent rule describes the model. Check the Android implementation separately before promising a fresh prompt if inputs change during a full load.

For the next update, use an Android checkout with the reviewed revision in its Git history. Fetch the revision you want to review and use it in place of `HEAD` below if the checkout is on another commit. The optional checker reads files from Git without switching branches. It compares version and theorem names only. Check the Lean build and review behavior changes separately.

```sh
node src/check-source.mjs ../SecureVault
base=$(node --input-type=module -e "import {android} from './src/source.mjs'; console.log(android.commit)")
git -C ../SecureVault diff --stat "$base" HEAD -- pubspec.yaml lib android formal
```

Update the record and this description together after reviewing the diff. Run the optional checker again against the new revision, then rebuild the site. The date in `src/compare.mjs` tracks the last review of the competitor documentation.

## Editing and checking the website

Use Node.js 18 or newer. Edit the bilingual templates under `src/` and the CSS and JavaScript files under `assets/`. Regenerate all ten pages and commit the output with the templates.

```sh
node src/build.mjs
node src/check.mjs
```

For local testing, serve this directory with `python3 -m http.server 3000 --bind 127.0.0.1`. Check both language choices, the mobile menu, feature previews, the eight tutorials, and the direct policy links.

## Logo and key protection

The two scenes at `#safe` illustrate encrypted backup and everyday access. Edit the inline artwork and captions in `src/safe.mjs`. Check pause, replay and the individual steps in `assets/safe.js`. With reduced motion, the step buttons switch between still frames. With JavaScript disabled, both sets of captions remain readable.

The app icon links to the three layers at `#logo`. The inline SVG in `src/logo.mjs` works without JavaScript. Check the assembled and expanded views in both languages. Keep the optional biometric protection distinct from pattern-only access and keep the details at `#vault-key` consistent with each Android release.

## Product comparisons

The comparison pages support `#google`, `#bitwarden`, `#1password`, `#keepassdx` and `#enpass` in both languages. Each fragment opens the matching comparison. All five tables remain readable without JavaScript. Print either page to share all five comparisons, one per A4 sheet. When updating `src/compare.mjs`, check the Android release and the linked product documentation, then update the shared review date and version.

## Android tutorials

The home page and tutorials share the HTML illustrations in `src/screens.mjs` and `assets/screens.css`. Keep the sample entries fictional and recovery words masked. The illustrations use no input fields, clipboard, or authentication APIs.

Edit the steps in `src/guide.mjs`. The links `#create`, `#password`, `#autofill`, `#backup`, `#reminders`, `#rekey`, [#size](guide.html#size) and [#security](guide.html#security) open a lesson. Adding a step number, as in [#backup-5](guide.html#backup-5), opens that step in either language. The pages also work as a continuous guide with JavaScript disabled.

The course example starts at [multiple passwords](guide.html#password-7) and [encrypted photos](guide.html#password-12). Keep these links in sync with the homepage and comparison pages. Use low-risk examples. The app compresses photos and leaves gallery and cloud originals in place.

## Legal URLs

The original [public root](https://jordenwendy-commits.github.io/securevault-privacy/) includes the full English privacy policy at [#privacy](https://jordenwendy-commits.github.io/securevault-privacy/#privacy). The Traditional Chinese home page includes the corresponding policy. The 13 language files in each of `privacy/` and `terms/` retain their URLs. To update legal copy, refresh those files from the app and run the build command to update both home pages.

Manrope is distributed under the [SIL Open Font License](assets/OFL.txt). The phone illustration uses fictitious sample entries. Service marks belong to their respective owners.

Contact [FaradayLab](mailto:securevault.faradaylab@gmail.com).
