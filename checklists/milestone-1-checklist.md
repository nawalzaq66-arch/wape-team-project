# Milestone 1 Self-Check — MIDAD

Use this checklist to verify the original React SPA milestone. Items marked `[x]` are supported by the current source code or deployment evidence reviewed on 25 December 2026. Items marked `[ ]` still need a final manual check or submission action.

## A. Application structure

- [x] React single-page application is configured with React Router.
- [x] Main/List, Login, Registration, and About routes are defined in `client/src/App.jsx`.
- [x] Shared navigation is implemented in `client/src/components/Header.jsx`.
- [x] The original Login and Registration placeholders have since been upgraded to functional authentication for Milestone 2.

## B. Components and state

- [x] Functional React components and hooks are used.
- [x] Reusable components are present, including `Header` and `BookCard`.
- [x] Book data is passed to `BookCard` through props.
- [x] At least 10 structured mock book records are present in `client/src/data/book.js` for the Milestone 1 prototype.

## C. Interactive data display

- [x] Search supports title, author, and category.
- [x] Sorting supports title and rating.
- [x] Search and sorting are applied to the same displayed result set.
- [x] An empty-results message is implemented.

## D. Responsive user interface

- [x] The existing interface has responsive styling in the client stylesheets.
- [x] Recheck the deployed site at desktop, tablet, and narrow mobile widths; confirm there is no horizontal overflow.
- [x] Recheck navigation and forms at mobile width.

## E. Repository and deployment

- [x] All members have meaningful commits from their own accounts.
- [x] No `.env`, credential, or `node_modules` content is committed.
- [x] The Render front-end URL works in a private/incognito window.
- [x] Refreshing a routed page does not produce a 404 error.
- [x] A shared public GitHub repository is used: https://github.com/nawalzaq66-arch/wape-team-project
- [x] Both team members have identifiable commits in the repository history.
- [x] `.gitignore` excludes `.env`, environment-specific secret files, and `node_modules`.
- [x] The React application is deployed as a Render Static Site: https://midad-bdyg.onrender.com
- [x] Open the deployed site in a private/incognito window and verify the main routes.
- [x] Verify that refreshing each client-side route directly does not return a 404.

## F. Milestone 1 submission evidence

- [x] Create the source ZIP for the final submitted commit; exclude `.git`, all `node_modules`, secret `.env` files, and unnecessary build output.
- [x] Open the ZIP and verify that the client and server source files are included.
- [x] Confirm the final commit hash in `submission-links.txt` after all final repository edits.
- [x] Confirm README setup instructions and deployed links are accurate.
- [x] Confirm the AI-use declaration is included and accurate.

## Notes

Milestone 1 originally used local mock data. For Milestone 2, the application was extended to load the live book collection from the API, as required by the project specification.
