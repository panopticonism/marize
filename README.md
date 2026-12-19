# MARIZÉ WEBSHOP

This e-commerce shop has been developed using NextJS, TypeScript and Sanity.io. Orders are saved in PostgreSQL.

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

# PostgreSQL, for saving orders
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

Orders go into a table called `staging` in development and `production` otherwise, with the columns `id`, `firstname`, `lastname`, `phonenumber`, `email`, `cart` and `user_id`.

### Content Studio

```bash
cd sanity
yarn install
yarn dev
```

The Studio is at <http://localhost:3333>. Its project ID is set in `sanity.config.js` and `sanity.cli.js`.

## BUILD

- `npm run build` in `frontend` builds the shop into `.next`, and `npm start` serves it.
- `yarn build` in `sanity` builds the Studio into `public`.
