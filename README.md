# Caseform

Practice product management interviews with 15 cases, seven lessons and 35 quiz questions. The app runs in the browser without an account or API key.

## Development

Caseform uses strict TypeScript and native browser APIs. Vite bundles the app and processes the styles in `src/styles/` with PostCSS nesting and Autoprefixer.

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run build` to type-check the project and create a static site in `dist/`. Deploy the contents of that folder, including its assets. Use `npm run preview` to check the build locally.

## Tests

- `npm test` runs Vitest checks for the curriculum, progress storage, streaks and rubric scoring.
- `npm run test:e2e` builds the site and runs Playwright in Chromium across all cases, lessons and eight screen widths. The suite uses `CHROMIUM_PATH` or `/usr/bin/chromium` when available. Otherwise run `npx playwright install chromium` first.

## Practice

The Practice tab shows all 15 cases. Search, save a case or select a skill, industry and time limit. The optional timer pauses when you leave a case. Your answer stays editable after time expires. Compare your reasoning with the model answer and rate each dimension from 1 to 3. Complete the case after writing an answer and rating every dimension. Editing a completed answer reopens it for review.

Learn includes seven lessons, 35 questions, a rotating daily question and additional resources. Completing a case or answering a quiz question contributes to the streak. Progress shows current self-assessments and the most recent completed quiz scores.

All data stays in local storage for this browser and origin. Clearing site data removes it. Progress exports a readable JSON copy including drafts. Export is for your records only. External reading links open third-party sites.

## Third-party notices

Keep the notices for the curriculum, DM Sans, Lucide and Simple Icons in `public/assets/` when distributing the site. Company marks belong to their owners. The scenarios are interview exercises.
