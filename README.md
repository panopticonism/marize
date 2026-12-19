# MARIZÉ WEBSHOP

An online shop built with Next.js, TypeScript, Sanity and PostgreSQL.

## LIVE PREVIEW

<https://marize-frontend.vercel.app>

<https://marize-sanity.vercel.app/>

## STEPS TO SPIN UP THE PROJECT

You need Node 22, and Yarn for the Content Studio.

### Frontend

Create `frontend/.env.local`:

```ini
# Sanity: project, dataset and a token that can read it
NEXT_PUBLIC_API_ID=
NEXT_PUBLIC_API_DATASET=production
SANITY_API_TOKEN=

# PostgreSQL
PGSQL_HOST=
PGSQL_PORT=5432
PGSQL_DATABASE=
PGSQL_USER=
PGSQL_PASSWORD=
```

Then:

```bash
cd frontend
npm install
npm run dev
```

The shop is at <http://localhost:3000>.

### Content Studio

```bash
cd sanity
yarn install
yarn dev
```

The Studio is at <http://localhost:3333>.

## BUILD

- `npm run build` in `frontend` builds the shop into `.next`, and `npm start` serves it.
- `yarn build` in `sanity` builds the Studio into `public`.
