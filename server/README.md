# MIDAD Backend API

This folder contains the Node.js and Express API, Mongoose models, session authentication, and book CRUD routes.

## Configure environment

Create a local `.env` file in this folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
SESSION_SECRET=your_long_random_session_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Use your own MongoDB connection string and a strong random session secret. Never commit the real `.env` file.

## Run locally

From this folder:

```powershell
npm install
npm run dev
```

The API normally runs at `http://localhost:5000`.

See the root [README](../README.md) for the complete application overview and deployment details.
