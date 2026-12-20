# Caseform

[Open Caseform on GitHub Pages](https://goswoj.github.io/product-manager-case-studies/)

Practice product management interviews with case studies, lessons and quizzes. The app runs in the browser without an account or API key.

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
- Run `npx playwright install chromium firefox webkit` once. On Linux, add `--with-deps` to install system libraries.
- `npm run test:e2e` builds the site and runs Playwright in Chromium, Firefox and WebKit. The suite covers the curriculum, keyboard navigation, automated accessibility checks with axe, responsive layouts, timers, multiple tabs and backup recovery. Use `npm run test:e2e -- --project=webkit` to run a single engine.
- `npm run lint` checks the app, configuration and tests for unused code, duplicated imports, explicit `any` and non-null assertions.
- `npm run coverage` combines Vitest and Chromium coverage. Open `coverage/index.html` for the report. It measures application TypeScript, including pilot logic. Static curriculum files, styles, tooling and test code are excluded. Use `reload(page)` from the browser fixtures so the report includes work done before a reload.

GitHub Actions runs lint, the build, unit tests, browser tests and coverage on pull requests. The minimum coverage is 90% for statements, lines and functions and 85% for branches. Pushes to `main` deploy the production build to GitHub Pages.

## Editing the curriculum

Each case and lesson has its own file in `src/curriculum/`. Register new topics in `src/curriculum/index.ts`. Keep each topic ID stable because links and saved progress use it. A case's `position` controls its display order. The app counts cases, lessons and quiz questions from the curriculum.

## Self-review pilot

Spotify, Google Maps and Airbnb share five skills. Guided adds a starting point, Standard shows the original task and Advanced adds a constraint. Each case has ten checks. Yes earns two points, Partial one and No zero. Feedback uses the learner’s selections. The app does not analyse answer text or predict interview readiness.

Submitting saves a copy of the answer, difficulty, time of submission and checklist. Editing an answer clears the current checks and keeps submitted attempts. Progress compares consecutive attempts on the same case and averages the latest review from each distinct case. A recurring gap means at least one No in the same skill across two or more cases. Older ratings stay separate. Export includes the complete answer history, so treat backups as private.

Grove supports light and dark mode. Case cards, recommendations and review history use locally stored company logos.

## Practice

The Practice tab shows all cases. Search, save a case or select a skill, industry and time limit. The optional timer pauses when you leave a case. Your answer stays editable after time expires. Compare your reasoning with the model answer. Outside the pilot, rate each dimension from 1 to 3. Complete the case after writing an answer and rating every dimension. Editing an answer clears the current ratings and reopens it for review.

Learn includes lessons, quizzes, a rotating daily question and additional resources. Each attempt shuffles the answers. After choosing, review the explanation and expand “Why the other answers fall short” to compare alternatives. Completing a case or answering a quiz question contributes to the streak. Progress shows current self-assessments and the most recent completed quiz scores.

All data stays in local storage for this browser and origin. Clearing site data removes it. In Progress, choose Export to download a JSON backup including drafts. Choose Restore and confirm to replace the current progress with a backup. Tabs share changes. If edits overlap, open “View another draft from this case” above the editor to recover the other text. Backups include these copies. External reading links open third-party sites.

## Third-party notices

Keep the notices for the curriculum, DM Sans, Lucide and Simple Icons in `public/assets/` when distributing the site. Company marks belong to their owners. Additional icons come from [Google Maps](https://www.google.com/images/branding/product/ico/web_maps_icon_32dp.ico), [FotMob](https://www.fotmob.com/img/favicon-96x96.png) and [Cricbuzz](https://static.cricbuzz.com/favicon.ico). The scenarios are interview exercises.
