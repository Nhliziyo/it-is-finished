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

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Separate Backend (Express + MongoDB)

The project now has a separate backend server under `backend/` running on its own port (default `4000`). The frontend no longer relies on JSON files at runtime and fetches from the backend API.

### Backend setup

1. Create `backend/.env` with:
```
PORT=4000
MONGODB_URI=your_mongodb_connection_string
MONGODB_DB=optional_db_name
CORS_ORIGIN=http://localhost:3000
```
2. Install deps and start the API:
```
cd backend
npm install
npm run dev    # or: npm start
```

### Seeding data (one-time)

Seed the MongoDB database from existing JSON files (development convenience only):
```
cd backend
npm run seed
```

### API endpoints (backend)

- `GET /products` – list all products
- `GET /products/:id` – fetch a product by numeric `id`
- `GET /colors` – list color options
- `GET /scripture` – list scripture entries

### Frontend configuration

Add to `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:4000
```

Frontend pages/components use `NEXT_PUBLIC_API_URL` and no longer read from JSON at runtime.
