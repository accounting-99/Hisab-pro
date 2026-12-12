/* HisabPro Supabase cloud service.
 * Load Supabase JS v2 first, then supabase-config.js, then this module.
 * This module intentionally contains no privileged/service-role key.
 */
(function () {
  'use strict';
  const cfg = window.HISABPRO_SUPABASE || {};
  const sdk = window.supabase;
  let client = null;
  if (sdk?.createClient && cfg.url && cfg.anonKey && !cfg.url.includes('YOUR-PROJECT')) {
    client = sdk.createClient(cfg.url, cfg.anonKey, {
      auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true }
    });
  }
  const requireClient = () => {
    if (!client) throw new Error('Supabase setup बाँकी छ। supabase-config.js मा Project URL र anon key राख्नुहोस्।');
    return client;
  };
  const api = {
    isConfigured: () => !!client,
    // Supabase Auth sends a real email OTP. Enable Email OTP in Supabase Auth settings.
    sendEmailOtp: async email => {
      const { error } = await requireClient().auth.signInWithOtp({ email: email.trim().toLowerCase(), options: { shouldCreateUser: true } });
      if (error) throw error;
      return true;
    },
    verifyEmailOtp: async (email, token) => {
      const { data, error } = await requireClient().auth.verifyOtp({ email: email.trim().toLowerCase(), token: String(token).trim(), type: 'email' });
      if (error) throw error;
      return data;
    },
    setPassword: async password => {
      if (String(password).length < 10) throw new Error('पासवर्ड कम्तीमा १० अक्षरको हुनुपर्छ।');
      const { data, error } = await requireClient().auth.updateUser({ password });
      if (error) throw error; return data;
    },
    signIn: async (email, password) => {
      const { data, error } = await requireClient().auth.signInWithPassword({ email: email.trim().toLowerCase(), password });
      if (error) throw error;
      return data;
    },
    signOut: async () => { const { error } = await requireClient().auth.signOut(); if (error) throw error; },
    currentUser: async () => { const { data, error } = await requireClient().auth.getUser(); if (error) throw error; return data.user; },
    createShop: async (name, category, ownerName) => {
      const { data, error } = await requireClient().rpc('create_shop', { shop_name:name, shop_category:category, owner_name:ownerName });
      if (error) throw error; return data;
    },
    joinShop: async (code, staffName) => {
      const { data, error } = await requireClient().rpc('join_shop_by_code', { input_code:code, staff_name:staffName });
      if (error) throw error; return data;
    },
    myShops: async () => {
      const c=requireClient(); const { data: memberships, error }=await c.from('shop_members').select('role,display_name,shops(id,dokan_code,name,category,owner_id)').order('joined_at',{ascending:true});
      if(error) throw error; return memberships || [];
    },
    listTransactions: async shopId => {
      const { data,error }=await requireClient().from('transactions').select('*').eq('shop_id',shopId).order('transaction_date',{ascending:false}).order('created_at',{ascending:false});
      if(error) throw error; return data || [];
    },
    addTransaction: async tx => {
      const user=await api.currentUser();
      const payload={shop_id:tx.shop_id,title:String(tx.title).trim(),amount:Number(tx.amount),type:tx.type,category:tx.category||'Other',transaction_date:tx.transaction_date||new Date().toISOString().slice(0,10),added_by:user.id};
      const { data,error }=await requireClient().from('transactions').insert(payload).select().single(); if(error) throw error; return data;
    },
    updateTransaction: async (id, patch) => { const { data,error }=await requireClient().from('transactions').update(patch).eq('id',id).select().single(); if(error) throw error; return data; },
    deleteTransaction: async id => { const { error }=await requireClient().from('transactions').delete().eq('id',id); if(error) throw error; },
    // Download a portable JSON backup for a shop the signed-in user can access.
    downloadBackup: async shopId => {
      const c=requireClient();
      const [{data:shop,error:e1},{data:members,error:e2},{data:tx,error:e3}]=await Promise.all([
        c.from('shops').select('id,dokan_code,name,category,created_at').eq('id',shopId).single(),
        c.from('shop_members').select('role,display_name,joined_at,user_id').eq('shop_id',shopId),
        c.from('transactions').select('*').eq('shop_id',shopId).order('transaction_date',{ascending:true})
      ]);
      if(e1||e2||e3) throw (e1||e2||e3);
      const blob=new Blob([JSON.stringify({format:'HisabProBackup',version:1,exportedAt:new Date().toISOString(),shop,members,transactions:tx},null,2)],{type:'application/json'});
      const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=`HisabPro-${shop.dokan_code}-backup-${new Date().toISOString().slice(0,10)}.json`; a.click(); URL.revokeObjectURL(url);
    },
    // Restore is additive/upsert by transaction UUID; RLS still applies. Existing rows are not deleted.
    restoreBackup: async (file, shopId) => {
      const backup=JSON.parse(await file.text());
      if(backup.format!=='HisabProBackup' || backup.version!==1 || !Array.isArray(backup.transactions)) throw new Error('यो HisabPro backup file होइन वा version मिलेन।');
      const {data:membership,error:me}=await requireClient().from('shop_members').select('role').eq('shop_id',shopId).single();
      if(me) throw me;
      if(membership.role!=='admin') throw new Error('Backup restore गर्ने अनुमति Admin लाई मात्र छ।');
      const rows=backup.transactions.map(t=>({id:t.id,shop_id:shopId,title:t.title,amount:Number(t.amount),type:t.type,category:t.category||'Other',transaction_date:t.transaction_date||t.date||new Date().toISOString().slice(0,10),added_by:t.added_by}));
      if(rows.some(r=>!r.id||!r.title||!Number.isFinite(r.amount)||r.amount<0||!['income','expense'].includes(r.type))) throw new Error('Backup मा अमान्य कारोबार भेटियो।');
      for(let i=0;i<rows.length;i+=200){const {error}=await requireClient().from('transactions').upsert(rows.slice(i,i+200),{onConflict:'id'});if(error)throw error;}
      return rows.length;
    }
  };
  window.HisabProCloud=api;
})();
