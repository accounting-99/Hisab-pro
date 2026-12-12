const DOKAN_TX_PREFIX = 'hisabpro_dokan_tx_';
const USERS_KEY = 'hisabpro_users_v2';
const DOKANS_KEY = 'hisabpro_dokans_v2';
const SESSION_KEY = 'hisabpro_active_session_v2';
const PASAL_KEY = 'hisabpro_selected_pasal_v2';

const NEPAL_PASAL_LIST = [
  { emoji: '🛒', ne: 'किराना पसल', en: 'Kirana / Grocery Pasal' },
  { emoji: '🏪', ne: 'डिपार्टमेन्टल स्टोर / मार्ट', en: 'Mart & Departmental Store' },
  { emoji: '🏍️', ne: 'मोटरसाइकल / स्कुटर रिकन्डिसन', en: 'Bike & Scooter Recondition' },
  { emoji: '🔧', ne: 'मोटरसाइकल / अटो वर्कसप', en: 'Bike & Auto Workshop' },
  { emoji: '⛽', ne: 'पेट्रोल पम्प / आयल स्टोर', en: 'Petrol Pump & Oil Pasal' },
  { emoji: '🍵', ne: 'चिया तथा खाजा पसल', en: 'Chiaya & Khaja Pasal' },
  { emoji: '🍽️', ne: 'होटल, रेस्टुरेन्ट तथा भोजनालय', en: 'Hotel & Restaurant' },
  { emoji: '🥖', ne: 'बेकरी तथा मिठाई पसल', en: 'Bakery & Mithai Pasal' },
  { emoji: '💊', ne: 'फार्मेसी / औषधि पसल', en: 'Pharmacy & Medical Pasal' },
  { emoji: '🏥', ne: 'क्लिनिक / पोलिक्लिनिक / ल्याब', en: 'Clinic & Diagnostic Lab' },
  { emoji: '📱', ne: 'मोबाइल तथा ग्याजेट पसल', en: 'Mobile & Gadget Pasal' },
  { emoji: '💡', ne: 'इलेक्ट्रोनिक्स तथा बिजुली पसल', en: 'Electronics & Electrical Pasal' },
  { emoji: '🏗️', ne: 'हार्डवेयर तथा निर्माण सामग्री', en: 'Hardware & Building Materials' },
  { emoji: '🪑', ne: 'फर्निचर तथा काठ पसल', en: 'Furniture & Wood Pasal' },
  { emoji: '👕', ne: 'लत्ताकपडा / फेन्सी पसल', en: 'Clothing & Fancy Pasal' },
  { emoji: '👠', ne: 'जुत्ता चप्पल पसल', en: 'Shoes & Footwear Pasal' },
  { emoji: '💍', ne: 'सुनचाँदी तथा गरगहना पसल', en: 'Jewellery Pasal' },
  { emoji: '📚', ne: 'किताब, स्टेसनरी तथा कपी पसल', en: 'Book & Stationery Pasal' },
  { emoji: '🌾', ne: 'कृषि सामग्री तथा मल बीउ पसल', en: 'Krishi Samagri & Agro Pasal' },
  { emoji: '🥛', ne: 'डेरी तथा दूध पसल', en: 'Dairy & Milk Pasal' },
  { emoji: '🥩', ne: 'मासु पसल (खसी / कुखुरा / माछा)', en: 'Meat & Poultry Pasal' },
  { emoji: '🥦', ne: 'तरकारी तथा फलफूल पसल', en: 'Sabji & Fruits Pasal' },
  { emoji: '💇', ne: 'सैलुन तथा ब्युटी पार्लर', en: 'Salon & Beauty Parlour' },
  { emoji: '🖨️', ne: 'साइबर, फोटो स्टुडियो तथा प्रिन्टिङ', en: 'Cyber, Photo & Printing Pasal' },
  { emoji: '🏦', ne: 'रेमिट्यान्स, मनी ट्रान्सफर तथा बैंकिङ', en: 'Remittance & Money Transfer' },
  { emoji: '🧳', ne: 'ट्राभल, टिकट तथा टुर एजेन्सी', en: 'Travel & Ticketing Pasal' },
  { emoji: '🏋️', ne: 'जिम, फिटनेस तथा खेलकुद पसल', en: 'Gym & Sports Pasal' },
  { emoji: '💐', ne: 'गिफ्ट, खेलौना तथा फूल पसल', en: 'Gift, Toy & Flower Pasal' },
  { emoji: '📦', ne: 'होलसेल तथा सप्लायर्स', en: 'Wholesale & Suppliers' },
  { emoji: '✨', ne: 'अन्य पसल / व्यवसाय', en: 'Other Pasal / Business' }
];

const PASAL_PATTERN_FILES = {
  '🛒 किराना पसल': 'patterns/kirana.html',
  '🏪 डिपार्टमेन्टल स्टोर / मार्ट': 'patterns/kirana.html',
  '🏍️ मोटरसाइकल / स्कुटर रिकन्डिसन': 'patterns/recondition.html',
  '🔧 मोटरसाइकल / अटो वर्कसप': 'patterns/workshop.html',
  '💊 फार्मेसी / औषधि पसल': 'patterns/pharmacy.html',
  '🏥 क्लिनिक / पोलिक्लिनिक / ल्याब': 'patterns/pharmacy.html'
};

