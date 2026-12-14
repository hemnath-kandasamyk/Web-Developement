import { currency, escapeHTML } from "./utils.js";
import { getSummary } from "./dashboard.js";

const COLORS = ["#4c956c", "#e7a74f", "#6689dc", "#d78292", "#7d6bc3", "#56a6a0", "#b59873", "#a9b5c3"];

function donut(transactions) {
  const totals = {};
  transactions.filter((x) => x.type === "expense").forEach((item) => { totals[item.category] = (totals[item.category] || 0) + item.amount; });
  const entries = Object.entries(totals).sort((a, b) => b[1] - a[1]);
  const sum = entries.reduce((acc, [, value]) => acc + value, 0);
  if (!sum) return `<div class="empty-analytics">Expense categories will appear here once you add expenses.</div>`;
  let offset = 0;
  const segments = entries.map(([, value], index) => {
    const length = value / sum * 100;
    const dash = `${length} ${100 - length}`;
    const circle = `<circle cx="60" cy="60" r="44" fill="none" stroke="${COLORS[index % COLORS.length]}" stroke-width="14" stroke-dasharray="${dash}" stroke-dashoffset="${-offset}" pathLength="100" />`;
    offset += length;
    return circle;
  }).join("");
  return `<div class="donut-wrap"><svg viewBox="0 0 120 120" class="donut-chart" role="img" aria-label="Expense categories">${segments}</svg><div class="donut-total">${currency(sum, true)}<span>Total spent</span></div></div><div class="legend-list">${entries.slice(0, 6).map(([name, value], i) => `<div class="legend-row"><span><i style="background:${COLORS[i % COLORS.length]}"></i>${escapeHTML(name)}</span><strong>${currency(value)}</strong></div>`).join("")}</div>`;
}

function monthlyTrend(transactions) {
  const now = new Date();
  const months = Array.from({ length: 6 }, (_, i) => {
    const date = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    return { label: new Intl.DateTimeFormat("en", { month: "short" }).format(date), value: transactions.filter((x) => x.type === "expense" && x.date.startsWith(key)).reduce((s, x) => s + x.amount, 0) };
  });
  const max = Math.max(1, ...months.map((m) => m.value));
  const points = months.map((m, i) => `${i * 100 / 5},${95 - m.value / max * 75}`).join(" ");
  return `<div class="trend-chart"><div class="trend-grid"><i></i><i></i><i></i></div><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-label="Monthly expense trend"><polyline points="${points}" fill="none" stroke="#4c956c" stroke-width="2.4" vector-effect="non-scaling-stroke" />${months.map((m, i) => `<circle cx="${i * 100 / 5}" cy="${95 - m.value / max * 75}" r="1.8" fill="#fff" stroke="#4c956c" stroke-width="1.2" vector-effect="non-scaling-stroke"><title>${m.label}: ${currency(m.value)}</title></circle>`).join("")}</svg><div class="trend-labels">${months.map((m) => `<span>${m.label}</span>`).join("")}</div></div>`;
}

export function renderAnalytics(transactions) {
  const totals = getSummary(transactions);
  return `<div class="page-heading"><div><div class="eyebrow">YOUR MONEY, IN PERSPECTIVE</div><h1>Analytics</h1><p>Understand your habits and see where your money goes.</p></div></div>
    <section class="analytics-summary"><div><span>Income</span><strong class="income">${currency(totals.income)}</strong></div><div><span>Expenses</span><strong class="expense">${currency(totals.expenses)}</strong></div><div><span>Net savings</span><strong>${currency(totals.balance)}</strong></div></section>
    <section class="analytics-grid"><article class="panel analytics-panel"><div class="panel-heading"><div><h2>Spending by category</h2><p>Where your expenses are going</p></div><span class="panel-kicker">ALL TIME</span></div>${donut(transactions)}</article><article class="panel analytics-panel"><div class="panel-heading"><div><h2>Monthly expense trend</h2><p>Your spending over the last six months</p></div><span class="panel-kicker">6 MONTHS</span></div>${monthlyTrend(transactions)}</article></section>
    <section class="panel comparison-panel"><div class="panel-heading"><div><h2>Income vs. expenses</h2><p>A quick look at your overall financial activity</p></div></div><div class="compare-rows"><div><span class="compare-name"><i class="income-swatch"></i>Income</span><div class="compare-track"><i style="width:${totals.income + totals.expenses ? totals.income / (totals.income + totals.expenses) * 100 : 0}%"></i></div><strong>${currency(totals.income)}</strong></div><div><span class="compare-name"><i class="expense-swatch"></i>Expenses</span><div class="compare-track expense-track"><i style="width:${totals.income + totals.expenses ? totals.expenses / (totals.income + totals.expenses) * 100 : 0}%"></i></div><strong>${currency(totals.expenses)}</strong></div></div></section>`;
}
