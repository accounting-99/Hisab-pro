# HisabPro — Digital Khata PWA + Supabase Cloud Upgrade

This package preserves the original HisabPro PWA (Admin/Staff UI, business patterns, styling and offline shell) and adds a Supabase cloud backend foundation.

## Original app
- Admin & Staff role selection screens
- Nepal business categories
- Dokan Code concept
- Accounting patterns: default, kirana, recondition, pharmacy
- Existing local PWA shell and assets

## Cloud upgrade files
- `supabase-schema.sql` — shops, memberships, transactions, database-side role checks and Row Level Security policies
- `supabase-config.example.js` — safe browser config template (anon/publishable key only)
- `cloud-service.js` — Supabase Auth email OTP, password login, shop create/join, shared transaction CRUD, JSON backup/restore API
- `CLOUD_SETUP_NE.md` — setup guide in Nepali

## Important deployment status
The original `app.js` remains localStorage-based. The new cloud API is included but the original UI has **not yet been fully migrated** to call it. A Supabase project must be created, the SQL run, email/SMTP configured and the UI wired to the cloud API before claiming end-to-end cloud login or cross-device sync. See `CLOUD_SETUP_NE.md`.

Never put a Supabase `service_role` key, database password or SMTP secret in browser files. Use only the anon/publishable key in `supabase-config.js`.

## Recondition accounting pattern (Mahadev) — new
- Jun dokan ko category `🏍️ मोटरसाइकल / स्कुटर रिकन्डिसन` huncha, tyo Admin/Staff le login garepachhi `patterns/mahadev/` ko pura accounting app (Stock, Purchase, Garage, Sell, Lenden, Yatayat, Rent, Capital, Profit, Daybook, Balance Sheet ...) dekhchha.
- `patterns/recondition.html` ley `patterns/mahadev/index.html` lai iframe ma kholchha; `app.js` ko `mountEmbeddedPattern()` le Dokan Code, role ra naam pass garchha.
- `🔧 अटो वर्कसप` category ma purano sano form (`patterns/workshop.html`) nai rahchha.
- Embedded copy ma Firebase login/cloud hataiyeko chha; HisabPro ko login nai gate ho. Har Dokan Code ko data alag baschha.
- **Data yahi device/browser ma matra** baschha (HisabPro ko baaki bhaag jastai). Arko phone ma Staff le Admin ko data dekhdaina — tyo ko lagi Supabase cloud wiring baaki chha.
- Mahadev ko asal (Firebase) app alag nai chalirahanchha; yesle tyo lai chhodaina.
