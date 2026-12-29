# YSSE Main Portal

The multi-page web portal for **Youth School for Social Entrepreneurs (YSSE)** — *Stage of Innovation*, built with React, Vite, React Router DOM, and **Tailwind CSS v4**.

Week 9 upgrade: the Notice and Event sections are now dynamic. Notices and events are served by a mock REST API (JSON Server + `db.json`) and loaded in React with the Fetch API, `useState`, and `useEffect` — they are not hard-coded in JSX and `db.json` is not imported directly.

## Pages & Routes

- `/` — **Home**: Hero, organization overview, featured programs, latest 3 notices and upcoming 3 events loaded from the API, and call-to-action banner.
- `/about` — **About YSSE**: Organization background, Mission & Vision, operational wings, and impact metrics.
- `/notices` — **Notices**: All notices from `GET /notices`, with live search, category filtering, clear filters, and a Read More modal.
- `/events` — **Events**: All events from `GET /events`, with live search, category filtering, Upcoming/Past filtering, clear filters, and a View Details modal.
- `/programs` — **Programs**: Programs catalog with category filtering.
- `/programs/:id` — **Program Details**: Dynamic route rendering full program specifications.
- `/contact` — **Contact**: Dhaka office details and an inquiry form with client-side validation.
- `*` — **404 Not Found**: Fallback route.

Notice and event sections include loading (skeleton), error (with Retry), and empty states.

## Mock API

`db.json` in the project root contains 8 sample notices and 8 sample events.

Endpoints (JSON Server, port 3001):

- `GET http://localhost:3001/notices`
- `GET http://localhost:3001/events`

The frontend reads the API base URL from `VITE_API_URL` (see `.env.example`) and defaults to `http://localhost:3001`.

## Running Locally

Install dependencies once:

```bash
npm install
```

Option A — run API and frontend together:

```bash
npm run start:all
```

On Windows you can also double-click `start.bat`.

Option B — run them in two terminals:

```bash
npm run server
```

```bash
npm run dev
```

Then open the frontend at http://localhost:5173

## Checks & Build

```bash
npm run check
npm run lint
npm run build
```

## Project Structure

- `db.json` — mock API data (notices, events)
- `src/services/api.js` — Fetch API service
- `src/hooks/useNotices.js`, `src/hooks/useEvents.js` — data loading with loading/error/retry state
- `src/components/NoticeCard.jsx`, `src/components/EventCard.jsx` — reusable cards
- `src/components/LoadingState.jsx`, `ErrorState.jsx`, `EmptyState.jsx` — feedback states
- `src/pages/Home.jsx`, `Notices.jsx`, `Events.jsx` — dynamic sections and pages

## Submission Screenshots Checklist

- Home: latest notices and upcoming events sections
- Notices page and Events page (full lists)
- Loading state (refresh with the API running, or throttle the network)
- Error state (stop the API server, reload, use Retry after restarting it)
- Empty state (search for a word with no matches)
- Search and category/status filtering in use

Do not upload `node_modules` to GitHub — it is excluded by `.gitignore`.

## Deploying Live (Render API + Vercel Frontend)

Deploy the API first, then the frontend, because the frontend needs the API URL.

1. Push this project to GitHub.
2. **API on Render:** New → Blueprint (uses `render.yaml`) or New → Web Service from the repo.
   - Build command: `npm install`
   - Start command: `npm start`
   - After deploy, test `https://<your-api>.onrender.com/notices` and `/events`.
   - Free tier note: the API sleeps after inactivity, so the first load can take about a minute.
3. **Frontend on Vercel:** Add New → Project → import the same GitHub repo.
   - Framework preset: Vite (also set in `vercel.json`, including SPA rewrites so `/notices` and `/events` work on refresh)
   - Environment variable: `VITE_API_URL=https://<your-api>.onrender.com`
   - Deploy, then open the Vercel URL and check Home, Notices, and Events.
4. If you change `VITE_API_URL` later, redeploy the Vercel project so the new value is baked into the build.
