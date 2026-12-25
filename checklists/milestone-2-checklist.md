# Milestone 2 Self-Check — MIDAD

Use this checklist before final submission and the instructor demonstration. Items marked `[x]` are supported by the current source code, local tests, or deployed Render evidence reviewed on 25 December 2026. Items marked `[ ]` need a final manual check or action.

## A. Continue the same application

- [x] The Milestone 1 React SPA and its existing pages/navigation are retained.
- [x] The Books page retrieves records from the Express API instead of displaying the mock array.
- [x] Search by title, author, and category is implemented.
- [x] Sorting by title and rating is implemented.
- [x] Loading, error, success, and empty-state feedback are implemented in the Books page.

## B. REST API and MongoDB persistence

- [x] Node.js and Express API is implemented in `server/index.js`.
- [x] MongoDB is connected through Mongoose.
- [x] A Book schema contains meaningful book fields and an owner reference to User.
- [x] GET all books is implemented.
- [x] GET one book by ID is implemented.
- [x] POST create book is implemented.
- [x] PUT update book is implemented.
- [x] DELETE book is implemented.
- [x] Input validation and appropriate success/error HTTP responses are present.
- [x] Hosted MongoDB Atlas connection was confirmed in Render logs.
- [ ] Ensure the live database contains at least 10 books, preserving the original catalogue scale.

## C. Authentication and sessions

- [x] User registration endpoint is implemented.
- [x] Registration hashes passwords with bcryptjs before saving them.
- [x] Login compares the submitted password with the stored hash.
- [x] Passwords are not included in registration or login responses.
- [x] Logout endpoint destroys the session.
- [x] Session-based authentication uses Express Session and MongoStore.
- [x] Session cookies are configured as HTTP-only.
- [x] Registration from the deployed site was tested and the new user's name appeared in the navigation.
- [x] Login was tested during development and on the deployed site.
- [ ] Test logout and then log back in using the newly registered account on the deployed site.
- [ ] Test duplicate-email registration and confirm that a clear error is shown.

## D. Server-side authorization

- [x] Only authenticated users can create books.
- [x] Update queries require both the book ID and the logged-in user's owner ID.
- [x] Delete queries require both the book ID and the logged-in user's owner ID.
- [x] The Books UI only displays edit/delete controls to the owner.
- [x] A non-owner update attempt was tested and rejected by the API.
- [ ] Repeat the non-owner update/delete checks against the deployed API using two separate accounts.

## E. Client-server integration and deployment

- [x] React API requests use the deployed Backend URL in production.
- [x] API requests include credentials so session cookies can be sent.
- [x] Frontend and Backend are deployed on Render.
- [x] Backend deployment reached Live and logs confirmed MongoDB connected and the server started.
- [x] Frontend deployment reached Live after the production API URL change.
- [x] Frontend production build completed successfully with Vite.
- [ ] Test create, update, and delete from the deployed site after a fresh login.
- [ ] Test the deployed application in a private/incognito window.
- [ ] Confirm direct refresh works for `/books`, `/login`, and `/register`.

## F. Security and configuration

- [x] Database URI and session secret are configured as hosting environment variables.
- [x] `.gitignore` excludes `.env` and other environment secret files.
- [x] `.env.example` is intended to contain variable names/placeholders only.
- [x] CORS is configured for the deployed frontend origin with credentials.
- [x] Production cookies use secure settings and the Render proxy is trusted.
- [ ] Verify that no real secrets or credentials appear in any committed file or the final ZIP.

## G. Repository, documentation, and submission

- [x] Both members have identifiable commits in the GitHub history.
- [ ] README accurately describes the MERN stack; remove the incorrect JWT reference because this project uses cookie-based sessions.
- [ ] README includes both deployed URLs, exact local setup steps, all environment-variable names, and a contribution summary for each member.
- [ ] AI-USE.md documents significant AI support for Backend, authentication, API integration, deployment, and affected files.
- [ ] submission-links.txt contains the final full commit hash, both deployed URLs, project title, and correct team details.
- [ ] Create and inspect the final source ZIP without `.git`, `node_modules`, secret `.env` files, logs, or unnecessary build output.
- [ ] Prepare a 7–10 minute demonstration in which every member participates and can explain their own code.

## Deployed resources

- Frontend: https://midad-bdyg.onrender.com
- Backend: https://midad-api-tafk.onrender.com
- GitHub: https://github.com/nawalzaq66-arch/wape-team-project

## Important

Automated test suites are not mandatory in the project specification. Focus on demonstrating the required functionality and being able to explain the implementation.
