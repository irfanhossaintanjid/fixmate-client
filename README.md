# FixMate

FixMate is a repair-service marketplace built for **Assignment 9 — Category 006**. Customers can find approved repair services, request a repair, follow its progress, and pay online after completion. Technicians manage service listings and repair requests, while administrators oversee users, service approvals, bookings, and payment records.

## Project links

- **Live application:** [fixmate-client-ashen.vercel.app](https://fixmate-client-ashen.vercel.app)
- **Express API:** [fixmate-server-ecru.vercel.app](https://fixmate-server-ecru.vercel.app)
- **Public services API:** [GET /api/services](https://fixmate-server-ecru.vercel.app/api/services)
- **Client repository:** [github.com/irfanhossaintanjid/fixmate-client](https://github.com/irfanhossaintanjid/fixmate-client)
- **Server repository:** [github.com/irfanhossaintanjid/fixmate-server](https://github.com/irfanhossaintanjid/fixmate-server)

## Assignment scope and features

### Authentication and roles

- Email/password authentication and Google sign-in through Better Auth.
- Role-based access for **Customer**, **Technician**, and **Admin**.
- Protected dashboards and server-side role checks for privileged operations.

### Customer

- Browse available services that have been approved by an administrator.
- Submit repair requests and follow booking progress in the customer dashboard.
- Review payment history and pay through Stripe after a repair is completed.

### Technician

- Create and manage repair-service listings, including service details, price, and availability.
- Submit services for administrator approval before they are publicly listed.
- Review incoming repair requests and update jobs through the repair workflow.

### Administrator

- Review and approve or reject technician service submissions.
- Manage user roles and view platform bookings.
- Review transaction records and revenue summaries. The All Bookings page is read-only; booking workflow actions stay with customers and technicians.

### Booking and payment flow

Bookings move through the platform's repair statuses, from request to completion. Stripe Checkout is used for payment after completion; verified Stripe events record successful payments and update the related booking. The project also supports the technician Pro subscription when its Stripe price is configured.

Public service pages only show services that are both **approved** and **available**.

## Technology

| Area | Stack |
| --- | --- |
| Client | Next.js App Router, React, TypeScript, Tailwind CSS |
| Authentication | Better Auth, Google OAuth, JWT/JWKS verification |
| Server | Express.js (ES modules), MongoDB native driver |
| Payments | Stripe Checkout and Stripe webhooks |
| Deployment | Vercel |

The client and server are separate Git repositories. The server project is in the sibling `fixmate-server` directory in the local Assignment 9 workspace.

## Run locally

Use Node.js and npm. Install and run the client and server in separate terminals.

### 1. Client

From the `fixmate-client` directory:

```bash
npm ci
npm run dev
```

The client starts at [http://localhost:3000](http://localhost:3000).

### 2. Server

From the sibling `fixmate-server` directory:

```bash
npm ci
npm start
```

The Express server uses port `8000` by default (or `PORT` if configured).

## Environment configuration

Create a private `.env` file in each repository. The names below are used by the application; obtain values from your own MongoDB, Better Auth/Google, image-hosting, and Stripe configuration. **Never commit `.env` files, API keys, OAuth secrets, Stripe secrets, or webhook signing secrets.**

### Client (`fixmate-client/.env`)

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection used by Better Auth |
| `BETTER_AUTH_SECRET` | Secret used by Better Auth to sign and encrypt auth data |
| `BETTER_AUTH_URL` | Canonical client origin, such as the local or deployed app URL |
| `BETTER_AUTH_TRUSTED_ORIGINS` | Comma-separated trusted browser origins, if additional origins are used |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |
| `NEXT_PUBLIC_API_URL` | Express API base URL; locally, `http://localhost:8000` |
| `IMGBB_API_KEY` | Image upload integration key |
| `STRIPE_SECRET_KEY` | Server-only Stripe key for client-hosted server routes, where configured |

For Google OAuth, configure the provider's callback URL as `{BETTER_AUTH_URL}/api/auth/callback/google`.

### Server (`fixmate-server/.env`)

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string |
| `PORT` | Optional Express port; defaults to `8000` |
| `CLIENT_ORIGIN` | Allowed client origin(s), comma-separated |
| `BETTER_AUTH_URL` | Better Auth issuer used to verify JWTs through its JWKS endpoint |
| `STRIPE_SECRET_KEY` | Private Stripe API key |
| `STRIPE_WEBHOOK_SECRET` | Signing secret for the configured Stripe webhook endpoint |
| `STRIPE_PRO_PRICE_ID` | Stripe recurring Price ID for the optional Pro subscription |

For local browser-to-API development, allow `http://localhost:3000` in `CLIENT_ORIGIN` and point the client's `NEXT_PUBLIC_API_URL` to `http://localhost:8000`.

## Stripe demo setup

Use Stripe **test-mode** credentials for development and assignment demonstrations. Configure the webhook endpoint to forward Stripe events to:

```text
http://localhost:8000/api/webhooks/stripe
```

For local event forwarding, the [Stripe CLI](https://docs.stripe.com/stripe-cli) can listen for events and provide a temporary webhook signing secret. Put that generated `whsec_...` value in the server's `STRIPE_WEBHOOK_SECRET`. Do not reuse a sample secret or publish a real secret.

Stripe testing references: [Test payments](https://docs.stripe.com/testing) · [Webhook testing with the CLI](https://docs.stripe.com/stripe-cli#listen-to-events)

## Main routes

| Route | Purpose |
| --- | --- |
| `/` | Public home page |
| `/services` | Browse approved, available services |
| `/services/[id]` | View a service and request a repair |
| `/about` | About FixMate |
| `/how-it-works` | Repair process overview |
| `/dashboard/customer` | Customer overview |
| `/dashboard/customer/bookings` | Customer bookings and progress |
| `/dashboard/customer/payments` | Customer payment history |
| `/dashboard/technician` | Technician overview |
| `/dashboard/technician/my-services` | Technician service listings |
| `/dashboard/technician/requests` | Technician repair requests |
| `/dashboard/admin` | Admin overview |
| `/dashboard/admin/users` | Admin user and role management |
| `/dashboard/admin/services` | Admin service approval |
| `/dashboard/admin/bookings` | Read-only platform bookings |
| `/dashboard/admin/transactions` | Admin payment transactions |

## Useful commands

```bash
npm run dev       # Start the client development server
npm run build     # Build the client for production
npm run start     # Start the built client
npm run lint      # Run ESLint
```

The Express server currently provides `npm start` for running the API. Its package test script is a placeholder and does not run an automated test suite.

## References

- [Next.js documentation](https://nextjs.org/docs)
- [Better Auth documentation](https://www.better-auth.com/docs)
- [Stripe documentation](https://docs.stripe.com/)
- [Vercel documentation](https://vercel.com/docs)
