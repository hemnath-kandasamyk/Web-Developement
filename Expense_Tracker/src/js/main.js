import { state, hadInvalidStorage } from "./state.js";
import { currency, formatDate, categories, escapeHTML, initials } from "./utils.js";
import { getSummary, renderSummaryCards, renderOverviewChart, transactionRows } from "./dashboard.js";
import { renderAnalytics } from "./analytics.js";
import { getVisibleTransactions } from "./filters.js";
import { upsertTransaction, deleteTransaction, clearTransactions } from "./transactions.js";
import "./../css/style.css";

const page = document.querySelector("#page-content");
const modalRoot = document.querySelector("#modal-root");
const toastRoot = document.querySelector("#toast-root");
let toastTimer;

function showToast(message, type = "success") {
  clearTimeout(toastTimer);
  toastRoot.innerHTML = `<div class="toast toast-${type}"><span>${type === "success" ? "✓" : "!"}</span>${escapeHTML(message)}</div>`;
  toastTimer = setTimeout(() => { toastRoot.innerHTML = ""; }, 3000);
}

function heading(kicker, title, description, button = true) {
  return `<div class="page-heading"><div><div class="eyebrow">${kicker}</div><h1>${title}</h1><p>${description}</p></div>${button ? `<button class="button button-primary" data-action="add"><span class="plus">+</span> Add transaction</button>` : ""}</div>`;
}

function renderDashboard() {
  const summary = getSummary(state.transactions);
  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  return `${heading(new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(new Date()).toUpperCase(), "Good morning<span class='heading-period'>.</span>", "Here’s what’s happening with your money.")}
    ${renderSummaryCards(summary, state.transactions.length)}
    <section class="dashboard-grid">
      <article class="panel activity-panel"><div class="panel-heading"><div><h2>Money flow</h2><p>Your income and expenses, over time</p></div><div class="chart-legend"><span><i class="income-swatch"></i>Income</span><span><i class="expense-swatch"></i>Expenses</span></div></div>${renderOverviewChart(state.transactions)}</article>
      <article class="panel insights-panel"><div class="panel-heading"><div><h2>At a glance</h2><p>Your financial snapshot</p></div><span class="sparkle">✳</span></div><div class="insight-balance"><span>Available balance</span><strong>${currency(summary.balance)}</strong><small>${summary.balance >= 0 ? "You’re spending within your means." : "Your expenses are above your income."}</small></div><div class="insight-line"><span>Income</span><b>${currency(summary.income)}</b></div><div class="insight-line"><span>Expenses</span><b>${currency(summary.expenses)}</b></div><div class="insight-progress"><span style="width:${summary.income ? Math.min(100, summary.expenses / summary.income * 100) : summary.expenses ? 100 : 0}%"></span></div><div class="progress-label"><span>Expenses vs. income</span><span>${summary.income ? Math.round(summary.expenses / summary.income * 100) : 0}%</span></div></article>
    </section>
    <section class="panel recent-panel"><div class="panel-heading"><div><h2>Recent transactions</h2><p>Your latest money moves</p></div><button class="text-button" data-view="transactions">View all <span>→</span></button></div>${transactionRows(recent, 5)}</section>`;
}

function renderTransactionTable(rows) {
  if (!rows.length) return `<div class="empty-state table-empty"><div class="empty-icon">⌕</div><strong>${state.transactions.length ? "No matching transactions" : "No transactions yet"}</strong><p>${state.transactions.length ? "Try changing your search or filters." : "Add your first income or expense to get started."}</p>${state.transactions.length ? `<button class="text-button" data-action="reset-filters">Clear filters</button>` : `<button class="button button-primary" data-action="add">Add transaction</button>`}</div>`;
  return `<div class="table-wrap"><table><thead><tr><th>TRANSACTION</th><th>CATEGORY</th><th>DATE</th><th>TYPE</th><th class="amount-col">AMOUNT</th><th><span class="sr-only">Actions</span></th></tr></thead><tbody>${rows.map((item) => `<tr><td><div class="table-transaction"><span class="merchant-mark mark-${item.type}">${escapeHTML(initials(item.title))}</span><span><strong>${escapeHTML(item.title)}</strong><small>${escapeHTML(item.description || "No description")}</small></span></div></td><td><span class="category-pill">${escapeHTML(item.category)}</span></td><td>${formatDate(item.date, { day: "2-digit", month: "short", year: "numeric" })}</td><td><span class="type-label type-${item.type}"><i></i>${item.type === "income" ? "Income" : "Expense"}</span></td><td class="amount-col ${item.type}">${item.type === "income" ? "+" : "−"}${currency(item.amount)}</td><td><div class="row-actions"><button class="row-action" data-action="edit" data-id="${escapeHTML(item.id)}" aria-label="Edit ${escapeHTML(item.title)}">✎</button><button class="row-action delete-action" data-action="delete" data-id="${escapeHTML(item.id)}" aria-label="Delete ${escapeHTML(item.title)}">×</button></div></td></tr>`).join("")}</tbody></table></div>`;
}

