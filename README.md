# Country Explorer API — Express Proxy

A small Express 5 API that retrieves country data from REST Countries, normalizes the response, and exposes search, region filtering, and pagination to the companion frontend.

## Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/countries` | List countries with `page`, `limit`, `search`, and `region` query parameters |
| GET | `/api/countries/:name` | Retrieve details for a country by name |

## Run locally

```bash
git clone https://github.com/Nashid-k/country-explorer-backend.git
cd country-explorer-backend
npm install
cp .env.example .env
npm run dev
```

The API defaults to port `5000`. Configure `CLIENT_URL` with the browser origin allowed to call the API; local Vite development uses `http://localhost:5173`.

## Environment

| Variable | Purpose |
| --- | --- |
| `PORT` | API port (defaults to 5000) |
| `CLIENT_URL` | Single allowed frontend origin for CORS |

## Scripts

- `npm run dev` — start with Nodemon
- `npm start` — start the API