const CATEGORY_COLORS = {
  'Food & Tea': '#f59e0b',
  'Business / Stock': '#6366f1',
  'Travel & Fuel': '#06b6d4',
  'Bills & Rent': '#ec4899',
  'Sales / Salary': '#10b981',
  'Other': '#a855f7'
};

const CATEGORY_ICONS = {
  'Food & Tea': '🍔',
  'Business / Stock': '📦',
  'Travel & Fuel': '🛵',
  'Bills & Rent': '⚡',
  'Sales / Salary': '💵',
  'Other': '✨'
};

let users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
let dokans = JSON.parse(localStorage.getItem(DOKANS_KEY)) || [];
let activeUser = null;
let selectedPasal = localStorage.getItem(PASAL_KEY) || '';

let selectedRegisterRole = 'admin';
let generatedOtp = '';
let verifiedEmail = '';

let currentType = 'expense';
let currentFilter = 'all';

const welcomeScreen = document.getElementById('welcome-screen');
const pasalScreen = document.getElementById('pasal-screen');
const registerScreen = document.getElementById('register-screen');
const loginScreen = document.getElementById('login-screen');
const profileModal = document.getElementById('profile-modal');
const mainApp = document.getElementById('main-app');

const welcomeNextBtn = document.getElementById('welcome-next-btn');
const backToWelcomeFromPasalBtn = document.getElementById('back-to-welcome-from-pasal-btn');
const pasalSearchInput = document.getElementById('pasal-search-input');
const pasalListEl = document.getElementById('pasal-list');
const selectedPasalLabel = document.getElementById('selected-pasal-label');
const pasalContinueBtn = document.getElementById('pasal-continue-btn');
const pasalGoToLoginBtn = document.getElementById('pasal-go-to-login-btn');

const backToPasalBtn = document.getElementById('back-to-pasal-btn');
const regRoleBadge = document.getElementById('reg-role-badge');
const regMainHeading = document.getElementById('reg-main-heading');
const regPasalSubtitle = document.getElementById('reg-pasal-subtitle');
const roleBtnAdmin = document.getElementById('role-btn-admin');
const roleBtnStaff = document.getElementById('role-btn-staff');

const stepPill1 = document.getElementById('step-pill-1');
const stepPill2 = document.getElementById('step-pill-2');
const stepPill3 = document.getElementById('step-pill-3');

const regEmailInput = document.getElementById('reg-email');
const sendOtpBtn = document.getElementById('send-otp-btn');
const otpStatusMsg = document.getElementById('otp-status-msg');
const otpInputSection = document.getElementById('otp-input-section');
const regOtpCodeInput = document.getElementById('reg-otp-code');
const verifyOtpBtn = document.getElementById('verify-otp-btn');

const registerForm = document.getElementById('register-form');
const verifiedEmailBanner = document.getElementById('verified-email-banner');
const pasalTypeGroup = document.getElementById('pasal-type-group');
const regPasalTypeInput = document.getElementById('reg-pasal-type');
const adminPasalNameGroup = document.getElementById('admin-pasal-name-group');
const regPasalNameInput = document.getElementById('reg-pasal-name');
const regNameLabel = document.getElementById('reg-name-label');
const regOwnerNameInput = document.getElementById('reg-owner-name');
const regPasswordInput = document.getElementById('reg-password');
const createAccountSubmitBtn = document.getElementById('create-account-submit-btn');
const createAccountBtnText = document.getElementById('create-account-btn-text');

const goToLoginBtn = document.getElementById('go-to-login-btn');
const backToRegisterBtn = document.getElementById('back-to-register-btn');
const goToRegisterBtn = document.getElementById('go-to-register-btn');
const loginForm = document.getElementById('login-form');

const openProfileBtn = document.getElementById('open-profile-btn');
const heroCodeChip = document.getElementById('hero-code-chip');
const closeProfileBtn = document.getElementById('close-profile-btn');
const profileRoleBadge = document.getElementById('profile-role-badge');
const profileHeading = document.getElementById('profile-heading');
const profUserName = document.getElementById('prof-user-name');
const profUserEmail = document.getElementById('prof-user-email');
const profUserRole = document.getElementById('prof-user-role');
const profDokanName = document.getElementById('prof-dokan-name');
const profDokanCategory = document.getElementById('prof-dokan-category');
const adminCodePanel = document.getElementById('admin-code-panel');
const profDokanCode = document.getElementById('prof-dokan-code');
const copyDokanCodeBtn = document.getElementById('copy-dokan-code-btn');
const profPatternFile = document.getElementById('prof-pattern-file');
const adminHtmlFileInput = document.getElementById('admin-html-file-input');
const resetPatternHtmlBtn = document.getElementById('reset-pattern-html-btn');
const staffDokanPanel = document.getElementById('staff-dokan-panel');
const staffLinkDokanForm = document.getElementById('staff-link-dokan-form');
const staffDokanCodeInput = document.getElementById('staff-dokan-code-input');

const logoutBtn = document.getElementById('logout-btn');
const headerUserTitle = document.getElementById('header-user-title');
const pasalBadgePill = document.getElementById('pasal-badge-pill');
const staffLockCard = document.getElementById('staff-lock-card');
const quickStaffCodeForm = document.getElementById('quick-staff-code-form');
const quickStaffCodeInput = document.getElementById('quick-staff-code-input');
const dokanWorkspace = document.getElementById('dokan-workspace');

