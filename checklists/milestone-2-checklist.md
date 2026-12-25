# Milestone 2 Self-Check — MIDAD

This checklist distinguishes implementation visible in the repository from manual end-to-end checks. A checked item is supported by source code or specific test/deployment evidence reviewed on 25 December 2026. Do not mark remaining items complete until they have been tested.

## A. Continue the same application

- [x] The Milestone 1 React SPA, main pages, and navigation are retained.
- [x] The Books page retrieves records from the Express API rather than rendering the local mock array.
- [x] Search by title, author, and category is implemented.
- [x] Sorting by title and rating is implemented and works on the filtered result set.
- [x] Loading, error, success, and empty-state feedback are implemented.
- [x] Login and registration have been converted from placeholders to functional forms.

## B. REST API and MongoDB persistence

- [x] Node.js and Express API is implemented in `server/index.js`.
- [x] MongoDB is connected through Mongoose.
- [x] The Book schema has meaningful fields and an owner reference to User.
- [x] GET all books is implemented.
- [x] GET one book by ID is implemented.
- [x] POST create book is implemented.
- [x] PUT update book is implemented.
- [x] DELETE book is implemented.
- [x] Input checks and HTTP success/error responses are implemented.
- [x] Render logs previously showed a successful connection to the hosted MongoDB database.
- [ ] Refresh the live Books page and query the API to confirm the final catalogue count. MongoDB Data Explorer showed 11 records immediately before the test record “مكتبة منتصف الليل” was deleted directly from Atlas; the expected count after that deletion is 10. Confirm the count rather than assuming it.

## C. Authentication and session handling

- [x] Registration endpoint is implemented.
- [x] Passwords are hashed with bcryptjs before storage.
- [x] Login compares the submitted password with the stored hash.
- [x] Password values are not returned in authentication responses.
- [x] Logout endpoint destroys the session.
- [x] Session-based authentication uses Express Session and MongoStore.
- [x] Session cookies are configured as HTTP-only.
- [x] Registration was tested on the deployed site; the new user's name appeared in the header after registration.
- [x] Login succeeded during testing.
- [ ] On the deployed site, log out and then log back in with the newly registered account.
- [ ] Test registration with an already-used email and verify that a clear error message is shown.

## D. Server-side authorization

- [x] Only authenticated users can create books.
- [x] Update logic checks both the book ID and the logged-in user's owner ID.
- [x] Delete logic checks both the book ID and the logged-in user's owner ID.
- [x] The React UI shows edit/delete controls only for the book owner.
- [ ] Test on the deployed service using two different accounts: the second account must be unable to update or delete the first account's book.
- [ ] Capture the result of the non-owner authorization test for the demonstration if evidence is required.

## E. Client-server integration and deployment

- [x] React API requests use the production Backend URL in production.
- [x] API requests include credentials for cookie-based sessions.
- [x] Frontend is deployed on Render: https://midad-bdyg.onrender.com
- [x] Backend is deployed on Render: https://midad-api-tafk.onrender.com
- [x] Backend logs confirmed MongoDB connected and the Express server started.
- [x] Frontend production build completed successfully with Vite during the earlier project checks.
- [x] Deployed registration succeeded and displayed the signed-in user's name.
- [x] The deployed Books page retrieved records from the API.
- [x] Adding a book through the deployed interface was reported working during the project checks.
- [ ] Test editing a book through the MIDAD interface as its owner, then refresh and verify the change persists.
- [ ] Test deleting a book through the MIDAD interface as its owner, then refresh and verify the record is gone. The recent deletion of “مكتبة منتصف الليل” was performed directly in MongoDB Atlas for cleanup; it is not evidence that the app's DELETE button/API flow passed.
- [ ] Test the complete flow in a private/incognito browser window.

## F. Security and configuration

- [x] Database URI and session secret are supplied through environment variables in the server configuration.
- [x] `.env.example` contains variable names/placeholders, not credentials.
- [x] `.gitignore` excludes environment files and `node_modules`.
- [x] CORS is configured for the frontend origin with credentials.
- [x] Production cookie options and Render proxy trust are configured.
- [ ] Before creating the ZIP, scan the selected source files to ensure no real credentials, database URIs, session secrets, or personal tokens are included.

## G. Documentation, repository, and submission

- [x] Both team members have identifiable commits in the shared GitHub history.
- [x] README includes the MERN technologies, local setup, environment-variable names, deployed URLs, and a contribution summary.
- [x] AI-USE.md documents significant AI-assisted development support and affected areas.
- [x] Milestone 1 and Milestone 2 checklists are included in `checklists/`.
- [x] `submission-links.txt` identifies the exact source archive commit (`de8cdc53b745d8e4e70c5ed59a78509f5eca01f6`) and both deployed URLs. The links file itself is a separate, subsequent documentation commit.
- [ ] Create and inspect the final source ZIP without `.git`, `node_modules`, secret `.env` files, logs, or unnecessary build output.
- [ ] Confirm that the ZIP corresponds to the declared source commit and contains the finalized `submission-links.txt`.
- [ ] Upload the required files through Moodle and confirm the platform reports successful submission.
- [ ] Prepare a 7–10 minute demonstration in which both members participate and can explain their contributions.

## Deployed resources

- Frontend: https://midad-bdyg.onrender.com
- Backend API: https://midad-api-tafk.onrender.com
- GitHub: https://github.com/nawalzaq66-arch/wape-team-project

## Scope note

The project specification does not require administrator roles, password reset, email verification, file uploads, real-time communication, payment processing, third-party login, or automated test suites. These optional features do not replace the mandatory requirements.
