import { loadTransactions } from "./storage.js";

const stored = loadTransactions();
export const state = {
  transactions: stored.transactions,
  view: "dashboard",
  query: "",
  filters: { type: "all", category: "all", month: "all", sort: "latest" },
  modal: null,
};

export const hadInvalidStorage = stored.invalid;
