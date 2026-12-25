# AI Use Declaration

This declaration records significant AI-assisted support used during development of MIDAD. The team reviewed, adapted, and tested suggested material as part of project work. The team remains responsible for understanding, correctness, security, and maintenance of the submitted application.

## Tool Used

- ChatGPT by OpenAI.

## 1. React Frontend and Integration Support

- **Purpose:** Explanation and code suggestions for React components and hooks; debugging React/Vite issues; connecting authentication and book pages to the backend API; and troubleshooting the production API URL and client-side routing.
- **Affected files and features:**
  - `client/src/App.jsx`
  - `client/src/api.js`
  - `client/src/components/Header.jsx`
  - `client/src/context/AuthContext.jsx`
  - `client/src/pages/Books.jsx`
  - `client/src/pages/Login.jsx`
  - `client/src/pages/Register.jsx`
  - Book search, sorting, registration, login/logout, and book management UI.
- **Review and testing:** Suggestions were reviewed and adapted to the existing project structure. The team ran the Vite application, tested the deployed frontend, and corrected errors discovered during integration. Any remaining manual checks are listed in the milestone checklists.

## 2. Backend, Authentication, and Persistence Support

- **Purpose:** Explanation, code suggestions, and debugging support for the Express API, Mongoose models, MongoDB connection, password hashing, cookie-based session authentication, and server-side book ownership checks.
- **Affected files and features:**
  - `server/index.js`
  - `server/middleware/auth.js`
  - `server/models/Book.js`
  - `server/models/User.js`
  - `server/routes/auth.js`
  - `server/routes/books.js`
  - `server/package.json`
  - REST API, CRUD operations, registration, login/logout, sessions, and owner authorization.
- **Review and testing:** The backend was run locally and deployed to Render. MongoDB connection and server startup were observed in Render logs. Registration, login, book retrieval, and adding a book through the deployed interface were exercised during project work. The checklists identify the remaining end-to-end edit/delete, non-owner authorization, and final deployment verification steps; deleting the test book “مكتبة منتصف الليل” directly in MongoDB Atlas was data cleanup, not a test of the application's delete flow.

## 3. Documentation, Checklists, and Deployment Support

- **Purpose:** Assistance reviewing the course requirements, correcting technical descriptions, preparing setup guidance, maintaining milestone checklists, and troubleshooting Git/GitHub and Render deployment steps.
- **Affected files and features:**
  - `README.md`
  - `AI-USE.md`
  - `submission-links.txt`
  - `checklists/milestone-1-checklist.md`
  - `checklists/milestone-2-checklist.md`
  - `checklists/submission-checklist.md`
  - Render Static Site and Web Service configuration guidance.
- **Review and testing:** Documentation was compared with the actual repository and course specification. Claims that were not supported by observed evidence were left unchecked in the self-checklists.

## Team Declaration

The team understands that AI assistance does not replace responsibility for the submitted work. Both members are expected to explain their contributions and the application flow during the instructor's demonstration or code review. No passwords, database connection strings, session secrets, or other private credentials are included in this declaration.
