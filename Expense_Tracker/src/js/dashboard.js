import { currency, formatDate, initials, escapeHTML } from "./utils.js";

export function getSummary(transactions) {
  const income = transactions.filter((item) => item.type === "income").reduce((sum, item) => sum + item.amount, 0);
  const expenses = transactions.filter((item) => item.type === "expense").reduce((sum, item) => sum + item.amount, 0);
  return { income, expenses, balance: income - expenses };
}

export function transactionRows(transactions, limit = Infinity) {
  if (!transactions.length) return `<div class="empty-state"><div class="empty-icon">↔</div><strong>No transactions yet</strong><p>Add your first income or expense to see it here.</p><button class="button button-primary" data-action="add">Add transaction</button></div>`;
  return `<div class="transaction-list">${transactions.slice(0, limit).map((item) => `
    <div class="transaction-row">
      <div class="merchant-mark mark-${item.type}">${escapeHTML(initials(item.title))}</div>
      <div class="transaction-main"><strong>${escapeHTML(item.title)}</strong><span>${escapeHTML(item.category)} <b>·</b> ${formatDate(item.date)}</span></div>
      <div class="transaction-amount ${item.type}">${item.type === "income" ? "+" : "−"}${currency(item.amount)}</div>
    </div>`).join("")}</div>`;
}

export function renderSummaryCards(summary, count) {
  return `<section class="summary-grid">
    <article class="summary-card balance-card"><div class="card-label">Total balance <span class="tiny-icon">↗</span></div><div class="card-value">${currency(summary.balance)}</div><div class="card-foot"><span class="balance-pill">●</span> Available across all accounts</div><div class="balance-decoration">₹</div></article>
    <article class="summary-card"><div class="card-label">Total income <span class="metric-icon income-icon">↙</span></div><div class="card-value">${currency(summary.income)}</div><div class="card-foot"><span class="trend-up">↗</span> From ${count} transaction${count === 1 ? "" : "s"}</div><div class="mini-bars income-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></article>
    <article class="summary-card"><div class="card-label">Total expenses <span class="metric-icon expense-icon">↗</span></div><div class="card-value">${currency(summary.expenses)}</div><div class="card-foot"><span class="muted-dot">●</span> Across your spending</div><div class="mini-bars expense-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></article>
  </section>`;
}

export function renderOverviewChart(transactions) {
  const now = new Date();
  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - 5 + index, 1);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    const values = transactions.filter((item) => item.date.startsWith(key));
    return { label: new Intl.DateTimeFormat("en", { month: "short" }).format(date), income: values.filter((x) => x.type === "income").reduce((s, x) => s + x.amount, 0), expense: values.filter((x) => x.type === "expense").reduce((s, x) => s + x.amount, 0) };
  });
  const max = Math.max(1, ...months.flatMap((m) => [m.income, m.expense]));
  return `<div class="chart-area"><div class="chart-y-labels"><span>₹${Math.round(max / 1000)}k</span><span>₹${Math.round(max * .66 / 1000)}k</span><span>₹${Math.round(max * .33 / 1000)}k</span><span>₹0</span></div><div class="bar-chart">${months.map((m) => `<div class="bar-group"><div class="bars"><span class="bar income-bar" style="height:${Math.max(3, m.income / max * 100)}%" title="Income ${currency(m.income)}"></span><span class="bar expense-bar" style="height:${Math.max(3, m.expense / max * 100)}%" title="Expenses ${currency(m.expense)}"></span></div><span class="bar-label">${m.label}</span></div>`).join("")}</div></div>`;
}
