# KisanMitra – JavaScript Migration (Stage 2)

This is a separate JavaScript/JSX migration copy. The original uploaded TypeScript project is unchanged.

## Run
1. Extract this ZIP.
2. Open the extracted `KisanMitra-JS-Migration-Stage1` folder in VS Code.
3. Run `npm install` once.
4. Run `npm run dev` and open the local URL shown by Vite.

## Features implemented in this stage
- React Router navigation and a 404 page
- Farmer login and registration with simple form validation
- Demo farmer/admin accounts
- React Context API for current farmer, registration, login, logout, profile update and crop plans
- LocalStorage persistence using JSON
- Protected profile and crop planner pages
- Farmer profile dashboard and editable details
- Add/delete crop plans
- Crop calendar with search and season filter
- Mandi price table with search and sort (sample values only)
- Government schemes with save/unsave using LocalStorage
- Basic crop advisory form and rule-based sample suggestions
- Weather information explainer page (no live API yet)
- Farm income and expense records with estimated profit/loss summary
- Saved schemes page linked to the schemes catalogue
- Notification centre with unread/read status and automatic updates when a crop plan, expense or saved scheme is added
- Responsive CSS using Grid, Flexbox and media queries

## Demo credentials
- Farmer: `9876543210` / `farmer123`
- Farmer: `9812345678` / `farmer123`
- Admin: `9999999999` / `admin123`

## Important limitations
- This is a teaching/demo application. Authentication is not secure: passwords are stored in browser LocalStorage. Do not use real personal data or real passwords.
- Mandi prices and crop data are sample educational data, not live verified market data.
- Weather is not connected to a live API yet.
- Admin tools and support page still need their full migration. Live weather and live mandi API integration are still pending.
- The original app's API/server features have not been migrated. No TypeScript, TanStack Router, TanStack Start, Zod, React Query, Tailwind, or shadcn/Radix UI is used in the new source.

## Stage 3 additions
- `useMemo` for deriving income, expenses and profit totals from the records array.
- Array `filter`, `map`, `reduce`, and `sort` for farmer-specific records and summaries.
- Controlled form inputs and validation for income/expense records.
- Shared Context API methods so the expense, saved-scheme and notification pages use the same state.
- Notification read/unread state persisted with LocalStorage and JSON.

## Syllabus concepts demonstrated
HTML5, CSS3, responsive design, JavaScript objects/arrays/functions, ES6 imports/exports, React components/props/state, Context API, useState, useEffect, React Router, controlled forms, validation, JSON and LocalStorage.
