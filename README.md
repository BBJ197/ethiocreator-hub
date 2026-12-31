# EthioCreator Hub

Shared starter for a bilingual creator platform. React and Vite provide the frontend. Express serves the API and production build. PostgreSQL support is ready for feature migrations. The screens are placeholders. Authentication, business workflows and payment processing are still to be implemented.

## Run locally

Use Node.js 22.12+ and npm. Open the repository root and switch to your branch, then run

```sh
npm ci
npm run dev
```

Open http://localhost:5173 and check http://127.0.0.1:3000/api/v1/health. Development works without a database. For database work, copy .env.example to .env and set DATABASE_URL to your own development PostgreSQL database. Keep credentials local.

## Team roles and branches

| Branch | Team member | Responsibility |
| --- | --- | --- |
| beamlak | Beamlak | Shared React shell, discovery, gift views, inbox and notifications API |
| elias | Elias | Database, server wiring, gift payments, paymentAdmin, integration |
| adonay | Adonay | Identity, permissions, verification, admin and disputes |
| abdusalam | Abdusalam | Challenges, entries, winners, report and demo |
| aymen | Aymen | Deals, fictional contracts, listings and promotions |
| dawit | Dawit | QA and test automation in `qa/dawit/` — API tests, bilingual browser checks, responsive layouts and test reports |
| — | Birhanu | review, controle and coordinate |

For example, run `git switch beamlak` if you are Beamlak. Use your own branch name. Work from the repository root using the [shared contract](docs/CONTRACT.md). Feature owners can find their briefs in [docs/prompts](docs/prompts). Dawit uses his separate QA brief. The initial skeleton already exists. Keep the current structure. Use temporary test fixtures if dependencies are missing. Document unconnected parts.

Each web feature exports routes from web/src/features/<feature>/index.jsx. The shell imports these automatically. Each API module exports an Express router from api/src/modules/<feature>/index.js. All six routers are mounted under /api/v1. Replace public demo screens with appropriate access checks when adding real data. Mount session handling before protected routes. Shared persistence stubs deliberately throw until implemented.

## Check a contribution

- Run `npm test` for Jest and `npm run build` to compile the frontend. Run `npm start` to serve the build on port 3000.
- Add your numbered SQL files in db/migrations following the contract. Run `npm run db:migrate` against a disposable database. The runner wraps pending files in a transaction. Do not embed transaction boundaries in migrations.
- Keep all accounts for sale or rental fictional. Only mock and Chapa test modes are allowed. Never commit secrets.
- Push your branch and open a pull request into main. Include the changes, checks performed, one success, one rejection and any remaining dependencies. Use [the integration checklist](docs/Integration.txt) on the combined code.
