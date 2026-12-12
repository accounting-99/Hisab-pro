const STORAGE_KEY = 'hisabpro_transactions_v1';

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

let transactions = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
  { id: 1, title: 'पसल बिक्री (Morning Sales)', amount: 4500, type: 'income', category: 'Sales / Salary', date: new Date().toISOString().slice(0, 10) },
  { id: 2, title: 'चिया र खाजा', amount: 250, type: 'expense', category: 'Food & Tea', date: new Date().toISOString().slice(0, 10) },
  { id: 3, title: 'सामान खरिद (Stock)', amount: 1800, type: 'expense', category: 'Business / Stock', date: new Date().toISOString().slice(0, 10) }
];

let currentType = 'expense';
let currentFilter = 'all';

// DOM Elements
const netBalanceEl = document.getElementById('net-balance');
const totalIncomeEl = document.getElementById('total-income');
const totalExpenseEl = document.getElementById('total-expense');
const txListEl = document.getElementById('tx-list');
const txForm = document.getElementById('tx-form');
const txDateInput = document.getElementById('tx-date');
const searchInput = document.getElementById('search-input');
const categoryBar = document.getElementById('category-bar');
const categoryLegend = document.getElementById('category-legend');
const expenseRatioText = document.getElementById('expense-ratio-text');
const toastEl = document.getElementById('toast');

// Initialize Date
txDateInput.value = new Date().toISOString().slice(0, 10);
document.getElementById('current-date-label').textContent = new Date().toLocaleDateString('en-US', {
  weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
});

function formatNPR(num) {
  return 'Rs. ' + Number(num).toLocaleString('en-IN');
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), 2200);
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

// Type Switcher
document.querySelectorAll('.type-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    currentType = btn.dataset.type;
    document.getElementById('btn-type-expense').className = currentType === 'expense' ? 'type-btn active-expense' : 'type-btn';
    document.getElementById('btn-type-income').className = currentType === 'income' ? 'type-btn active-income' : 'type-btn';
  });
});

// Filter Pills
document.querySelectorAll('.pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    currentFilter = pill.dataset.filter;
    render();
  });
});

searchInput.addEventListener('input', render);

// Add Transaction
txForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('tx-title').value.trim();
  const amount = parseFloat(document.getElementById('tx-amount').value);
  const category = document.getElementById('tx-category').value;
  const date = txDateInput.value;

  if (!title || isNaN(amount) || amount <= 0) return;

  transactions.unshift({
    id: Date.now(),
    title,
    amount,
    type: currentType,
    category,
    date
  });

  saveData();
  render();
  txForm.reset();
  txDateInput.value = new Date().toISOString().slice(0, 10);
  showToast(currentType === 'income' ? '💰 आम्दानी थपियो!' : '💸 खर्च रेकर्ड भयो!');
});

// Delete Transaction
window.deleteTx = function(id) {
  transactions = transactions.filter(t => t.id !== id);
  saveData();
  render();
  showToast('🗑️ हटाइयो (Deleted)');
};

// Export CSV
document.getElementById('export-btn').addEventListener('click', () => {
  if (!transactions.length) return showToast('डाटा खाली छ!');
  const headers = ['Date,Title,Category,Type,Amount'];
  const rows = transactions.map(t => `"${t.date}","${t.title.replace(/"/g, '""')}","${t.category}","${t.type}",${t.amount}`);
  const blob = new Blob([headers.concat(rows).join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `HisabPro_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('📥 CSV डाउनलोड भयो!');
});

// Clear All
document.getElementById('clear-btn').addEventListener('click', () => {
  if (confirm('सबै हिसाब मेटाउने हो? (Clear all data?)')) {
    transactions = [];
    saveData();
    render();
    showToast('सबै डाटा सफा भयो');
  }
});

function renderAnalytics(income, expense) {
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
      leg.innerHTML = `<span class="legend-dot" style="background:${color}"></span><span>${cat} (${pct}%)</span>`;
      categoryLegend.appendChild(leg);
    });
}

function render() {
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const net = income - expense;

  netBalanceEl.textContent = formatNPR(net);
  totalIncomeEl.textContent = formatNPR(income);
  totalExpenseEl.textContent = formatNPR(expense);

  renderAnalytics(income, expense);

  const query = searchInput.value.toLowerCase().trim();
  const filtered = transactions.filter(t => {
    const matchesFilter = currentFilter === 'all' || t.type === currentFilter;
    const matchesSearch = t.title.toLowerCase().includes(query) || t.category.toLowerCase().includes(query);
    return matchesFilter && matchesSearch;
  });

  if (!filtered.length) {
    txListEl.innerHTML = '<li class="empty-state">कुनै हिसाब भेटिएन ✨ माथिबाट नयाँ थप्नुहोस्!</li>';
    return;
  }

  txListEl.innerHTML = filtered.map(t => `
    <li class="tx-item">
      <div class="tx-left">
        <div class="tx-badge ${t.type}">${CATEGORY_ICONS[t.category] || '✨'}</div>
        <div>
          <div class="tx-title">${t.title}</div>
          <div class="tx-meta">${t.category} • ${t.date}</div>
        </div>
      </div>
      <div class="tx-right">
        <span class="tx-amount ${t.type}">${t.type === 'income' ? '+' : '-'}${formatNPR(t.amount)}</span>
        <button type="button" class="del-btn" onclick="deleteTx(${t.id})" title="Delete">✕</button>
      </div>
    </li>
  `).join('');
}

render();
