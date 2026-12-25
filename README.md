# MIDAD – Book Discovery Platform

## Team Members

- **NAWAL HAMZA THAMER ALZAGAREET** — 2144005
- **ABEER ALA'ALDIN MOHAMMAD MAABREH** — 2338150

## Project Summary

MIDAD is a book discovery platform with an Arabic interface and support for book titles and metadata in both Arabic and English. Readers can browse a shared catalogue, search for books by title, author, or category, and sort results by title or rating. Registered users can add books and manage only the records they own.

The project was developed in two milestones: first as a React single-page application using local mock data, and then as a full-stack MERN application connected to a persistent MongoDB database.

## Main Features

- React single-page application with client-side navigation.
- Book catalogue retrieved from the Express API and stored in MongoDB.
- Search by book title, author, or category.
- Sorting by title or rating; search and sorting work together.
- User registration, login, and logout.
- Password hashing with bcryptjs.
- Cookie-based session authentication using Express Session and MongoDB session storage.
- Authenticated users can add books.
- Only the owner of a book can edit or delete it; ownership is enforced by the backend.
- Loading, success, empty-state, and error feedback in the book catalogue.
- Responsive layout styling for different screen sizes.

## Technologies

### Frontend
- React
- JavaScript
- Vite
- React Router
- CSS

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- bcryptjs
- express-session
- connect-mongo
- cors

### Deployment and Tools
- Git and GitHub
- Visual Studio Code
- Render Static Site (frontend)
- Render Web Service (backend)

## Project Structure

```text
wape-team-project/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── package.json
├── checklists/
├── guides/
├── .env.example
├── .gitignore
├── AI-USE.md
├── README.md
└── submission-links.txt
```

## Environment Variables

The repository contains `.env.example` with variable names only. Do not put real credentials in the repository.

For local development:

1. Create `server/.env` and add the backend variables:

   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   SESSION_SECRET=your_long_random_session_secret
   CLIENT_URL=http://localhost:5173
   NODE_ENV=development
   ```

2. Optionally create `client/.env`:

   ```env
   VITE_API_URL=http://localhost:5000
   ```

   The frontend API helper has local and production defaults, so `VITE_API_URL` can be omitted when using those defaults.

3. For Render, configure the same backend variables in the Web Service environment settings. Set `NODE_ENV=production`, set `CLIENT_URL` to the deployed frontend URL, and provide the hosted MongoDB connection string and a strong session secret. The frontend production API URL is configured in `client/src/api.js` and may alternatively be supplied as `VITE_API_URL` at build time.

Required variable names:
- `PORT`
- `MONGODB_URI`
- `SESSION_SECRET`
- `CLIENT_URL`
- `NODE_ENV`
- `VITE_API_URL` (optional when using the frontend defaults)

Never commit `server/.env`, `client/.env`, database credentials, or session secrets. The `.gitignore` file excludes environment files and `node_modules`.

## Local Setup

Run the backend and frontend in separate terminals.

### 1. Backend

```powershell
cd server
npm install
npm run dev
```

The backend runs on `http://localhost:5000` by default. Its root endpoint should return a JSON message indicating that the MIDAD API is running.

### 2. Frontend

In a second terminal:

```powershell
cd client
npm install
npm run dev
```

Vite prints the local frontend URL, normally `http://localhost:5173`.

### 3. Production build

From the client directory:

```powershell
npm run build
```

The generated production files are written to `client/dist`.

## Deployed Application

- **Frontend:** https://midad-bdyg.onrender.com
- **Backend API base URL:** https://midad-api-tafk.onrender.com
- **GitHub repository:** https://github.com/nawalzaq66-arch/wape-team-project

## Contribution Summary

- **Nawal Hamza Thamer Alzagareet:** Implemented and integrated major Milestone 2 functionality, including the Express/Mongoose backend, authentication and session routes, book CRUD and ownership checks, React authentication/API integration, and production frontend API configuration. Also maintained the milestone and submission checklists.
- **Abeer Ala'aldin Mohammad Maabreh:** Contributed to backend dependency setup and maintained project documentation and submission materials, including README updates, deployment links, and final-review checklists.

The contribution summary reflects identifiable work in the shared GitHub commit history. Both team members are responsible for understanding and explaining the submitted application.

## AI Use

See [AI-USE.md](AI-USE.md) for the declaration of significant AI-assisted development and documentation support.
