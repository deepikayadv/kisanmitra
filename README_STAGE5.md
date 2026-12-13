# KisanMitra – Stage 5: Jest and React Testing Library

This stage adds beginner-friendly automated tests. Existing app pages, design and features are retained.

## Run the application
1. Open this project folder in VS Code.
2. Run `npm install` (first time, or after package changes).
3. Run `npm run dev` to open the website in your browser.

## Run the tests
Open a second VS Code terminal in the same folder and run:

```bash
npm test
```

To keep Jest running and re-run tests when files change:

```bash
npm run test:watch
```

## Tests included
- `src/__tests__/Home.test.jsx`: checks the home page heading and services section.
- `src/__tests__/Login.test.jsx`: checks the farmer login heading, login button and demo account text.
- `src/__tests__/Planner.test.jsx`: checks the crop planner heading, area field, save button and initial empty state.

## Important concepts
- **Jest** runs the tests and reports whether they pass or fail.
- **React Testing Library** renders React components and lets tests find visible content as a user would.
- `render()` displays a component for the test.
- `screen.getByRole()` and `screen.getByText()` find elements on the rendered page.
- `expect(...).toBeInTheDocument()` checks that an element is present.
- `MemoryRouter` supplies routing context to components that use React Router without opening a real browser route.
- `FarmerProvider` supplies the Context API values required by the login and planner pages.
- `jest-environment-jsdom` provides a browser-like DOM for tests.
- Babel transforms JSX so Jest can execute the test files.

## Expected result
Jest should report 3 test suites passed and 3 tests passed. If a test fails, read the failing test name and error message; it usually points to the page or expected text that needs attention.

## Syllabus connection
This stage demonstrates component testing with Jest and React Testing Library, while reusing React components, Context API, JSX and React Router from earlier stages.

## Note
These are basic rendering tests. They do not prove that every workflow, API call, or authentication/security behavior is correct. The weather page still needs an internet connection for its live Open-Meteo data.
