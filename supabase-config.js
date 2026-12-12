// आफ्नो Supabase Project URL र anon/publishable key राख्नुहोस् (service_role कहिल्यै होइन)
const HP_URL = 'https://YOUR-PROJECT.supabase.co';
const HP_KEY = 'YOUR_ANON_KEY';
window.HP_SB = window.supabase && !HP_URL.includes('YOUR-PROJECT') ? window.supabase.createClient(HP_URL, HP_KEY) : null;
