This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Supabase Authentication and Roles

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env.local`, then create users in Supabase Auth. The login form currently uses email and password.

Assign each user's role in trusted Supabase server-side administration as `app_metadata.role` with one of these values:

- `owner`: all current application routes.
- `admin`: dashboard, cashier, products, inventory, transactions, and reports.
- `cashier`: dashboard, cashier, transactions, and read-only product catalog.

The application verifies the role from signed Supabase claims. Do not store authorization roles in editable `user_metadata`, and do not expose a Supabase service-role key in the browser. No default account or role is created by the application; users without a recognized role are denied access.

The current POS product and transaction data are still demo data stored in the browser. Route and UI permissions do not replace server-side authorization or database row-level security. Connect protected operations to a server-side data layer and configure RLS before using real business data.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
