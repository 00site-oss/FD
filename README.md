# FlyDollar — React SPA + Tailwind CSS

A complete standalone front-end demo recreated from the supplied desktop and mobile references. React 19, TypeScript, Vite 8 and Tailwind CSS 4. No server, credentials or external image assets required.

## Run
Use Node.js 22.12+ (or Bun).

```sh
npm install
npm run dev
```

## Build and preview
```sh
npm run build
npm run preview
```
Deploy the resulting `dist/` directory to a static host. The app uses no server-side rendering or page router. The relative asset base supports hosting in a subdirectory.

## Demo behavior
Navigation selects sections; Earn and Offers scroll to task cards. Task cards, cash out, footer links and support open informational dialogs. The login and registration forms validate required fields but do not create accounts or save or transmit entered data. Everything resets on refresh.

## Customize
`src/FlyDollar.tsx` contains page text and interactions. `src/styles.css` contains Tailwind and the burgundy/gold design. `public/favicon.svg` is a simplified mark inspired by the reference, not an original brand asset. Replace bracketed announcement, payout methods, minimum payout, stats, payout time and eligibility text with approved values before launch. Policy dialogs are placeholders, not legal policies. Real accounts, task providers and payouts are intentionally not connected.
