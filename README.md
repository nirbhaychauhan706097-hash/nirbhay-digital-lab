# NIRBHAY / DIGITAL LAB — Multi-page Portfolio

A black, burnt-orange and warm-white personal portfolio built with React, TypeScript, Vite and React Router.

## Pages
- `/` — Home
- `/about` — About and journey
- `/work` — Project archive
- `/work/nirbhays-market` — Nirbhay’s Market case study
- `/work/nirbhay-ai` — Nirbhay AI case study
- `/work/the-unseen-mind` — The Unseen Mind
- `/work/nk-signature-dining` — NK Signature Dining
- `/work/learn2earn-labs` — Learn2Earn Labs
- `/lab` — Current experiments
- `/stack` — Skills and tools
- `/contact` — Contact information placeholder state

## Run on Windows PowerShell
Open this project folder (the folder containing `package.json`) in VS Code, then run:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the localhost URL printed by Vite.

## Production build
```powershell
npm.cmd run build
npm.cmd run preview
```

## Project accuracy and launch notes
- **Nirbhay’s Market** is a personal e-commerce project. Its current source package contains a Node.js/Express/SQLite backend foundation, account/admin groundwork and frontend pages. The storefront is not yet fully integrated with all backend APIs; payment verification and shipping integrations are not production-ready. Do not accept real orders until end-to-end testing and merchant integrations are complete.
- **Nirbhay AI** is a separate personal AI product, not part of Nirbhay’s Market.
- **The Unseen Mind** is a psychology and human-behaviour book project.
- **NK Signature Dining** is a WordPress practice website project.
- **Learn2Earn Labs** is internship-related creative and promotional work.
- BuyHut Store is intentionally excluded because it is not the user's project.
- No invented client metrics, revenue, awards, live customers or completed production claims are used.
- The contact page deliberately does not display a fake email address or fake social URLs. Add verified contact details before publishing.

## Before public deployment
1. Add a real email address and verified social profile URLs to `src/pages/Contact.tsx`.
2. Confirm the current project statuses and add genuine screenshots/deliverables where available.
3. Run `npm.cmd run build` and resolve any local environment errors.
4. Test all routes, mobile navigation, keyboard access and the deployed host's SPA fallback.

## Deployment
- Vercel: import the project repository; `vercel.json` rewrites client-side routes to the app entry point.
- Netlify: publish the Vite `dist` directory; `public/_redirects` provides SPA route fallback.
- Build command: `npm run build`
- Output directory: `dist`

The final ZIP is packaged with `package.json` at the archive root. Extract it and open that extracted folder directly in VS Code; do not `cd` into an additional nested project folder.

## Visible V2 finishing pass
- Home now includes a three-discipline capability section and a current-focus panel.
- Work is now a visual project-card gallery with category filters and project counts.
- Cards include hover motion, visual project symbols, status labels and responsive layouts.
- Motion respects the user's reduced-motion accessibility preference.

## Public contact channels
- Email: nirbhaychauhan706097@gmail.com
- WhatsApp Business: +91 82659 06174
- LinkedIn: https://www.linkedin.com/in/nirbhay-pratap-singh-440530380/
- Instagram: https://www.instagram.com/growthwithnirbhay__/

These are intentionally public links on the portfolio contact page. The WhatsApp link opens a chat with a prefilled greeting; it does not send a message automatically.

## Vercel free deployment (personal portfolio)
1. Create a GitHub repository under your own personal GitHub account.
2. Upload/push the contents of this project folder (the folder containing `package.json`) to the repository root.
3. Sign in at https://vercel.com using GitHub and choose **Add New → Project**.
4. Import this repository. Framework preset: **Vite**; Build command: `npm run build`; Output directory: `dist`; Root directory: `./`.
5. Click **Deploy**. Vercel will provide a public `*.vercel.app` URL with HTTPS.
6. Later, push changes to the connected GitHub repository to trigger redeployment.

Vercel Hobby is free for personal, non-commercial projects and has usage limits. Review current plan terms before using this site as a commercial business/service website.


## Installable app (PWA)

The site can be installed from supported browsers using the **Install App** control.
It uses `public/manifest.webmanifest` for app metadata and icons, and `public/sw.js`
for the offline app shell and runtime asset caching. On iPhone/iPad, open the site
in Safari and use Share → Add to Home Screen. The install control shows these
instructions when the browser does not expose a native install prompt.
