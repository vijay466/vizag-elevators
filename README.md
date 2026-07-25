# Vizag Elevators — Website

A multi-page Next.js 14 (App Router) + TypeScript + Tailwind CSS website for Vizag
Elevators, built around a steel-city engineering identity: dark theme, brass/steel/
electric-blue palette, and a signature **Floor Indicator** panel (bottom-right) that
doubles as quick navigation, styled like a real elevator control panel.

## What's included

- **9 customer-facing pages**: Home, About, Products (index + 9 dynamic category
  pages, with search + category filter), Services (with search), Projects, Gallery,
  Blog (index + 3 sample posts), Contact
- A **Three.js hero scene** on the homepage (`components/Hero3D.tsx`)
- A **simple admin panel** at `/admin` — password-protected (single password, not
  full user accounts/RBAC):
  - `/admin/gallery` — upload and delete images shown on the public Gallery page
  - `/admin/enquiries` — every enquiry form submission, so you never miss one
- **Working enquiry notifications** — every submission is saved immediately (visible
  in the admin panel) and, if configured, also emails you via Resend
- Fully responsive, keyboard-accessible (visible focus rings, skip-to-content link,
  `prefers-reduced-motion` respected)
- SEO: dynamic metadata per page, Open Graph/Twitter tags, JSON-LD `LocalBusiness`
  schema, `sitemap.xml`, `robots.txt`

## What's intentionally out of scope

No full CRUD admin, no user accounts/RBAC, no Postgres database, no CMS page
builder, no 3D product configurator. Products, Projects, and Blog content still
live in the `/data` files and are edited by editing those files directly — only
the **Gallery** and **Enquiries** are backed by real, admin-editable storage, since
those were the two things asked for. Everything else stays intentionally simple, as
requested.

## Running locally

```bash
npm install
cp .env.example .env.local   # then fill in ADMIN_PASSWORD and ADMIN_SESSION_SECRET
npm run dev
```

Visit `http://localhost:3000`. Without any further setup, image uploads and
enquiries are stored on local disk (`.data-local/`, `public/uploads/`) — this is
enough to fully test the admin panel locally, but **will not persist once
deployed to Vercel** (serverless functions don't have persistent disk). See
"Going live" below.

## Setting up the admin panel

1. In `.env.local` (or your Vercel project's environment variables), set:
   - `ADMIN_PASSWORD` — whatever password you want to log in with at `/admin/login`
   - `ADMIN_SESSION_SECRET` — a long random string (`openssl rand -hex 32` works)
2. Visit `/admin/login` and sign in.
3. `/admin/gallery` to add/remove images — they appear on the public `/gallery`
   page immediately.
4. `/admin/enquiries` to see everyone who has submitted the contact/product forms.

There's no "forgot password" flow (there's no user database) — if you forget it,
just update `ADMIN_PASSWORD` in your environment variables.

## Getting enquiry email alerts

Enquiries are **always** saved and visible at `/admin/enquiries`, whether or not
email is set up. To also get an email the moment someone enquires:

1. Sign up free at [resend.com](https://resend.com)
2. Create an API key, set it as `RESEND_API_KEY`
3. No domain verification needed — it sends to your own inbox
  (`vizagelevators@gmail.com`) using Resend's shared sending address

## Deploying live (Vercel — recommended, free tier is enough)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
   Framework preset auto-detects as Next.js.
3. In the project's **Settings → Environment Variables**, add `ADMIN_PASSWORD`,
   `ADMIN_SESSION_SECRET`, and (optional) `RESEND_API_KEY`.
4. **Before your first deploy** (or any time after), go to the project's
   **Storage** tab → **Create Database** → **Blob** → connect it to this project.
   Vercel automatically adds `BLOB_READ_WRITE_TOKEN` to your environment — no
   separate signup, no copy-pasting keys. This is what makes gallery uploads
   actually persist in production.
5. Click **Deploy**.
6. To use **www.vizagelevators.com**: **Settings → Domains** → add the domain,
   then update your domain's DNS as instructed on that screen.

If you deploy without connecting Blob storage first, the site will still work,
but the admin dashboard will show a warning that uploads won't persist — connect
Blob and redeploy (or just wait for the next deploy) to fix it.

## Editing content

- **Company info** (address, phone, email): `data/company.ts`
- **Products**: `data/products.ts` — add a new object and a new page is
  automatically generated at `/products/your-slug`
- **Services**: `data/services.ts`
- **Projects**: `data/projects.ts`
- **Blog posts**: `data/blog.ts`
- **Testimonials**: `data/testimonials.ts`
- **Gallery images**: via `/admin/gallery` — no code editing needed
- **Colors/fonts/design tokens**: `tailwind.config.ts`

