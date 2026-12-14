export const currency = (amount, compact = false) => new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
  notation: compact ? "compact" : "standard",
}).format(amount || 0);

export const formatDate = (date, options = { day: "numeric", month: "short" }) =>
  new Intl.DateTimeFormat("en-IN", options).format(new Date(`${date}T00:00:00`));

export function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00`);
  const [year, month, day] = value.split("-").map(Number);
  return !Number.isNaN(date.getTime()) &&
    date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

export const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[char]));

export const initials = (title = "") => title.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
export const categories = {
  income: ["Salary", "Freelancing", "Business", "Investment Returns", "Other Income"],
  expense: ["Food", "Transportation", "Shopping", "Education", "Entertainment", "Healthcare", "Rent", "Utilities", "Travel", "Other Expenses"],
};

export function makeId() {
  return `txn_${globalThis.crypto?.randomUUID?.() ?? `${Date.now()}_${Math.random().toString(36).slice(2)}`}`;
}