const netBalanceEl = document.getElementById('net-balance');
const totalIncomeEl = document.getElementById('total-income');
const totalExpenseEl = document.getElementById('total-expense');
const txListEl = document.getElementById('tx-list');
const searchInput = document.getElementById('search-input');
const categoryBar = document.getElementById('category-bar');
const categoryLegend = document.getElementById('category-legend');
const expenseRatioText = document.getElementById('expense-ratio-text');
const toastEl = document.getElementById('toast');

function generateUniqueDokanCode() {
  let code = '';
  do {
    code = 'DK-' + Math.floor(100000 + Math.random() * 900000);
  } while (dokans.some(d => d.code === code));
  return code;
}

function getActiveDokan() {
  if (!activeUser || !activeUser.dokanCode) return null;
  return dokans.find(d => d.code === activeUser.dokanCode) || null;
}

const txCache = {};
const sb = window.HP_SB;
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const fail = e => { console.error(e); showToast('⚠️ ' + (e.message || 'इन्टरनेट/Cloud error')); };
const must = r => { if (r.error) throw r.error; return r.data; };
function getDokanTransactions(code) { return txCache[code] || []; }
async function pullTx() {
  const d = getActiveDokan(); if (!d) return;
  const rows = must(await sb.from('recs').select('data').eq('shop_id', d.id).eq('kind', 'tx').limit(5000));
  txCache[d.code] = rows.map(r => r.data).sort((a, b) => b.id - a.id);
  render();
}
async function saveDokanTransactions(code, list) {
  const d = getActiveDokan(); if (!d) return;
  const old = getDokanTransactions(code); txCache[code] = list;
  try {
    const had = new Set(old.map(t => t.id)), keep = new Set(list.map(t => t.id));
    const add = list.filter(t => !had.has(t.id)).map(t => ({ shop_id: d.id, kind: 'tx', id: String(t.id), data: t }));
    const gone = old.filter(t => !keep.has(t.id)).map(t => String(t.id));
    if (add.length) must(await sb.from('recs').insert(add));
    if (gone.length) must(await sb.from('recs').delete().eq('shop_id', d.id).eq('kind', 'tx').in('id', gone));
  } catch (e) { fail(e); }
  pullTx().catch(fail);
}
async function loadSession() {
  const { data } = await sb.auth.getSession(); const u = data.session?.user;
  if (!u || !u.user_metadata.role) return false;
  const m = must(await sb.from('shop_members').select('role,status,shops(id,dokan_code,name,category)').eq('user_id', u.id).limit(1))[0];
  const s = m && m.status === 'approved' ? m.shops : null;
  dokans = s ? [{ id: s.id, code: s.dokan_code, dokanName: s.name, pasalCategory: s.category }] : [];
  activeUser = { id: u.id, email: u.email, name: u.user_metadata.name, role: m ? m.role : u.user_metadata.role, dokanCode: s ? s.dokan_code : '' };
  if (s) await pullTx();
  return true;
}

function getPatternFileForDokan(dokan) {
  if (!dokan) return 'patterns/default.html';
  if (dokan.patternFile) return dokan.patternFile;
  return PASAL_PATTERN_FILES[dokan.pasalCategory] || 'patterns/default.html';
}

async function loadDokanAccountingPattern(dokan) {
  const container = document.getElementById('dynamic-pattern-container');
  if (!container || !dokan) return;

  let htmlContent = '';
  if (dokan.customPatternHtml) {
    htmlContent = dokan.customPatternHtml;
  } else {
    const filePath = getPatternFileForDokan(dokan);
    try {
      const res = await fetch(filePath);
      if (!res.ok) throw new Error('Not found');
      htmlContent = await res.text();
    } catch (err) {
      try {
        const fb = await fetch('patterns/default.html');
        htmlContent = await fb.text();
      } catch (e2) {
        htmlContent = `
          <div class="type-switcher">
            <button type="button" class="type-btn active-expense" data-type="expense" id="btn-type-expense">💸 खर्च (Expense)</button>
            <button type="button" class="type-btn" data-type="income" id="btn-type-income">💰 आम्दानी (Income)</button>
          </div>
          <form id="tx-form" data-pattern="default">
            <div class="input-row">
              <div class="input-group flex-2">
                <label for="tx-title">विवरण (Description)</label>
                <input type="text" id="tx-title" placeholder="विवरण..." required />
              </div>
              <div class="input-group flex-1">
                <label for="tx-amount">रकम (Rs.)</label>
                <input type="number" id="tx-amount" placeholder="500" min="1" step="any" required />
              </div>
            </div>
            <div class="input-row">
              <div class="input-group">
                <label for="tx-category">Category</label>
                <select id="tx-category">
                  <option value="Business / Stock">📦 Business / Stock</option>
                  <option value="Sales / Salary">💵 Sales / Salary</option>
                  <option value="Food & Tea">🍔 Food & Tea</option>
                  <option value="Travel & Fuel">🛵 Travel & Fuel</option>
                  <option value="Bills & Rent">⚡ Bills & Rent</option>
                  <option value="Other">✨ Other</option>
                </select>
              </div>
              <div class="input-group">
                <label for="tx-date">मिति (Date)</label>
                <input type="date" id="tx-date" required />
              </div>
            </div>
            <button type="submit" class="submit-btn" id="submit-tx-btn"><span>+ हिसाब जोड्नुहोस्</span></button>
          </form>
        `;
      }
    }
  }

  container.innerHTML = htmlContent;
  mountEmbeddedPattern(container, dokan);
  bindDynamicPatternForm(dokan);
}