function renderTransactions() {
  const rows = getVisibleTransactions();
  const categoryOptions = [...new Set(state.transactions.map((x) => x.category))].sort();
  const months = [...new Set(state.transactions.map((x) => x.date.slice(0, 7)))].sort().reverse();
  return `${heading("YOUR MONEY, ORGANIZED", "Transactions<span class='heading-period'>.</span>", "Every little detail, all in one place.")}
    <section class="panel transactions-panel"><div class="filters-row"><label class="table-search"><span>⌕</span><input id="table-search" type="search" value="${escapeHTML(state.query)}" placeholder="Search transactions..." /></label><div class="filter-controls"><select id="type-filter" aria-label="Filter by type"><option value="all">All types</option><option value="income" ${state.filters.type === "income" ? "selected" : ""}>Income</option><option value="expense" ${state.filters.type === "expense" ? "selected" : ""}>Expense</option></select><select id="category-filter" aria-label="Filter by category"><option value="all">All categories</option>${categoryOptions.map((item) => `<option value="${escapeHTML(item)}" ${state.filters.category === item ? "selected" : ""}>${escapeHTML(item)}</option>`).join("")}</select><select id="month-filter" aria-label="Filter by month"><option value="all">All months</option>${months.map((item) => `<option value="${item}" ${state.filters.month === item ? "selected" : ""}>${new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(new Date(`${item}-01T00:00:00`))}</option>`).join("")}</select><select id="sort-filter" aria-label="Sort transactions"><option value="latest" ${state.filters.sort === "latest" ? "selected" : ""}>Latest first</option><option value="oldest" ${state.filters.sort === "oldest" ? "selected" : ""}>Oldest first</option><option value="high" ${state.filters.sort === "high" ? "selected" : ""}>Highest amount</option><option value="low" ${state.filters.sort === "low" ? "selected" : ""}>Lowest amount</option><option value="title" ${state.filters.sort === "title" ? "selected" : ""}>Title A–Z</option></select></div></div><div class="results-caption"><span>${rows.length} transaction${rows.length === 1 ? "" : "s"}</span>${rows.length !== state.transactions.length ? `<button class="text-button" data-action="reset-filters">Clear filters</button>` : ""}</div>${renderTransactionTable(rows)}</section>`;
}

function renderSettings() {
  return `${heading("MAKE IT YOURS", "Settings<span class='heading-period'>.</span>", "Manage your preferences and personal data.", false)}
    <section class="panel settings-panel"><div class="settings-section"><div><h2>Preferences</h2><p>Choose how Folio displays your finances.</p></div><div class="setting-row"><div><strong>Currency</strong><span>Used for all amounts in your account.</span></div><select disabled aria-label="Currency"><option>₹ Indian Rupee (INR)</option></select></div><div class="setting-row"><div><strong>Data storage</strong><span>Your transactions are saved in this browser.</span></div><span class="storage-badge"><i></i>Local storage</span></div></div><div class="settings-section danger-zone"><div><h2>Danger zone</h2><p>These actions are permanent. Please be certain.</p></div><div class="setting-row"><div><strong>Clear all transactions</strong><span>Remove every transaction saved in this browser.</span></div><button class="button button-danger" data-action="clear">Clear all data</button></div></div></section>`;
}

function render() {
  const views = { dashboard: renderDashboard, transactions: renderTransactions, analytics: () => renderAnalytics(state.transactions), settings: renderSettings };
  const labels = { dashboard: "Overview", transactions: "Transactions", analytics: "Analytics", settings: "Settings" };
  page.innerHTML = views[state.view]();
  document.querySelector("#breadcrumb-current").textContent = labels[state.view];
  document.querySelectorAll(".nav-link[data-view]").forEach((el) => el.classList.toggle("active", el.dataset.view === state.view));
  document.querySelector("#global-search").value = state.view === "transactions" ? state.query : "";
}

