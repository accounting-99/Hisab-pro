# HisabPro setup
1. supabase.com मा नयाँ project बनाउनुहोस्, `supabase-schema.sql` SQL Editor मा Run गर्नुहोस्।
2. Brevo (वा अरू SMTP) मा account र sender email verify गर्नुहोस्। Supabase → Authentication → Emails → SMTP Settings मा हाल्नुहोस्।
3. Email Templates को **Confirm signup** र **Magic Link** दुवैमा `OTP: {{ .Token }}` लेख्नुहोस्। OTP length 6 राख्नुहोस्।
4. `supabase-config.js` मा Project URL र anon key राख्नुहोस्।
5. पूरै folder HTTPS hosting (Netlify आदि) मा हाल्नुहोस्।
