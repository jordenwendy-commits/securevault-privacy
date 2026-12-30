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

官網對應 **SecureVault Android 1.1.0+4**（`pubspec.yaml`），介面查核日期 2026-12-22，政策與手動儲存登入流程查核日期 2026-12-27。逐格填入、欄位建議及多密碼取代流程的中英文教學於 2026-12-30 對照 Android #243（內測 1071）。

| Scope | SecureVault source commit |
| --- | --- |
| Consumer notices, privacy details and manual sign-in instructions (`android.legalCommit`) | `84728ffd2c9984b5b0e34ea3b5ce41f7acb5835e` |
| [Animated logo and Android unlock order](index.html#logo) (`android.logoCommit`) | `500b3c0b32a54c97cdbc9d810c725fe4faf59f43` |
| [Single-field autofill, field suggestions and password replacement](guide.html#autofill-7) and localized labels (`android.uiCommit`) | `0b4c1d7eb8ee74449bb5274b933aa5d79628f42a` |
| Other screen simulations, product descriptions and Lean index (`android.commit`) | `5fc66da68b165495628786c8c0a9d1646ce31183` |

Use each area's full revision to compare updates. Multiple source changes can share one Android version number.

The [four-step animation](index.zh-Hant.html#logo) illustrates everyday unlock with strong biometrics enabled. The green, red and blue paths follow the Android launcher art. The gold chip represents the 256-bit data encryption key (DEK). It is a symbol, not a claim that the DEK stays inside secure hardware.

When reviewing this sequence, check `pattern_lock_service.dart` and `storage_service.dart` for the order of operations. The pattern is entered first. Strong biometrics authorize the outer hardware-backed AES operation in `KeyProtectionBridge.kt`. Only then can `PatternKdf.open` use the pattern to unwrap the DEK. Pattern-only mode skips biometric authorization and that outer wrap. In either mode, v3 uses a separate device HMAC key (`PatternDeviceKey.kt`). Older formats and v2 on devices without that support do not. The four steps represent user input, authorization, outer decryption and inner decryption.

| Area | Website | Android source to review |
| --- | --- | --- |
| Platform list and text size | [Preview](index.html#feature-8), [lesson](guide.html#size) | `vault_list_item.dart`, `settings_service.dart`, `main.dart` |
| Unlock, protection, auto-lock and advanced options | [Preview](index.html#feature-9), [lesson](guide.html#security), [FAQ](index.html#high-security) | `settings_screen.dart`, `sensitive_gate.dart`, `security_defaults.dart`, `dashboard_screen.dart` |
| Encrypted folder sync | [Comparison](compare.html), [sync model](verification.html#SyncDecision) | `folder_sync_service.dart`, `sync_offer_sheet.dart`, `dashboard_screen.dart` |
| Lean 4.15.0 | [Theorem index](verification.html#Lockout) | `formal/SecureVaultFormal.lean` and its nine imports. Four examples are explained in detail. The index lists 154 declarations, including helpers, at the source revision above. |

The [source record](src/source.mjs) lists the model declarations in source order. The counts include helper results and examples. The sync consent rule describes the model. Check the Android implementation separately before promising a fresh prompt if inputs change during a full load.

For the next update, use an Android checkout with all recorded revisions in its Git history. Fetch the revision you want to review and use it in place of `HEAD` below if the checkout is on another commit. The optional checker reads files from Git without switching branches. It compares versions, launcher artwork, localized labels and theorem names. Check the Lean build and review behavior changes separately.

```sh
node src/check-source.mjs ../SecureVault
base=$(node --input-type=module -e "import {android} from './src/source.mjs'; console.log(android.commit)")
git -C ../SecureVault diff --stat "$base" HEAD -- pubspec.yaml lib android formal
ui=$(node --input-type=module -e "import {android} from './src/source.mjs'; console.log(android.uiCommit)")
git -C ../SecureVault diff --stat "$ui" HEAD -- lib android/app/src/main/res
logo=$(node --input-type=module -e "import {android} from './src/source.mjs'; console.log(android.logoCommit)")
git -C ../SecureVault diff --stat "$logo" HEAD -- lib/core lib/services android/app/src/main
```

Update the record and this description together after reviewing the diff. Run the optional checker again against the new revision, then rebuild the site.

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

Both languages use `#browser`, `#cloud`, `#family`, `#file` and `#own-cloud`. These fragments select common password management workflows. A tool can fit several categories. Each table pairs SecureVault features with practical checks for the reader’s setup. With JavaScript disabled all five tables remain readable. Print either language to share all five on separate A4 sheets.

Keep comparisons neutral in the visible copy, page description, links, fragments and print layout. Avoid third-party product names and product-specific claims. Check the Android release when updating SecureVault details in `src/compare.mjs`.

## Android tutorials

The home page and tutorials share the HTML illustrations in `src/screens.mjs` and `assets/screens.css`. Keep the sample entries fictional and recovery words masked. The illustrations use no input fields, clipboard, or authentication APIs.

Turn off **Hints** (操作提示) to compare the phone with the Android UI without the blue highlights. Each step represents a particular scroll position and example state. Android system dialogs, Chrome, the file picker, font fallback and line wrapping vary by device. The backup lesson shows the encrypted `.svbackup` workflow.

To refresh the Android labels, review widget changes and set `android.uiCommit` in [the source record](src/source.mjs). Reference each localized string in `src/screens.mjs` or `src/guide.mjs` with a literal key such as `ui('backupFolderChange')`. The checker extracts only referenced labels from the English and Chinese ARB resources and Android Autofill XML. Review the generated diff, including placeholders, and compare the rendered controls, layout and states with the app before publishing.

```sh
node src/check-source.mjs ../SecureVault --write-labels
git diff -- src/ui-text.mjs
node src/check-source.mjs ../SecureVault
node src/build.mjs
node src/check.mjs
```

Edit the steps in `src/guide.mjs`. The links `#create`, `#password`, `#autofill`, `#backup`, `#reminders`, `#rekey`, [#size](guide.html#size) and [#security](guide.html#security) open a lesson. Adding a step number, as in [#backup-5](guide.html#backup-5), opens that step in either language. The pages also work as a continuous guide with JavaScript disabled.

The course example starts at [multiple passwords](guide.html#password-7) and [encrypted photos](guide.html#password-12). Keep these links in sync with the homepage and comparison pages. Use low-risk examples. The app compresses photos and leaves gallery and cloud originals in place.

## Legal URLs

The original [public root](https://jordenwendy-commits.github.io/securevault-privacy/) includes the full English privacy policy at [#privacy](https://jordenwendy-commits.github.io/securevault-privacy/#privacy). The Traditional Chinese home page includes the corresponding policy. The 13 language files in each of `privacy/` and `terms/` retain their URLs. The **2026-12-27** privacy policy covers the 10-minute window for confirming a login typed in another app or website. The [Autofill guide](guide.html#autofill-5) explains the Android prompt and the separate confirmation in SecureVault. The [2026-12-25 archive](archive/2026-12-25/privacy/en.html) preserves the previous notice in all 13 languages. It introduced the on-device check of Chrome’s autofill mode. SecureVault only reads the on/off response when it is the autofill service. It does not save or transmit the response. The [2026-12-22 privacy archive](archive/2026-12-22/privacy/en.html) preserves the earlier platform icon notice. The [2026-12-21 archive](archive/2026-12-21/privacy/en.html) preserves both documents in all 13 languages, with links back to [2026-12-19](archive/2026-12-19/privacy/en.html) and [2026-12-18](archive/2026-12-18/privacy/en.html). The terms have the same wording, so the live terms pages retain their 2026-12-21 date and links. The consent date alone does not identify the exact text shown in earlier internal builds. Check the source revision as well. The website does not rewrite an earlier acceptance or establish consent at checkout. Check the [refund notice](terms/zh-Hant.html#refunds) and [privacy notice](privacy/zh-Hant.html) separately from the app archive.

To update these pages, compare all 13 pairs with the app’s dated archive and review any differences, including support email, Autofill, purchase information and local rights. Keep the web notice date distinct from the in-app version. Do not overwrite web clarifications with an older app export. Run the source checker against a checkout containing the recorded revisions, then rebuild both home pages and run the site checker. The source check verifies the archive against Android resources. It does not establish legal compliance or check Google Play checkout.

Keep any supporting research on specific products in a separate private record with the plan, platform, date and source. Review any wording that may imply all tools in a category behave alike.

## Fonts and icons

The simulations use assets from the [Flutter font archive](https://storage.googleapis.com/flutter_infra_release/flutter/fonts/3012db47f3130e62f7cc0beabff968a33cbec8d8/fonts.zip).

- Google Material Icons, [Creative Commons Attribution 4.0](assets/MaterialIcons_LICENSE.txt). Selected Flutter icon glyphs were converted to inline SVG paths in [material.mjs](src/material.mjs).
- Roboto, copyright 2011 Google Inc. All Rights Reserved. Regular, Medium and Bold were subset for Latin text and converted to WOFF under the [Apache License 2.0](assets/Roboto_LICENSE.txt).
- Manrope is distributed under the [SIL Open Font License](assets/OFL.txt).

Service marks belong to their respective owners.

Contact [FaradayLab](mailto:securevault.faradaylab@gmail.com).
