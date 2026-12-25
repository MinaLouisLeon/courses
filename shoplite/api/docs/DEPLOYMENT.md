# Deploying ShopLite's API

The API needs three things in production: a Node.js host, a MongoDB it can reach, and its settings as environment
variables. This guide uses **MongoDB Atlas** (free cluster) and **Render** (free web service); Railway, Fly.io or a
VPS work the same way.

## 1. The database: MongoDB Atlas

1. Create a free M0 cluster at mongodb.com/atlas.
2. *Database Access* → add a user with a long generated password (read and write to any database).
3. *Network Access* → allow `0.0.0.0/0`. Render's free services have no fixed IP address; the password protects you.
4. *Connect* → *Drivers* → copy the `mongodb+srv://…` string and add the database name: `…mongodb.net/shoplite`.

## 2. The host: Render

1. Push the code to GitHub (`.env` is in `.gitignore`: never commit it).
2. On render.com: *New* → *Blueprint* → choose the repository. Render reads ShopLite's `render.yaml` (one folder
   up): the API from `api/` (`npm ci`, `npm start`, Node 26, a health check on `/api/health`) and the React shop as a
   static site.
3. Fill in the secrets it asks for: `MONGODB_URI` (from Atlas), `CORS_ORIGINS` (your React site's address),
   `ADMIN_EMAIL`, `ADMIN_PASSWORD`. Render generates `JWT_SECRET`.
4. Once it's live, open the *Shell* tab and run `npm run seed` once, for the products and the admin account.
5. Check `https://<your-service>.onrender.com/api/health` → `{"status":"ok","db":"up"}`, and `/api/docs`.

Free services sleep after 15 minutes without traffic; the first request then takes about a minute.

**Railway instead:** *New project* → *Deploy from GitHub repo*; add the same variables under *Variables*; set the
start command to `npm start` and the health check path to `/api/health`. Railway sets `PORT` itself.

## 3. Production checklist

| | Why |
|---|---|
| Listen on `process.env.PORT` | The platform chooses the port (`config.ts` reads it) |
| `NODE_ENV=production` | Express and libraries switch off development behaviour; our error handler hides stack traces |
| `TRUST_PROXY=1` | One proxy sits in front of the app: `req.ip` and the rate limiter must see the real client |
| A long random `JWT_SECRET` | Anyone who knows it can sign tokens as an admin. Changing it signs everybody out |
| `CORS_ORIGINS` = your front end only | Browsers on other sites can't call the API with a user's token |
| Health check on `/api/health` | New deploys get traffic only once they answer 200 (with the database up) |
| Graceful shutdown on `SIGTERM` | A redeploy lets orders in flight finish (`server.ts`) |
| Logs to stdout | The platform collects them (Render → *Logs*); one line per request with its id |
| Config checked at start | A missing variable stops the deploy with a clear message instead of failing later |

## 4. The React app

`render.yaml` also builds the shop (`npm run build`) as a static site, with a rewrite so every path serves
`index.html` (React Router handles it). Set its `VITE_API_URL` to the API's address plus `/api`, and put the shop's
address in the API's `CORS_ORIGINS`. Netlify or Vercel work the same way: build command `npm run build`, folder `dist`.