/* Full accounting app (iframe) wala pattern: Dokan Code, role ra naam pass garera kholne.
   Data har Dokan Code ko alag baschha (iframe bhitra namespace). */
function mountEmbeddedPattern(container, dokan) {
  const box = container.querySelector('[data-embed-src]');
  document.body.classList.toggle('embedded-pattern', !!box);
  if (!box) return;
  const frame = box.querySelector('iframe');
  const params = new URLSearchParams({
    dokan: dokan.code,
    role: activeUser && activeUser.role === 'admin' ? 'admin' : 'staff',
    name: (activeUser && activeUser.name) || 'User',
    shop: dokan.dokanName || ''
  });
  frame.src = box.dataset.embedSrc + '?' + params.toString();
  const fsBtn = box.querySelector('#embed-fs-btn');
  if (fsBtn) {
    fsBtn.addEventListener('click', () => {
      const full = box.classList.toggle('embed-full');
      document.body.classList.toggle('embed-locked', full);
      fsBtn.textContent = full ? '✕ Close' : '⛶ Full screen';
    });
  }
}

function bindDynamicPatternForm(dokan) {
  const container = document.getElementById('dynamic-pattern-container');
  const form = container.querySelector('#tx-form');
  const dateInput = container.querySelector('#tx-date');
  const btnExpense = container.querySelector('#btn-type-expense');
  const btnIncome = container.querySelector('#btn-type-income');

  currentType = 'expense';
  if (dateInput) dateInput.value = new Date().toISOString().slice(0, 10);

  if (btnExpense && btnIncome) {
    btnExpense.addEventListener('click', () => {
      currentType = 'expense';
      btnExpense.className = 'type-btn active-expense';
      btnIncome.className = 'type-btn';
    });
    btnIncome.addEventListener('click', () => {
      currentType = 'income';
      btnIncome.className = 'type-btn active-income';
      btnExpense.className = 'type-btn';
    });
  }

  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const patternType = form.dataset.pattern || 'default';
    const amountEl = form.querySelector('#tx-amount');
    const categoryEl = form.querySelector('#tx-category');
    const amount = parseFloat(amountEl ? amountEl.value : 0);
    const category = categoryEl ? categoryEl.value : 'Other';
    const date = dateInput ? dateInput.value : new Date().toISOString().slice(0, 10);

    let title = '';
    if (patternType === 'recondition') {
      const model = (form.querySelector('#rec-bike-model')?.value || '').trim();
      const plate = (form.querySelector('#rec-plate-no')?.value || '').trim();
      const party = (form.querySelector('#rec-party')?.value || '').trim();
      title = `${model}${plate ? ' [' + plate + ']' : ''}${party ? ' — ' + party : ''}`;
    } else if (patternType === 'kirana') {
      const item = (form.querySelector('#kir-item')?.value || '').trim();
      const mode = form.querySelector('#kir-payment-mode')?.value || '';
      const cust = (form.querySelector('#kir-customer')?.value || '').trim();
      title = `${item} (${mode}${cust ? ' • ' + cust : ''})`;
    } else if (patternType === 'pharmacy') {
      title = (form.querySelector('#phar-medicine')?.value || '').trim();
    } else {
      title = (form.querySelector('#tx-title')?.value || '').trim();
    }

    if (!title || isNaN(amount) || amount <= 0) {
      return showToast('⚠️ कृपया विवरण र सही रकम भर्नुहोस्!');
    }

    const list = getDokanTransactions(dokan.code);
    const roleTag = activeUser.role === 'admin' ? 'Admin' : 'Staff';
    list.unshift({
      id: Date.now(),
      title,
      amount,
      type: currentType,
      category,
      patternType,
      date,
      addedBy: `${activeUser.name} (${roleTag})`
    });

    saveDokanTransactions(dokan.code, list);
    render();
    form.reset();
    if (dateInput) dateInput.value = new Date().toISOString().slice(0, 10);
    showToast(currentType === 'income' ? '💰 आम्दानी थपियो!' : '💸 खर्च रेकर्ड भयो!');
  });
}

if (adminHtmlFileInput) {
  adminHtmlFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    const dokan = getActiveDokan();
    if (!file || !dokan || activeUser.role !== 'admin') return;
    const reader = new FileReader();
    reader.onload = () => {
      dokan.customPatternHtml = reader.result;
      dokan.customFileName = file.name;
      saveDokans();
      if (profPatternFile) profPatternFile.textContent = `Custom: ${file.name}`;
      loadDokanAccountingPattern(dokan);
      showToast(`✅ "${file.name}" Accounting Pattern सेट भयो!`);
    };
    reader.readAsText(file);
  });
}

if (resetPatternHtmlBtn) {
  resetPatternHtmlBtn.addEventListener('click', () => {
    const dokan = getActiveDokan();
    if (!dokan || activeUser.role !== 'admin') return;
    delete dokan.customPatternHtml;
    delete dokan.customFileName;
    saveDokans();
    if (profPatternFile) profPatternFile.textContent = getPatternFileForDokan(dokan);
    loadDokanAccountingPattern(dokan);
    showToast('🔄 Default HTML Pattern पुनर्स्थापित भयो');
  });
}

