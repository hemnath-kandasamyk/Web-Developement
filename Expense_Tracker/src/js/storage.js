import { categories, isValidDate } from "./utils.js";

const STORAGE_KEY = "expense_tracker_transactions";

export function loadTransactions() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) return { transactions: [], invalid: false };
  try {
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new TypeError("Saved transactions are not a list.");
    const valid = parsed.filter((item) =>
      item && typeof item.id === "string" && typeof item.title === "string" &&
      item.title.trim().length > 0 && Number.isFinite(Number(item.amount)) && Number(item.amount) > 0 &&
      ["income", "expense"].includes(item.type) && categories[item.type].includes(item.category) &&
      isValidDate(item.date) && (item.description === undefined || typeof item.description === "string"));
    return { transactions: valid.map((item) => ({ ...item, amount: Number(item.amount) })), invalid: valid.length !== parsed.length };
  } catch {
    return { transactions: [], invalid: true };
  }
}

export function saveTransactions(transactions) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}
