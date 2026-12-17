# SecureVault by FaradayLab

Static English and Traditional Chinese product pages for the SecureVault Android app. GitHub Pages can serve this directory as-is. Fonts, artwork and scripts are local. The site has no analytics, form submissions or external dependencies at runtime.

- [English](index.html) · [繁體中文](index.zh-Hant.html)
- [Formal verification](verification.html) · [形式化驗證](verification.zh-Hant.html)
- [About Jordan Lee](about.html) · [關於開發者](about.zh-Hant.html)
- [Privacy Policy](privacy/en.html) · [Terms of Service](terms/en.html)

## Editing and checking the website

Use Node.js 18 or newer. Edit the bilingual templates under `src/` and the CSS and JavaScript files under `assets/`. Regenerate all six pages and commit the output with the templates.

```sh
node src/build.mjs
node src/check.mjs
```

For local testing, serve this directory with `python3 -m http.server 3000 --bind 127.0.0.1`. Check both language choices, the mobile menu, feature previews, and the direct policy links.

## Legal URLs

The original [public root](https://jordenwendy-commits.github.io/securevault-privacy/) includes the full English privacy policy at [#privacy](https://jordenwendy-commits.github.io/securevault-privacy/#privacy). The Traditional Chinese home page includes the corresponding policy. The 13 language files in each of `privacy/` and `terms/` retain their URLs. To update legal copy, refresh those files from the app and run the build command to update both home pages.

Manrope is distributed under the [SIL Open Font License](assets/OFL.txt). The phone illustration uses fictitious sample entries. Service marks belong to their respective owners.

Contact [FaradayLab](mailto:securevault.faradaylab@gmail.com).
