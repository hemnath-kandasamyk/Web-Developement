# Folio — Expense Tracker

A responsive personal finance app built with HTML, CSS, and vanilla JavaScript. Track income and expenses, review your balance, and explore spending patterns. Transaction data is stored in your browser using LocalStorage.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production build with `npm run build`.

## Features

- Dashboard with balance, income, expenses, recent activity, and a six-month money-flow chart.
- Add, edit, and delete transactions with validation and confirmation.
- Search transactions and combine type, category, month, and sorting controls.
- Analytics for spending by category, monthly expense trend, and income versus expenses.
- Responsive navigation and INR currency formatting.
- Browser persistence, with malformed stored records safely excluded and reported.

Data stays in the current browser and is not synced or backed up. Clearing browser storage removes saved transactions.

## Project structure

```text
index.html
src/
  css/style.css
  js/
    analytics.js
    dashboard.js
    filters.js
    main.js
    state.js
    storage.js
    transactions.js
    utils.js
    validation.js
```
