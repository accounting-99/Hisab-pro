# HisabPro Cloud Upgrade — Setup Guide (नेपाली)

यो ZIP मा Supabase cloud backend को सुरक्षित आधार, SQL schema, Email OTP helper, Dokan Code join, role-based database policies र JSON backup/restore helper थपिएको छ। तर cloud database कुनै ZIP ले आफैँ सिर्जना गर्न सक्दैन। तपाईंको आफ्नै Supabase project र config आवश्यक हुन्छ।

## 1. Supabase Project बनाउने
1. https://supabase.com मा account बनाएर New project खोल्नुहोस्।
2. Project name `HisabPro` राख्नुहोस् र बलियो database password छान्नुहोस्।
3. Project तयार भएपछि Project Settings → API बाट Project URL र `anon`/publishable key लिनुहोस्। `service_role` key कहिल्यै browser मा नराख्नुहोस्।

## 2. Database र permissions सेट गर्ने
1. Supabase → SQL Editor → New query खोल्नुहोस्।
2. यस ZIP को `supabase-schema.sql` पूरै copy गरेर Run गर्नुहोस्।
3. यसले shops, shop_members, transactions tables, RLS policies, Admin/Staff role checks, `create_shop` र `join_shop_by_code` RPC बनाउँछ।

## 3. Real Email OTP
1. Supabase → Authentication → Providers → Email मा Email provider enable गर्नुहोस्।
2. Email OTP enable/Email confirmations settings आफ्नो आवश्यकता अनुसार मिलाउनुहोस्।
3. Authentication → URL Configuration मा deploy भएको site URL र redirect URLs थप्नुहोस्।
4. Production मा SMTP provider configure गर्नुहोस्; default email service को rate limits हुन सक्छन्।
5. OTP अब Supabase Auth बाट इमेलमा आउँछ; frontend ले OTP आफैँ generate वा देखाउँदैन।

## 4. Frontend config
1. `supabase-config.example.js` को duplicate बनाएर नाम `supabase-config.js` राख्नुहोस्।
2. `url` र `anonKey` मा आफ्नो Project URL र anon/publishable key राख्नुहोस्।
3. HTML मा `app.js` भन्दा अगाडि यी scripts थप्नुहोस्:

```html
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script src="supabase-config.js"></script>
<script src="cloud-service.js"></script>
```

4. `cloud-service.js` बाट उपलब्ध API `window.HisabProCloud` हो। उदाहरण:

```js
await HisabProCloud.sendEmailOtp('you@example.com');
await HisabProCloud.verifyEmailOtp('you@example.com', '123456');
await HisabProCloud.signIn('you@example.com', 'your-password');
const shop = await HisabProCloud.createShop('My Pasal', 'Kirana', 'Owner');
await HisabProCloud.joinShop('DK-XXXXXXXX', 'Staff Name');
const rows = await HisabProCloud.listTransactions(shop.shop_id);
```

## 5. Backup र Restore
- `HisabProCloud.downloadBackup(shopId)` ले JSON backup download गर्छ।
- `HisabProCloud.restoreBackup(file, shopId)` ले Admin मात्रले backup का कारोबार restore गर्न दिन्छ। Restore additive/upsert हो; हालको database बाट अरू कारोबार हटाउँदैन।
- Backup file सुरक्षित ठाउँमा राख्नुहोस्। यसमा पसलका वित्तीय विवरण हुन्छन्।

## 6. महत्त्वपूर्ण अवस्था / अझै गर्नुपर्ने integration
- पुरानो `app.js` अहिले localStorage-д आधारित хэвमै छ। यस ZIP मा थपिएको `cloud-service.js` cloud API layer हो; पुरानो UI को login, registration, transaction form, profile र dashboard लाई यस API सँग जोड्ने काम अझै आवश्यक छ। त्यसैले scripts थपेर मात्रै पुरानो UI cloud-sync भएको ठान्नु हुँदैन।
- Supabase project URL/key नदिई real OTP, cloud sync वा account creation लाई end-to-end test गर्न सकिँदैन।
- Admin transaction delete गर्न सक्छ; Staff ले shared shop transactions पढ्न/थप्न/अपडेट गर्न सक्छ। Shop settings र staff membership management थप्ने UI छुट्टै wiring चाहिन्छ।
- Browser-side backup भनेको export/restore हो, automatic scheduled cloud backup होइन। Supabase project मा database backups/PITR उपलब्धता plan अनुसार छुट्टै enable गर्नुपर्छ।
- सार्वजनिक रूपमा deploy गर्नु अघि पुरानो localStorage password/session implementation हटाएर Supabase Auth लाई मात्र session authority बनाउनुहोस्।

## सुरक्षा नोट
यो frontend static hosting का लागि हो। Database access RLS बाट enforce हुन्छ। कुनै पनि अवस्थामा `service_role` secret key, database password वा SMTP password frontend file मा नराख्नुहोस्।