function setOverlayVisibility(overlayEl, visible) {
  if (visible) {
    overlayEl.classList.remove('hide');
    overlayEl.setAttribute('aria-hidden', 'false');
    overlayEl.scrollTop = 0;
  } else {
    overlayEl.classList.add('hide');
    overlayEl.setAttribute('aria-hidden', 'true');
  }
}

function openScreen(screenName) {
  setOverlayVisibility(welcomeScreen, screenName === 'welcome');
  setOverlayVisibility(pasalScreen, screenName === 'pasal');
  setOverlayVisibility(registerScreen, screenName === 'register');
  setOverlayVisibility(loginScreen, screenName === 'login');
  setOverlayVisibility(profileModal, screenName === 'profile');

  if (screenName === 'register') syncRoleAndPasalUI();
  if (screenName === 'profile') renderProfileModal();

  if (screenName === 'app') {
    mainApp.classList.remove('app-hidden');
    mainApp.classList.add('app-visible');
    refreshDashboardState();
  } else {
    mainApp.classList.add('app-hidden');
    mainApp.classList.remove('app-visible');
  }
}

function syncRoleAndPasalUI() {
  const isAdmin = selectedRegisterRole === 'admin';
  roleBtnAdmin.classList.toggle('active', isAdmin);
  roleBtnStaff.classList.toggle('active', !isAdmin);

  const pasalLabel = selectedPasal || 'अन्य पसल / व्यवसाय';
  regPasalTypeInput.value = pasalLabel;

  if (isAdmin) {
    regRoleBadge.textContent = '🛡️ Admin Account';
    regMainHeading.textContent = 'Create Admin Account';
    regPasalSubtitle.textContent = `"${pasalLabel}" को Admin खाता बनाउनुहोस् (बनेपछि Dokan Code मिल्छ)`;
    pasalTypeGroup.classList.remove('hide');
    adminPasalNameGroup.classList.remove('hide');
    regPasalNameInput.required = true;
    regNameLabel.textContent = 'सञ्चालक / मालिकको नाम (Owner Name)';
    regOwnerNameInput.placeholder = 'जस्तै: GK Bhandari';
    createAccountBtnText.textContent = 'Create Admin Account →';
  } else {
    regRoleBadge.textContent = '👷 Staff Account';
    regMainHeading.textContent = 'Create Staff Account';
    regPasalSubtitle.textContent = 'पहिले इमेल OTP भेरिफाइ गरेर Staff खाता बनाउनुहोस्, त्यसपछि Dokan Code जोड्नुहोला';
    pasalTypeGroup.classList.add('hide');
    adminPasalNameGroup.classList.add('hide');
    regPasalNameInput.required = false;
    regNameLabel.textContent = 'कर्मचारीको नाम (Staff Name)';
    regOwnerNameInput.placeholder = 'जस्तै: Ramesh Thapa';
    createAccountBtnText.textContent = 'Create Staff Account →';
  }

  const isUnlocked = Boolean(verifiedEmail && verifiedEmail === regEmailInput.value.trim().toLowerCase());
  lockDetailsForm(!isUnlocked);
}

roleBtnAdmin.addEventListener('click', () => {
  selectedRegisterRole = 'admin';
  syncRoleAndPasalUI();
});

roleBtnStaff.addEventListener('click', () => {
  selectedRegisterRole = 'staff';
  syncRoleAndPasalUI();
});

function lockDetailsForm(locked) {
  registerForm.classList.toggle('locked-form', locked);
  registerForm.classList.toggle('unlocked', !locked);
  registerForm.setAttribute('aria-disabled', String(locked));
  regPasalNameInput.disabled = locked || selectedRegisterRole !== 'admin';
  regOwnerNameInput.disabled = locked;
  regPasswordInput.disabled = locked;
  createAccountSubmitBtn.disabled = locked;
}

function resetOtpVerificationState() {
  generatedOtp = '';
  verifiedEmail = '';
  otpInputSection.classList.add('hide');
  regOtpCodeInput.value = '';
  otpStatusMsg.textContent = 'इमेल राखेर OTP पठाउनुहोस् (OTP कोड स्क्रिनमा देखाइन्छ)';
  verifiedEmailBanner.className = 'verified-email-badge';
  verifiedEmailBanner.textContent = '🔒 Email र OTP Verify गरेपछि तलको विवरण फारम खुल्छ';
  stepPill1.className = 'step-pill active';
  stepPill2.className = 'step-pill';
  stepPill3.className = 'step-pill';
  lockDetailsForm(true);
}

regEmailInput.addEventListener('input', () => {
  const currentVal = regEmailInput.value.trim().toLowerCase();
  if (verifiedEmail && currentVal !== verifiedEmail) resetOtpVerificationState();
});

