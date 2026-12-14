import { state } from "./state.js";

export function getVisibleTransactions() {
  const { type, category, month, sort } = state.filters;
  const rows = state.transactions.filter((item) => {
    const searchable = `${item.title} ${item.category} ${item.description || ""}`.toLowerCase();
    return (!state.query || searchable.includes(state.query.toLowerCase())) &&
      (type === "all" || item.type === type) &&
      (category === "all" || item.category === category) &&
      (month === "all" || item.date.slice(0, 7) === month);
  });
  const compare = {
    latest: (a, b) => b.date.localeCompare(a.date),
    oldest: (a, b) => a.date.localeCompare(b.date),
    high: (a, b) => b.amount - a.amount,
    low: (a, b) => a.amount - b.amount,
    title: (a, b) => a.title.localeCompare(b.title),
  }[sort];
  return rows.sort(compare);
}