function openTransactionModal(id = null) {
  const item = id ? state.transactions.find((entry) => entry.id === id) : null;
  if (id && !item) return showToast("This transaction no longer exists.", "error");
  const type = item?.type || "expense";
  modalRoot.innerHTML = `<div class="modal-backdrop" data-action="backdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-heading"><div><span class="eyebrow">${item ? "MAKE AN UPDATE" : "NEW MONEY MOVE"}</span><h2 id="modal-title">${item ? "Edit transaction" : "Add transaction"}</h2><p>Keep your finances up to date.</p></div><button class="modal-close" data-action="close-modal" aria-label="Close dialog">×</button></div><form id="transaction-form" ${item ? `data-edit-id="${escapeHTML(item.id)}"` : ""} novalidate><div class="form-type-toggle"><button type="button" class="${type === "expense" ? "selected expense-selected" : ""}" data-type-choice="expense"><span>↗</span> Expense</button><button type="button" class="${type === "income" ? "selected income-selected" : ""}" data-type-choice="income"><span>↙</span> Income</button></div><input type="hidden" name="type" value="${type}" /><div class="form-grid"><label class="field full-field"><span>Transaction title</span><input name="title" maxlength="80" placeholder="e.g. Weekly groceries" value="${escapeHTML(item?.title || "")}" required /><small class="field-error" data-error="title"></small></label><label class="field"><span>Amount <b>(₹)</b></span><input name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" value="${item?.amount ?? ""}" required /><small class="field-error" data-error="amount"></small></label><label class="field"><span>Category</span><select name="category" required>${categories[type].map((category) => `<option value="${escapeHTML(category)}" ${item?.category === category ? "selected" : ""}>${escapeHTML(category)}</option>`).join("")}</select><small class="field-error" data-error="category"></small></label><label class="field full-field"><span>Date</span><input name="date" type="date" value="${escapeHTML(item?.date || new Date().toISOString().slice(0, 10))}" required /><small class="field-error" data-error="date"></small></label><label class="field full-field"><span>Description <b>(optional)</b></span><textarea name="description" rows="2" maxlength="180" placeholder="Add a note...">${escapeHTML(item?.description || "")}</textarea></label><small class="field-error form-error" data-error="form"></small></div><div class="modal-footer"><button type="button" class="button button-quiet" data-action="close-modal">Cancel</button><button type="submit" class="button button-primary">${item ? "Save changes" : "Add transaction"} <span>→</span></button></div></form></section></div>`;
  modalRoot.querySelector('[name="title"]').focus();
}

function confirmDelete(id) {
  const item = state.transactions.find((entry) => entry.id === id);
  if (!item) return showToast("This transaction no longer exists.", "error");
  modalRoot.innerHTML = `<div class="modal-backdrop"><section class="modal confirm-modal" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title"><div class="confirm-icon">!</div><h2 id="confirm-title">Delete this transaction?</h2><p><strong>${escapeHTML(item.title)}</strong> and its amount of ${currency(item.amount)} will be permanently removed.</p><div class="modal-footer"><button class="button button-quiet" data-action="close-modal">Keep it</button><button class="button button-danger" data-action="confirm-delete" data-id="${escapeHTML(id)}">Delete transaction</button></div></section></div>`;
}