sendOtpBtn.addEventListener('click', async () => {
  const email = regEmailInput.value.trim().toLowerCase();
  if (!email.includes('@')) return showToast('⚠️ सही इमेल राख्नुहोस्!');
  sendOtpBtn.disabled = true;
  try {
    must(await sb.auth.signInWithOtp({ email, options: { shouldCreateUser: true } }));
    otpInputSection.classList.remove('hide');
    otpStatusMsg.textContent = `📩 ${email} मा OTP पठाइयो। Inbox/Spam हेर्नुहोस्।`;
  } catch (e) { fail(e); }
  sendOtpBtn.disabled = false;
});
verifyOtpBtn.addEventListener('click', async () => {
  const email = regEmailInput.value.trim().toLowerCase();
  try {
    must(await sb.auth.verifyOtp({ email, token: regOtpCodeInput.value.trim(), type: 'email' }));
    verifiedEmail = email;
    stepPill1.className = stepPill2.className = 'step-pill done';
    stepPill3.className = 'step-pill active';
    verifiedEmailBanner.className = 'verified-email-badge verified';
    verifiedEmailBanner.textContent = `✅ Verified Email: ${email}`;
    lockDetailsForm(false);
  } catch (e) { fail(e); }
});

function renderProfileModal() {
  if (!activeUser) return;
  const dokan = getActiveDokan();
  const isAdmin = activeUser.role === 'admin';

  profileRoleBadge.textContent = isAdmin ? '🛡️ Admin Profile' : '👷 Staff Profile';
  profileHeading.textContent = isAdmin ? 'Admin Profile & Dokan Code' : 'Staff Profile & Dokan Link';
  profUserName.textContent = activeUser.name || '-';
  profUserEmail.textContent = activeUser.email || '-';
  profUserRole.textContent = isAdmin ? 'Admin (मालिक)' : 'Staff (कर्मचारी)';

  if (dokan) {
    profDokanName.textContent = dokan.dokanName;
    profDokanCategory.textContent = dokan.pasalCategory || '-';
  } else {
    profDokanName.textContent = 'अझै दोकान जोडिएको छैन';
    profDokanCategory.textContent = '-';
  }

  if (isAdmin) {
    renderStaffList().catch(fail);
    adminCodePanel.classList.remove('hide');
    staffDokanPanel.classList.add('hide');
    profDokanCode.textContent = activeUser.dokanCode || '-';
    if (profPatternFile) {
      profPatternFile.textContent = dokan?.customFileName
        ? `Custom: ${dokan.customFileName}`
        : getPatternFileForDokan(dokan);
    }
  } else {
    adminCodePanel.classList.add('hide');
    staffDokanPanel.classList.remove('hide');
    staffDokanCodeInput.value = activeUser.dokanCode || '';
  }
}

copyDokanCodeBtn.addEventListener('click', () => {
  const codeText = profDokanCode.textContent.trim();
  if (!codeText || codeText === '-') return;
  if (navigator.clipboard) navigator.clipboard.writeText(codeText).catch(() => {});
  showToast(`📋 Dokan Code कपी भयो: ${codeText}`);
});

async function linkStaffToDokanCode(raw) {
  try {
    must(await sb.rpc('join_shop', { input_code: raw, staff_name: activeUser.name }));
    showToast('✅ Request पठाइयो। Admin ले Approve गरेपछि दोकान खुल्छ।');
  } catch (e) { fail(e); }
}
async function renderStaffList() {
  const d = getActiveDokan(), panel = document.getElementById('staff-list') || adminCodePanel.appendChild(Object.assign(document.createElement('div'), { id: 'staff-list' }));
  if (!d) return;
  const rows = must(await sb.from('shop_members').select('user_id,display_name,status').eq('shop_id', d.id).eq('role', 'staff'));
  panel.innerHTML = '<h4>Staff</h4>' + (rows.map(r => `<p>${esc(r.display_name)} (${esc(r.status)}) ${r.status === 'pending' ? `<button type="button" data-ok="${esc(r.user_id)}">Approve</button>` : ''} <button type="button" data-del="${esc(r.user_id)}">हटाउनुहोस्</button></p>`).join('') || '<p>कोही छैन</p>');
  panel.onclick = async e => {
    const { ok, del } = e.target.dataset; if (!ok && !del) return;
    const q = ok ? sb.from('shop_members').update({ status: 'approved' }) : sb.from('shop_members').delete();
    try { must(await q.eq('shop_id', d.id).eq('user_id', ok || del)); await renderStaffList(); } catch (x) { fail(x); }
  };
}

staffLinkDokanForm.addEventListener('submit', (e) => {
  e.preventDefault();
  linkStaffToDokanCode(staffDokanCodeInput.value);
});

quickStaffCodeForm.addEventListener('submit', (e) => {
  e.preventDefault();
  linkStaffToDokanCode(quickStaffCodeInput.value);
});

openProfileBtn.addEventListener('click', () => openScreen('profile'));
heroCodeChip.addEventListener('click', () => openScreen('profile'));
closeProfileBtn.addEventListener('click', () => openScreen('app'));

function refreshDashboardState() {
  if (!activeUser) return;
  const dokan = getActiveDokan();
  const isAdmin = activeUser.role === 'admin';

  if (dokan) {
    headerUserTitle.textContent = dokan.dokanName;
    pasalBadgePill.textContent = isAdmin
      ? `🛡️ Admin: ${activeUser.name} • ${dokan.pasalCategory}`
      : `👷 Staff: ${activeUser.name} • ${dokan.dokanName}`;
    heroCodeChip.textContent = isAdmin ? `🔑 Code: ${dokan.code}` : `🏪 ${dokan.code}`;
    staffLockCard.classList.add('hide');
    dokanWorkspace.classList.remove('hide');
    loadDokanAccountingPattern(dokan);
    render();
  } else {
    headerUserTitle.textContent = activeUser.name || 'HisabPro';
    staffLockCard.classList.remove('hide');
    dokanWorkspace.classList.add('hide');
  }
}

