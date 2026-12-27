# ShopEasy

Demo ecommerce store built with Next.js. It has a product catalogue, cart, checkout with simulated payment, order history and a small admin dashboard.

## Stack

- Next.js (App Router), React, Tailwind CSS
- Prisma with MongoDB
- NextAuth.js (Google, GitHub and email/password sign-in)

## Setup

Requires Node.js 20 or newer and a MongoDB database. Prisma needs a replica set, so use MongoDB Atlas or a local replica set rather than a standalone `mongod`.

```bash
git clone https://github.com/amitesh-maurya/shopeasy-ecommerce.git
cd shopeasy-ecommerce
npm install
cp .env.example .env
npx prisma db push
npm run db:seed   # optional sample data
npm run dev
```

Open http://localhost:3000.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | MongoDB connection string |
| `NEXTAUTH_URL` | Public URL of the site |
| `NEXTAUTH_SECRET` | Signs session tokens. Required in production. |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google sign-in (optional) |
| `GITHUB_ID`, `GITHUB_SECRET` | GitHub sign-in (optional) |
| `ADMIN_EMAILS` | Comma-separated emails allowed to use `/admin` and the admin API |
| `NEXT_PUBLIC_DEMO_EMAIL`, `NEXT_PUBLIC_DEMO_PASSWORD` | Demo login shown on the sign-in page. Leave empty to turn it off. |

The demo login is public by design: its values are sent to the browser. The demo user has no database record and is never treated as an admin.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run lint` | ESLint |
| `npm test` | Unit tests for the validation and access rules |
| `npm run verify` | Lint, unused-code check (knip), import rules and tests |
| `npm run db:push` | Sync the Prisma schema to the database |
| `npm run db:seed` | Insert sample categories and products |

## API

| Route | Access |
| --- | --- |
| `GET /api/products`, `GET /api/products/:id`, `GET /api/categories` | public |
| `POST /api/products`, `PUT /api/products/:id`, `DELETE /api/products/:id`, `POST /api/categories` | admin |
| `GET /api/cart`, `POST /api/cart`, `PUT /api/cart/:id`, `DELETE /api/cart/:id` | signed in |
| `GET /api/orders`, `POST /api/orders` | signed in |
| `GET /api/admin/orders`, `GET /api/admin/stats` | admin |

Order totals are calculated on the server from the stored cart and current product prices. Nothing price-related is read from the request.

## Deployment

The project is set up for Vercel (`vercel.json`).

1. Import the repository in Vercel and add the environment variables above.
2. Set `NEXTAUTH_URL` to the production URL. `vercel.json` currently hardcodes `https://store.amiteshmaurya.com` for this and for the API CORS header; change both if you deploy elsewhere.
3. Add the OAuth callback URLs to the Google and GitHub apps: `<site>/api/auth/callback/google` and `<site>/api/auth/callback/github`.
4. For a custom domain, add it in Vercel and create the CNAME record Vercel shows you.

## Known gaps

- Email/password sign-in only works for the demo login. The `User` model has no password field and there is no sign-up route.
- Checkout does not take payment.
- The checkout page shows shipping and tax, but the stored order total is the cart subtotal only.
- `/api/downloads/[productId]` is unused and does not match the current schema.

## License

For demonstration purposes. See [LICENSE](LICENSE).
