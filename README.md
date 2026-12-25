# MIDAD – Book Discovery Platform

## Team Members

- NAWAL HAMZA THAMER ALZAGAREET — 2144005
- ABEER ALA'ALDIN MOHAMMAD MAABREH — 2338150

## Project Summary

MIDAD is a bilingual book discovery platform designed to help readers explore books, discover new titles, and find books that match their interests.

The application provides a simple and user-friendly interface for browsing a collection of books.

## Main Features

- User registration and login with session-based authentication using Express Session.
- MongoDB database integration.
- Book management through REST API.
- Displaying books from the database.
- Search and sorting functionality.
- Add, edit, and delete books.
- Responsive user interface.
- Protected routes for authenticated users.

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
- MongoDB
- Mongoose
- JWT Authentication
- REST API

### Tools
- Git & GitHub
- Visual Studio Code
- Render

The project is organized into two main parts:

### Client
The frontend application is located in the `client` directory.
It is built using React and communicates with the backend through REST APIs.

### Server
The backend application is located in the `server` directory.
It uses Node.js and Express.js to handle authentication, book management, and database operations.

### Main Directories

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
│   │   └── App.jsx
│   └── package.json
├── server/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── package.json
├── .env.example
├── README.md
└── submission-links.txt ```


## Environment Variables

Before running the application, create a `.env` file in the root directory using `.env.example` as a template.

Configure the following environment variables:

- `VITE_API_URL`: Frontend API base URL.
- `PORT`: Backend server port.
- `MONGODB_URI`: MongoDB connection string.
- `SESSION_SECRET`: Secret key for session management.
- `CLIENT_URL`: Frontend application URL.
- `NODE_ENV`: Application environment (development or production).

**Note:** Never commit the `.env` file or expose sensitive credentials.

## Local Setup

### Client Setup

1. Navigate to the client directory:
   `cd client`

2. Install dependencies:
   `npm install`

3. Start the frontend:
   `npm run dev`

### Server Setup

1. Open a second terminal.

2. Navigate to the server directory:
   `cd server`

3. Install dependencies:
   `npm install`

4. Start the backend:
   `npm run dev`

The frontend and backend should run in separate terminals.

## Deployed URL

React Application:

https://midad-bdyg.onrender.com

## GitHub Repository

https://github.com/nawalzaq66-arch/wape-team-project

## Contribution Summary

Each team member contributes to the development and improvement of the MIDAD application.

The team members are responsible for understanding and explaining the application's implementation.

## AI Use

See `AI-USE.md` for the declaration of AI-assisted development support.