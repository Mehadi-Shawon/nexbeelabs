# NexbeeLabs Website

Digital engineering agency website — React + Vite, fully responsive.

## Project Structure

```
src/
├── App.jsx                  # Root: routing + layout shell
├── main.jsx                 # React entry point
│
├── pages/
│   ├── HomePage.jsx
│   ├── ServicesPage.jsx
│   ├── WorkPage.jsx
│   ├── AboutPage.jsx
│   └── ContactPage.jsx
│
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── MobileMenu.jsx
│   └── UI.jsx               # Shared: Icon, LimeBtn, RevealDiv, Badge…
│
├── hooks/
│   └── index.js             # useCursor, useReveal, useCountUp, useTypewriter
│
└── styles/
    ├── global.css           # All CSS + responsive breakpoints
    └── tokens.js            # Design tokens (colors)
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Setup Formspree

In `src/pages/ContactPage.jsx`, replace `YOUR_FORM_ID` with your Formspree ID:

```js
const FORMSPREE_ID = "YOUR_FORM_ID";
```

Get yours free at [formspree.io](https://formspree.io).

## Build

```bash
npm run build
```

## Deploy to Vercel

Push to GitHub → connect at [vercel.com](https://vercel.com) → auto-deploys on every push.
