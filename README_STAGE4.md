# KisanMitra – Stage 4: REST API Integration

## What's new
- Live current weather lookup using the Open-Meteo Geocoding API and Forecast API.
- City search, loading state, error messages, retry button and empty-city handling.
- Existing farmer features and LocalStorage data are retained from Stage 3.
- Weather UI uses React `useState`, `useEffect`, `fetch()`, `async/await`, JSON response handling and CSS.

## Run
1. Extract this ZIP into a new folder. Keep Stage 3 as a backup.
2. Open the folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite and visit the Weather page.

## Test
- Search for `Ludhiana`, `Delhi`, or another city.
- While the request is running, the loading message should appear.
- If the network is unavailable or the city cannot be found, an error and Try again button should appear.
- Try an invalid city name to test the error state.

## API details
- Geocoding: https://geocoding-api.open-meteo.com/v1/search
- Current weather: https://api.open-meteo.com/v1/forecast
- No API key is required for this educational demonstration. Internet access is required.
- Mandi prices remain clearly labelled sample data; they have not been converted into live prices because an official, reliable source and access method must be selected before showing market quotations as live.

## Syllabus concepts demonstrated
- React components, JSX, `useState`, `useEffect`
- JavaScript functions, objects, conditional rendering, event handling
- `fetch()`, Promises, `async/await`, JSON, `try/catch/finally`
- Controlled form and form submission
- CSS Grid, Flexbox and media queries

## Important
This is a student demonstration, not a farm decision or emergency service. Verify forecasts and agricultural decisions with official local sources. Do not store API secrets in frontend code.
