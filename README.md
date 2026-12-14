# Gokul S — Portfolio

A React portfolio built with Vite, plus a small Express API for the contact form.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and add a Gmail app password to enable contact-form email delivery.
3. Run `npm run dev`. The portfolio is at `http://localhost:5173`; Vite proxies `/api` requests to the API at `http://localhost:5000`.

The contact API requires `GMAIL_USER` and `GMAIL_APP_PASSWORD`. MongoDB is optional; when `MONGODB_URI` is set and connects, it archives contact submissions. `VITE_API_BASE_URL` is only needed when the API is hosted at a different origin.

## Project map

- `Frontend/src/main.jsx` mounts the React app and global stylesheet.
- `Frontend/src/App.jsx` arranges the page sections and navigation state.
- `Frontend/src/components/` contains each page section. `Certificates.jsx` presents both achievements and the certificate gallery.
- `Frontend/src/data/portfolio.js` stores the experience, education, achievement, and certificate-verification details.
- `Frontend/src/styles.css` contains the global layout, responsive rules, and component styling.
- `Frontend/public/` contains the resume, profile image, project preview videos, and certificate files served as static assets.
- `Backend/index.js` validates contact requests, sends email, and optionally archives submissions in MongoDB.

## Useful commands

- `npm run dev` — start the frontend and API together.
- `npm run build` — create the production frontend in `Frontend/dist`.
- `npm run client` — start only the Vite frontend.
- `npm run server` — start only the Express API.
