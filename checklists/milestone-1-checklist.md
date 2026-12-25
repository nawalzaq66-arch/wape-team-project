# Milestone 1 Self-Check — MIDAD

This checklist tracks the original React SPA prototype requirements. A checked item is supported by repository source or evidence reviewed on 25 December 2026. Items requiring a fresh visual test, deployment verification, or Moodle action remain unchecked.

## A. Application structure

- [x] The project is a React single-page application using React Router.
- [x] Routes are defined for Home/Main, Books/List, About, Login, and Register in `client/src/App.jsx`.
- [x] A shared navigation component is implemented in `client/src/components/Header.jsx`.
- [x] Login and registration pages existed as placeholders for Milestone 1 and were upgraded to working forms for Milestone 2.

## B. Components and state

- [x] Functional React components and hooks are used.
- [x] Reusable components include `Header` and `BookCard`.
- [x] Book data is passed to `BookCard` through props.
- [x] At least 10 structured local mock book records are present in `client/src/data/book.js`.

## C. Interactive data display

- [x] Search supports title, author, and category.
- [x] Sorting supports title and rating.
- [x] Search and sorting are applied to the same result set in the Books page.
- [x] An empty-results message is implemented.
- [ ] Manually demonstrate that changing search and sort controls together produces the expected results.

## D. Responsive user interface

- [x] Responsive styling rules and desktop/tablet/mobile breakpoints are present in the client stylesheets.
- [ ] Visually verify desktop, tablet, and narrow mobile layouts with no horizontal page overflow.
- [ ] Verify navigation, forms, and book cards remain usable at mobile width.

## E. Collaboration and deployment

- [x] A shared public GitHub repository is used: https://github.com/nawalzaq66-arch/wape-team-project
- [x] Commit history contains identifiable contributions from both team members.
- [x] The frontend is deployed as a Render Static Site: https://midad-bdyg.onrender.com
- [ ] Verify the Render rewrite/fallback rule and test direct opening plus refresh of `/books`, `/about`, `/login`, and `/register` in a private/incognito browser.

## F. Milestone 1 submission deliverables

- [x] README setup and run instructions are included and have been updated for the MERN application.
- [x] AI-use declaration is included and updated for significant AI assistance.
- [x] Submission links file contains the project and team information.
- [ ] Create and inspect the final source ZIP without `.git`, `node_modules`, secret `.env` files, logs, or build output.
- [ ] Verify the ZIP matches the repository source commit stated in `submission-links.txt`.
- [ ] Confirm whether the Milestone 1 deliverables were submitted through Moodle; record the actual submission status.

## Note

Milestone 1 used local mock data. Milestone 2 replaces the Books page data source with records retrieved from the Express API. The original 10-record mock dataset remains in the repository as evidence of the prototype milestone.
