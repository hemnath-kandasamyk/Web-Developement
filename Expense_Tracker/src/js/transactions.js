import { state } from "./state.js";
import { saveTransactions } from "./storage.js";
import { makeId } from "./utils.js";
import { validateTransaction } from "./validation.js";

export function upsertTransaction(data, id) {
  const errors = validateTransaction(data);
  if (Object.keys(errors).length) return { errors };
  const record = {
    ...data,
    title: data.title.trim(),
    amount: Number(data.amount),
    description: data.description.trim(),
  };
  let next;
  if (id) {
    const index = state.transactions.findIndex((item) => item.id === id);
    if (index < 0) return { errors: { form: "This transaction no longer exists." } };
    next = state.transactions.map((item) => item.id === id ? { ...item, ...record } : item);
  } else {
    next = [...state.transactions, { ...record, id: makeId(), createdAt: new Date().toISOString() }];
  }
  try {
    saveTransactions(next);
  } catch (error) {
    console.error("Could not save transactions to local storage.", error);
    return { errors: null, storageError: true };
  }
  state.transactions = next;
  return { errors: null, storageError: false };
}

export function deleteTransaction(id) {
  const next = state.transactions.filter((item) => item.id !== id);
  if (next.length === state.transactions.length) return { deleted: false, storageError: false };
  try {
    saveTransactions(next);
  } catch (error) {
    console.error("Could not save transactions to local storage.", error);
    return { deleted: false, storageError: true };
  }
  state.transactions = next;
  return { deleted: true, storageError: false };
}

export function clearTransactions() {
  try {
    saveTransactions([]);
  } catch (error) {
    console.error("Could not clear transactions from local storage.", error);
    return false;
  }
  state.transactions = [];
  return true;
}
