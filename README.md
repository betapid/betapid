# BetaPID — Next.js + Supabase

IoT hardware e-commerce platform migrated from Laravel + MySQL to **Next.js 15 (App Router) + Supabase**.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 15, React 19, TypeScript |
| Styling | Tailwind CSS v3 |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth (email + Google OAuth) |
| Storage | Supabase Storage (product images) |
| State | Zustand (cart, persisted to localStorage) |
| Payment | SSLCommerz (Bangladesh payment gateway) |
| Deployment | Vercel |

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with Footer + Toaster
│   ├── page.tsx                # Home page
│   ├── not-found.tsx           # 404 page
│   ├── global-error.tsx        # Error boundary
│   │
│   ├── login/page.tsx          # Login (email + Google)
│   ├── register/page.tsx       # Registration
│   ├── auth/callback/route.ts  # OAuth + email verify callback
│   │
│   ├── hardware/               # Product listing (featured + best sellers)
│   ├── cart/                   # Cart page (Zustand-driven)
│   ├── checkout/               # Checkout form → SSLCommerz
│   ├── dashboard/              # User order history
│   ├── payment/
│   │   ├── success/            # Post-payment success page
│   │   └── failed/             # Post-payment failure page
│   │
│   ├── about/                  # Static pages
│   ├── contact/
│   ├── tutorials/
│   ├── automation/
│   ├── getstart/
│   ├── careers/
│   │
│   ├── admin/
│   │   ├── layout.tsx          # Admin shell (requireAdmin guard)
│   │   ├── loading.tsx         # Skeleton
│   │   ├── dashboard/          # Stats + recent orders
│   │   ├── products/
│   │   │   ├── page.tsx        # Product list
│   │   │   ├── create/         # Create form
│   │   │   ├── [id]/edit/      # Edit form
│   │   │   └── flags/          # Toggle featured/best-seller
│   │   ├── orders/             # All orders + inline status update
│   │   └── users/              # All users + role management
│   │
│   └── api/
│       ├── products/           # GET (public)
│       ├── orders/             # GET (user's own)
│       ├── checkout/pay/       # POST: init SSLCommerz session
│       ├── ssl/
│       │   ├── success/        # POST: mark order paid
│       │   ├── fail/           # POST: mark order failed
│       │   └── cancel/         # POST: redirect to cart
│       └── admin/
│           ├── products/       # GET all, POST create, PATCH, DELETE
│           ├── orders/         # GET all, PATCH status
│           └── users/          # GET all, PATCH role
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── shop/
│   │   └── ProductCard.tsx
│   ├── admin/
│   │   ├── AdminSidebar.tsx
│   │   ├── ProductForm.tsx         # Create + edit
│   │   ├── ProductFlagsClient.tsx  # Toggle switches
│   │   ├── AdminDeleteProduct.tsx
│   │   ├── OrderStatusUpdater.tsx
│   │   └── AdminRoleUpdater.tsx
│   └── ui/
│       ├── Spinner.tsx
│       ├── ConfirmDialog.tsx
│       ├── EmptyState.tsx
│       └── StatusBadge.tsx
│
├── hooks/
│   ├── useCart.ts    # Zustand cart store
│   └── useAuth.ts    # Client auth hook
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts     # Browser client
│   │   ├── server.ts     # Server Component client
│   │   └── middleware.ts # Middleware client
│   ├── auth.ts           # getServerUser, requireAuth, requireAdmin
│   └── utils.ts          # formatBDT, productImageUrl, cn
│
├── middleware.ts           # Route protection + session refresh
└── types/index.ts          # All TypeScript types
```

---

## Setup

### 1. Clone and install

```bash
git clone https://github.com/your-org/betapid-frontend.git
cd betapid-frontend
npm install
```

### 2. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and create a new project.
2. In **SQL Editor**, run both migration files in order:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_seed.sql`

### 3. Configure environment variables

```bash
cp .env.local.example .env.local
```

Fill in:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-anon-key

SSLC_STORE_ID=your_sslcommerz_store_id
SSLC_STORE_PASSWORD=your_sslcommerz_store_password
SSLC_SANDBOX=true

NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Enable Google OAuth (optional)

In Supabase Dashboard → **Authentication → Providers → Google**, add your Google OAuth credentials and set the redirect URL to:

```
https://your-project.supabase.co/auth/v1/callback
```

### 5. Make yourself an admin

After signing up, run in Supabase SQL Editor:

```sql
UPDATE public.profiles
SET role = 'admin'
WHERE email = 'your@email.com';
```

### 6. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## SSLCommerz Integration

The payment flow mirrors the original Laravel implementation exactly:

1. User fills checkout form → client inserts `order` row (`status: pending`)
2. Client calls `POST /api/checkout/pay` with `orderId`
3. Server posts to SSLCommerz API, returns `GatewayPageURL`
4. Browser redirects to SSLCommerz payment page
5. On completion, SSLCommerz POSTs to:
   - `/api/ssl/success` → sets `status: paid` → redirects to `/payment/success`
   - `/api/ssl/fail` → sets `status: failed` → redirects to `/payment/failed`
   - `/api/ssl/cancel` → redirects to `/cart`

For sandbox testing, set `SSLC_SANDBOX=true`.

---

## Deployment (Vercel)

```bash
vercel deploy
```

Set all environment variables in the Vercel dashboard. Update `NEXT_PUBLIC_APP_URL` to your production domain, and configure SSLCommerz to use your production URLs for the callback endpoints.

---

## Migration Summary (Laravel → Next.js)

| Laravel | Next.js + Supabase |
|---|---|
| PHP Session cart | Zustand + localStorage |
| Blade templates | React Server + Client Components |
| Eloquent ORM | Supabase JS client |
| Auth middleware | `middleware.ts` + Supabase RLS |
| `Storage::disk('public')` | Supabase Storage bucket |
| `config/sslcommerz.php` | `.env.local` + Route Handler |
| Role middleware | `requireAdmin()` + RLS policies |
| MySQL migrations | Supabase SQL migrations |
