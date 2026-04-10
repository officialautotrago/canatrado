# CANATRADO — NEXT.JS DEPLOYMENT GUIDE
# Stack: Next.js 14 (App Router) · TypeScript · Vercel Postgres · Nodemailer
# Estimated setup time: ~1 hour first time, 5 mins after that.

═══════════════════════════════════════════════════════════════
 PROJECT STRUCTURE
═══════════════════════════════════════════════════════════════

  canatrado/
  ├── app/
  │   ├── layout.tsx              ← Root layout + global CSS
  │   ├── globals.css             ← Design system (CSS vars, fonts)
  │   ├── page.tsx                ← Landing page (assembles components)
  │   ├── admin/
  │   │   ├── layout.tsx          ← Admin layout (isolated from main)
  │   │   ├── page.tsx            ← Admin dashboard SPA
  │   │   └── admin.module.css
  │   └── api/
  │       ├── health/route.ts
  │       ├── init/route.ts       ← DB init (disabled by default)
  │       ├── submit/
  │       │   ├── buyer/route.ts
  │       │   ├── supplier/route.ts
  │       │   └── partner/route.ts
  │       └── admin/
  │           ├── login/route.ts
  │           ├── stats/route.ts
  │           ├── leads/[type]/route.ts
  │           └── export/[type]/route.ts
  ├── components/                 ← All UI components with CSS Modules
  ├── lib/
  │   ├── db.ts                   ← PostgreSQL pool + schema
  │   ├── mailer.ts               ← Email notifications
  │   ├── auth.ts                 ← JWT helpers
  │   └── utils.ts                ← Validation, sanitisation, constants
  ├── package.json
  ├── next.config.js
  ├── tsconfig.json
  ├── vercel.json
  └── .env.example


═══════════════════════════════════════════════════════════════
 STEP 1 — INSTALL DEPENDENCIES
═══════════════════════════════════════════════════════════════

  npm install


═══════════════════════════════════════════════════════════════
 STEP 2 — VERCEL POSTGRES
═══════════════════════════════════════════════════════════════

1. vercel.com → your project → Storage → Create Database → Postgres
2. Name it: canatrado-db
3. Connect to Project — Vercel auto-injects POSTGRES_URL and friends.

No manual SQL needed — the app creates its own tables on first run.


═══════════════════════════════════════════════════════════════
 STEP 3 — ENVIRONMENT VARIABLES
═══════════════════════════════════════════════════════════════

Copy .env.example to .env.local for local dev. In Vercel, add all
variables under Project → Settings → Environment Variables.

Required variables:

  POSTGRES_URL           → auto-filled by Vercel Postgres

  SMTP_HOST              → e.g. smtp.zoho.com
  SMTP_PORT              → 587
  SMTP_SECURE            → false
  SMTP_USER              → admin@canatrado.com
  SMTP_PASS              → your app password

  EMAIL_BUYERS           → importfromcanada@canatrado.com
  EMAIL_SUPPLIERS        → exportfromcanada@canatrado.com
  EMAIL_PARTNERS         → partners@canatrado.com
  EMAIL_TRADE            → trade@canatrado.com
  EMAIL_ADMIN            → admin@canatrado.com

  ADMIN_USERNAME         → canatrado_admin

  ADMIN_PASSWORD_HASH    → bcrypt hash (recommended)
    Generate:
      node -e "require('bcryptjs').hash('YourPassword!',12).then(console.log)"

  ADMIN_PASSWORD         → plain fallback (only if HASH not set)

  JWT_SECRET             → random 32+ char hex string
    Generate:
      node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

  JWT_EXPIRES_IN         → 8h

  NEXT_PUBLIC_SITE_URL   → https://canatrado.com
  INIT_ENABLED           → true  (first deploy only — remove after)


═══════════════════════════════════════════════════════════════
 STEP 4 — DEPLOY TO VERCEL
═══════════════════════════════════════════════════════════════

Option A — GitHub (recommended):
  git init && git add . && git commit -m "Initial commit"
  # Push to GitHub, then import in Vercel dashboard.
  # Every git push auto-deploys.

Option B — Vercel CLI:
  npm i -g vercel
  vercel login
  vercel --prod


═══════════════════════════════════════════════════════════════
 STEP 5 — INITIALISE THE DATABASE (ONE TIME ONLY)
═══════════════════════════════════════════════════════════════

1. Set INIT_ENABLED=true in Vercel env vars (do this before deploy).
2. After deploy, visit:
   https://your-app.vercel.app/api/init?secret=YOUR_JWT_SECRET
3. You should see: {"success":true,"message":"Database initialised..."}
4. Remove INIT_ENABLED from Vercel env vars immediately.

The endpoint returns 404 when INIT_ENABLED is not "true".


═══════════════════════════════════════════════════════════════
 STEP 6 — UPDATE WHATSAPP NUMBER
═══════════════════════════════════════════════════════════════

Search for 16472001234 in:
  - components/WhatsAppButton.tsx
  - components/Footer.tsx

Replace with your real WhatsApp number (digits only, no + or spaces).
Format: country code + number → e.g. 12896001234


═══════════════════════════════════════════════════════════════
 URLS
═══════════════════════════════════════════════════════════════

  /                         Landing page
  /admin                    Admin dashboard (login required)
  /api/health               Health check
  /api/submit/buyer         POST — submit buyer inquiry
  /api/submit/supplier      POST — submit supplier registration
  /api/submit/partner       POST — submit partnership request
  /api/admin/login          POST — get JWT token
  /api/admin/stats          GET  — dashboard stats
  /api/admin/leads/[type]   GET  — list leads; PATCH?id=… — update status
  /api/admin/export/[type]  GET  — download CSV
  /api/init                 GET  — initialise DB (INIT_ENABLED=true required)


═══════════════════════════════════════════════════════════════
 LOCAL DEVELOPMENT
═══════════════════════════════════════════════════════════════

  cp .env.example .env.local
  # Fill in your local Postgres URL and SMTP creds
  npm run dev
  # → http://localhost:3000

  Admin dashboard: http://localhost:3000/admin


═══════════════════════════════════════════════════════════════
 SECURITY NOTES
═══════════════════════════════════════════════════════════════

  ✅ Admin password bcrypt-hashed via ADMIN_PASSWORD_HASH
  ✅ /api/init disabled by default (returns 404)
  ✅ Login has timing-safe comparison + random delay on failure
  ✅ All user inputs sanitised before DB insertion
  ✅ All user data HTML-escaped in admin page (XSS protection)
  ✅ JWT tokens expire after 8h, validated on dashboard load
  ✅ Admin page excluded from search engine indexing


Built by the Canatrado founding team. 🍁