function formatNPR(num) {
  return 'Rs. ' + Number(num).toLocaleString('en-IN');
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), 2800);
}

function saveUsers() {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function saveDokans() {
  localStorage.setItem(DOKANS_KEY, JSON.stringify(dokans));
}

function saveSession(userObj) {
  activeUser = userObj;
  if (userObj) localStorage.setItem(SESSION_KEY, JSON.stringify(userObj));
  else localStorage.removeItem(SESSION_KEY);
}

function saveSelectedPasal(pasalStr) {
  selectedPasal = pasalStr;
  localStorage.setItem(PASAL_KEY, pasalStr);
  selectedPasalLabel.textContent = pasalStr || 'अझै छानिएको छैन';
  pasalContinueBtn.disabled = !pasalStr;
}

function renderPasalList() {
  const q = pasalSearchInput.value.toLowerCase().trim();
  const filtered = NEPAL_PASAL_LIST.filter(item =>
    item.ne.toLowerCase().includes(q) || item.en.toLowerCase().includes(q)
  );

  if (!filtered.length) {
    pasalListEl.innerHTML = '<div class="empty-state" style="grid-column:1/-1;">कुनै पसल भेटिएन। अर्को नाम खोज्नुहोस्।</div>';
    return;
  }

  pasalListEl.innerHTML = filtered.map(item => {
    const fullLabel = `${item.emoji} ${item.ne}`;
    const isSelected = selectedPasal === fullLabel;
    return `
      <button type="button" class="pasal-option ${isSelected ? 'selected' : ''}" data-pasal="${fullLabel}">
        <span class="pasal-emoji">${item.emoji}</span>
        <span class="pasal-text">
          <span class="pasal-ne">${item.ne}</span>
          <span class="pasal-en">${item.en}</span>
        </span>
      </button>
    `;
  }).join('');

  pasalListEl.querySelectorAll('.pasal-option').forEach(btn => {
    btn.addEventListener('click', () => {
      saveSelectedPasal(btn.dataset.pasal);
      renderPasalList();
    });
  });
}

pasalSearchInput.addEventListener('input', renderPasalList);

welcomeNextBtn.addEventListener('click', () => openScreen('pasal'));
backToWelcomeFromPasalBtn.addEventListener('click', () => openScreen('welcome'));

pasalContinueBtn.addEventListener('click', () => {
  if (!selectedPasal) return showToast('कृपया पहिले एउटा पसल छान्नुहोस्!');
  openScreen('register');
});

pasalGoToLoginBtn.addEventListener('click', () => openScreen('login'));
backToPasalBtn.addEventListener('click', () => openScreen('pasal'));
goToLoginBtn.addEventListener('click', () => openScreen('login'));
backToRegisterBtn.addEventListener('click', () => openScreen('register'));
goToRegisterBtn.addEventListener('click', () => openScreen('register'));

logoutBtn.addEventListener('click', () => {
  sb.auth.signOut(); activeUser = null; dokans = []; Object.keys(txCache).forEach(k => delete txCache[k]);
  const f = document.getElementById('pattern-frame'); if (f) f.src = 'about:blank';
  showToast('लगआउट भयो (Logged out)');
  openScreen('login');
});

registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!verifiedEmail || verifiedEmail !== regEmailInput.value.trim().toLowerCase()) return showToast('⚠️ पहिले OTP Verify गर्नुहोस्!');
  const name = regOwnerNameInput.value.trim(), password = regPasswordInput.value, role = selectedRegisterRole;
  const shop = regPasalNameInput.value.trim();
  if (!name || password.length < 8) return showToast('⚠️ नाम र कम्तीमा ८ अक्षरको password राख्नुहोस्!');
  if (role === 'admin' && !shop) return showToast('⚠️ पसलको नाम लेख्नुहोस्!');
  try {
    const u = must(await sb.auth.getUser()).user;
    if (u.user_metadata.role) return showToast('⚠️ यो इमेलको खाता पहिले नै छ, Login गर्नुहोस्।');
    if (role === 'admin') must(await sb.rpc('create_shop', { shop_name: shop, shop_category: regPasalTypeInput.value.trim() || selectedPasal || 'Other', owner_name: name }));
    must(await sb.auth.updateUser({ password, data: { name, role } }));
    await loadSession(); registerForm.reset(); resetOtpVerificationState(); openScreen('app');
  } catch (x) { fail(x); }
});
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    must(await sb.auth.signInWithPassword({ email: document.getElementById('login-identifier').value.trim().toLowerCase(), password: document.getElementById('login-password').value }));
    if (!await loadSession()) return showToast('⚠️ Registration अधुरो छ, OTP बाट फेरि गर्नुहोस्।');
    loginForm.reset(); openScreen('app');
  } catch (x) { fail(x); }
});

document.getElementById('current-date-label').textContent = new Date().toLocaleDateString('en-US', {
  weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
});

document.querySelectorAll('.pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    currentFilter = pill.dataset.filter;
    render();
  });
});

searchInput.addEventListener('input', render);

window.deleteTx = function(id) {
  const dokan = getActiveDokan();
  if (!dokan) return;
  const updated = getDokanTransactions(dokan.code).filter(t => t.id !== id);
  saveDokanTransactions(dokan.code, updated);
  render();
  showToast('🗑️ हटाइयो (Deleted)');
};

