import { categories, isValidDate } from "./utils.js";

export function validateTransaction(data) {
  const errors = {};
  if (!data.title.trim()) errors.title = "Add a title for this transaction.";
  if (!Number.isFinite(Number(data.amount)) || Number(data.amount) <= 0) errors.amount = "Amount must be greater than zero.";
  if (!["income", "expense"].includes(data.type)) errors.type = "Choose income or expense.";
  if (!categories[data.type]?.includes(data.category)) errors.category = "Choose a valid category.";
  if (!isValidDate(data.date)) errors.date = "Choose a valid date.";
  return errors;
}
