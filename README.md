# MaverNote Landing Page

[![Donate with PayPal](https://img.shields.io/badge/Donate-PayPal-00457C?style=for-the-badge&logo=paypal&logoColor=white)](https://paypal.me/tongnamtuanvu)
[![Bank transfer](https://img.shields.io/badge/Donate-Bank%20transfer-F5B700?style=for-the-badge)](#support-the-project)

Standalone copy of the MaverNote marketing page. It includes the page, styles, and referenced images. It builds as a static site and runs independently from the MaverNote application.

## Run locally

Use Node.js 22 or newer. Run these commands from this folder.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Configure app links and build

Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_MAVERNOTE_URL` to the URL of the running MaverNote app so the privacy links reach that deployment. The newsletter and placeholder links are carried over from the source page.

Run `npm run build` to generate the static site in `out/`. For a GitHub Pages project site at `https://USERNAME.github.io/REPO_NAME/`, set `NEXT_PUBLIC_BASE_PATH=/REPO_NAME` before building and publish the contents of `out/`. Leave the base path empty for a root domain.

## Push the source to GitHub

Create an empty GitHub repository. From this folder, commit the source, add your repository URL, and push.

```sh
git add .
git commit -m "Extract MaverNote landing page"
git remote add origin https://github.com/USERNAME/REPO_NAME.git
git push -u origin main
```

## Support the project

MaverNote is open source and 100% free. If it helps you, a donation keeps the servers running and development going.

[![Donate with PayPal](https://img.shields.io/badge/Donate-PayPal-00457C?style=for-the-badge&logo=paypal&logoColor=white)](https://paypal.me/tongnamtuanvu)

To donate by bank transfer, use these details:

| | |
| --- | --- |
| Bank name | ASIA COMMERCIAL JOINT STOCK BANK |
| SWIFT code | ASCBVNVXXXX |
| Account number | 1690578888 |
| Account name | Tong Nam Tuan Vu |

## Authors

MaverNote is created by **Vu Tong** and **Quoc Le**.