document.getElementById('export-btn').addEventListener('click', () => {
  const dokan = getActiveDokan();
  if (!dokan) return showToast('पहिले दोकान जोड्नुहोस्!');
  const transactions = getDokanTransactions(dokan.code);
  if (!transactions.length) return showToast('डाटा खाली छ!');

  const headers = ['Date,Title,Category,Type,Amount,AddedBy'];
  const rows = transactions.map(t => `"${t.date}","${t.title.replace(/"/g, '""')}","${t.category}","${t.type}",${t.amount},"${t.addedBy || ''}"`);
  const blob = new Blob([headers.concat(rows).join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${dokan.dokanName}_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('📥 CSV डाउनलोड भयो!');
});

document.getElementById('clear-btn').addEventListener('click', () => {
  const dokan = getActiveDokan();
  if (!dokan) return showToast('पहिले दोकान जोड्नुहोस्!');
  if (confirm(`"${dokan.dokanName}" को सबै हिसाब मेटाउने हो?`)) {
    saveDokanTransactions(dokan.code, []);
    render();
    showToast('सबै डाटा सफा भयो');
  }
});

function renderAnalytics(transactions, income, expense) {
  const expenses = transactions.filter(t => t.type === 'expense');
  const ratio = income > 0 ? Math.min(100, Math.round((expense / income) * 100)) : (expense > 0 ? 100 : 0);
  expenseRatioText.textContent = `${ratio}% of Income Spent`;

  if (!expenses.length) {
    categoryBar.innerHTML = '<div class="progress-empty">No expenses recorded yet</div>';
    categoryLegend.innerHTML = '';
    return;
  }

  const totalsByCat = {};
  expenses.forEach(e => {
    totalsByCat[e.category] = (totalsByCat[e.category] || 0) + e.amount;
  });

  categoryBar.innerHTML = '';
  categoryLegend.innerHTML = '';

  Object.entries(totalsByCat)
    .sort((a, b) => b[1] - a[1])
    .forEach(([cat, val]) => {
      const pct = ((val / expense) * 100).toFixed(1);
      const color = CATEGORY_COLORS[cat] || '#a855f7';

      const seg = document.createElement('div');
      seg.className = 'progress-seg';
      seg.style.width = `${pct}%`;
      seg.style.background = color;
      seg.title = `${cat}: ${formatNPR(val)} (${pct}%)`;
      categoryBar.appendChild(seg);

      const leg = document.createElement('div');
      leg.className = 'legend-item';
      leg.innerHTML = `<span class="legend-dot" style="background:${color}"></span><span>${esc(cat)} (${pct}%)</span>`;
      categoryLegend.appendChild(leg);
    });
}

function render() {
  const dokan = getActiveDokan();
  if (!dokan) return;

  const transactions = getDokanTransactions(dokan.code);
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const net = income - expense;

  netBalanceEl.textContent = formatNPR(net);
  totalIncomeEl.textContent = formatNPR(income);
  totalExpenseEl.textContent = formatNPR(expense);

  renderAnalytics(transactions, income, expense);

  const query = searchInput.value.toLowerCase().trim();
  const filtered = transactions.filter(t => {
    const matchesFilter = currentFilter === 'all' || t.type === currentFilter;
    const matchesSearch = t.title.toLowerCase().includes(query) || t.category.toLowerCase().includes(query) || (t.addedBy || '').toLowerCase().includes(query);
    return matchesFilter && matchesSearch;
  });

  if (!filtered.length) {
    txListEl.innerHTML = '<li class="empty-state">कुनै हिसाब भेटिएन ✨ माथिबाट नयाँ थप्नुहोस्!</li>';
    return;
  }

  txListEl.innerHTML = filtered.map(t => `
    <li class="tx-item">
      <div class="tx-left">
        <div class="tx-badge ${esc(t.type)}">${CATEGORY_ICONS[t.category] || '✨'}</div>
        <div>
          <div class="tx-title">${esc(t.title)}</div>
          <div class="tx-meta">${esc(t.category)} • ${esc(t.date)}${t.addedBy ? ' • ' + esc(t.addedBy) : ''}</div>
        </div>
      </div>
      <div class="tx-right">
        <span class="tx-amount ${esc(t.type)}">${t.type === 'income' ? '+' : '-'}${formatNPR(t.amount)}</span>
        <button type="button" class="del-btn" onclick="deleteTx(${Number(t.id)})" title="Delete">✕</button>
      </div>
    </li>
  `).join('');
}

if (selectedPasal) {
  selectedPasalLabel.textContent = selectedPasal;
  pasalContinueBtn.disabled = false;
}
resetOtpVerificationState();
renderPasalList();
openScreen('welcome');
['dokans', 'users', 'session'].forEach(k => Object.keys(localStorage).filter(x => x.toLowerCase().includes('hisab') && x.toLowerCase().includes(k)).forEach(x => localStorage.removeItem(x)));
if (sb) loadSession().then(ok => ok && openScreen('app')).catch(fail);
else showToast('⚠️ supabase-config.js भर्नुहोस्');
setInterval(async () => {
  if (!activeUser || document.hidden) return;
  try { if (getActiveDokan()) await pullTx(); else if (activeUser.role === 'staff') { await loadSession(); if (getActiveDokan()) refreshDashboardState(); } } catch (e) { console.error(e); }
}, 8000);
