# MIDAD Frontend

This folder contains the React single-page application for MIDAD.

## Requirements

- Node.js and npm
- The MIDAD Express API running locally or deployed

## Run locally

From this folder:

```powershell
npm install
npm run dev
```

Vite normally serves the frontend at `http://localhost:5173`.

The API helper uses `http://localhost:5000` in development by default. To override it, create a local `.env` file with:

```env
VITE_API_URL=http://localhost:5000
```

## Build

```powershell
npm run build
```

The production output is generated in `dist/`.

See the root [README](../README.md) for the complete application overview and environment setup.