function handleAction(event) {
  const button = event.target.closest("[data-action], [data-view]");
  if (!button) return;
  const { action, id, view } = button.dataset;
  if (view) { state.view = view; render(); document.querySelector("#sidebar").classList.remove("sidebar-open"); return; }
  if (action === "add") openTransactionModal();
  if (action === "edit") openTransactionModal(id);
  if (action === "delete") confirmDelete(id);
  if (action === "close-modal") modalRoot.innerHTML = "";
  if (action === "backdrop" && event.target === button) modalRoot.innerHTML = "";
  if (action === "confirm-delete") {
    const result = deleteTransaction(id);
    if (result.deleted) { modalRoot.innerHTML = ""; render(); showToast("Transaction deleted."); }
    else showToast(result.storageError ? "Could not save this change. Check browser storage availability." : "This transaction no longer exists.", "error");
  }
  if (action === "reset-filters") {
    state.query = "";
    state.filters = { type: "all", category: "all", month: "all", sort: "latest" };
    render();
  }
  if (action === "clear") {
    modalRoot.innerHTML = `<div class="modal-backdrop"><section class="modal confirm-modal" role="alertdialog" aria-modal="true"><div class="confirm-icon">!</div><h2>Clear all your data?</h2><p>This will permanently remove all ${state.transactions.length} transaction${state.transactions.length === 1 ? "" : "s"} from this browser.</p><div class="modal-footer"><button class="button button-quiet" data-action="close-modal">Cancel</button><button class="button button-danger" data-action="confirm-clear">Clear everything</button></div></section></div>`;
  }
  if (action === "confirm-clear") {
    if (clearTransactions()) { modalRoot.innerHTML = ""; render(); showToast("All transactions cleared."); }
    else showToast("Could not clear data. Check browser storage availability.", "error");
  }
}

page.addEventListener("click", handleAction);
modalRoot.addEventListener("click", handleAction);
document.querySelector("#sidebar").addEventListener("click", handleAction);
document.querySelector("#mobile-menu").addEventListener("click", () => document.querySelector("#sidebar").classList.toggle("sidebar-open"));

document.querySelector("#global-search").addEventListener("input", (event) => {
  state.query = event.target.value;
  if (state.view !== "transactions") state.view = "transactions";
  render();
  const search = document.querySelector("#table-search");
  search?.focus();
  search?.setSelectionRange(state.query.length, state.query.length);
});

page.addEventListener("input", (event) => {
  if (event.target.id === "table-search") {
    const position = event.target.selectionStart;
    state.query = event.target.value;
    render();
    const search = document.querySelector("#table-search");
    search.focus();
    search.setSelectionRange(position, position);
  }
});

page.addEventListener("change", (event) => {
  const filters = { "type-filter": "type", "category-filter": "category", "month-filter": "month", "sort-filter": "sort" };
  if (filters[event.target.id]) {
    state.filters[filters[event.target.id]] = event.target.value;
    render();
  }
});

modalRoot.addEventListener("click", (event) => {
  const choice = event.target.closest("[data-type-choice]");
  if (!choice) return;
  const type = choice.dataset.typeChoice;
  modalRoot.querySelector('[name="type"]').value = type;
  modalRoot.querySelectorAll("[data-type-choice]").forEach((button) => {
    button.className = button.dataset.typeChoice === type ? `selected ${type}-selected` : "";
  });
  const select = modalRoot.querySelector('[name="category"]');
  const current = select.value;
  select.innerHTML = categories[type].map((category) => `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`).join("");
  if (categories[type].includes(current)) select.value = current;
});

modalRoot.addEventListener("submit", (event) => {
  if (event.target.id !== "transaction-form") return;
  event.preventDefault();
  const form = event.target;
  const data = Object.fromEntries(new FormData(form));
  const result = upsertTransaction(data, form.dataset.editId || null);
  modalRoot.querySelectorAll(".field-error").forEach((node) => { node.textContent = ""; });
  form.querySelectorAll(".field input, .field select").forEach((field) => field.classList.remove("invalid"));
  if (result.errors) {
    Object.entries(result.errors).forEach(([key, message]) => {
      const error = modalRoot.querySelector(`[data-error="${key}"]`);
      if (error) error.textContent = message;
      const field = form.elements.namedItem(key);
      if (field && key !== "form") field.classList.add("invalid");
    });
    return;
  }
  if (result.storageError) {
    showToast("Could not save this change. Check browser storage availability.", "error");
    return;
  }
  const editing = Boolean(form.dataset.editId);
  modalRoot.innerHTML = "";
  render();
  showToast(editing ? "Transaction updated." : "Transaction added.");
});

modalRoot.addEventListener("focusin", (event) => {
  if (event.target.name) {
    event.target.classList.remove("invalid");
    const error = modalRoot.querySelector(`[data-error="${event.target.name}"]`);
    if (error) error.textContent = "";
  }
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.querySelector("#global-search").focus();
  }
  if (event.key === "Escape") modalRoot.innerHTML = "";
});

render();
if (hadInvalidStorage) showToast("Some saved data was invalid and could not be loaded.", "error");
