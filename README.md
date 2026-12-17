# SecureVault by FaradayLab

Static English and Traditional Chinese product pages for the SecureVault Android app. GitHub Pages can serve this directory as-is. Fonts, artwork and scripts are local. The site has no analytics, form submissions or external dependencies at runtime.

- [English](index.html) · [繁體中文](index.zh-Hant.html)
- [Inside the SecureVault logo](index.html#logo) · [標誌的故事](index.zh-Hant.html#logo)
- [Compare password managers](compare.html) · [產品比較](compare.zh-Hant.html)
- [Android user guide](guide.html) · [Android 使用教學](guide.zh-Hant.html)
- [Formal verification](verification.html) · [形式化驗證](verification.zh-Hant.html)
- [About Jordan Lee](about.html) · [關於開發者](about.zh-Hant.html)
- [Privacy Policy](privacy/en.html) · [Terms of Service](terms/en.html)

## Editing and checking the website

Use Node.js 18 or newer. Edit the bilingual templates under `src/` and the CSS and JavaScript files under `assets/`. Regenerate all ten pages and commit the output with the templates.

```sh
node src/build.mjs
node src/check.mjs
```

For local testing, serve this directory with `python3 -m http.server 3000 --bind 127.0.0.1`. Check both language choices, the mobile menu, feature previews, the four tutorials, and the direct policy links.

## Logo and key protection

The app icon links to the three layers at `#logo`. The inline SVG in `src/logo.mjs` works without JavaScript. Check the assembled and expanded views in both languages. Keep the optional biometric protection distinct from pattern-only access and keep the details at `#vault-key` consistent with each Android release.

## Product comparisons

The comparison pages support `#google`, `#bitwarden`, `#1password` and `#keepassdx` in both languages. Each fragment opens the matching comparison. All four tables remain readable without JavaScript. Print either page to share all four comparisons, one per A4 sheet. When updating `src/compare.mjs`, check the Android release and the linked product documentation, then update the shared review date and version.

## Android tutorials

The home page and tutorials share the HTML illustrations in `src/screens.mjs` and `assets/screens.css`. Keep the sample entries fictional and recovery words masked. The illustrations use no input fields, clipboard, or authentication APIs.

Edit the steps in `src/guide.mjs`. The links `#create`, `#password`, `#autofill` and `#backup` open a lesson. Adding a step number, as in [#backup-5](guide.html#backup-5), opens that step in either language. The pages also work as a continuous guide with JavaScript disabled.

The course example starts at [multiple passwords](guide.html#password-7) and [encrypted photos](guide.html#password-12). Keep these links in sync with the homepage and comparison pages. Use low-risk examples. The app compresses photos and leaves gallery and cloud originals in place.

## Legal URLs

The original [public root](https://jordenwendy-commits.github.io/securevault-privacy/) includes the full English privacy policy at [#privacy](https://jordenwendy-commits.github.io/securevault-privacy/#privacy). The Traditional Chinese home page includes the corresponding policy. The 13 language files in each of `privacy/` and `terms/` retain their URLs. To update legal copy, refresh those files from the app and run the build command to update both home pages.

Manrope is distributed under the [SIL Open Font License](assets/OFL.txt). The phone illustration uses fictitious sample entries. Service marks belong to their respective owners.

Contact [FaradayLab](mailto:securevault.faradaylab@gmail.com).
