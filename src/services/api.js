import axios from "axios";

// Base URL of FastAPI backend
const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json",
  },
});


// -----------------------------
// Customer APIs
// -----------------------------

export const createCustomer = (data) =>
  API.post("/customers/", data);

export const getCustomers = () =>
  API.get("/customers/");

export const updateCustomerLocation = (customerId, data) =>
  API.put(`/customers/${customerId}/location`, data);


// -----------------------------
// Store APIs
// -----------------------------

export const createStore = (data) =>
  API.post("/stores/", data);

export const getStores = () =>
  API.get("/stores/");


// -----------------------------
// Inventory APIs
// -----------------------------

export const createInventory = (data) =>
  API.post("/inventory/", data);

export const getInventory = () =>
  API.get("/inventory/");

export const updateInventoryStock = (productId, data) =>
  API.put(`/inventory/${productId}/stock`, data);


// -----------------------------
// Offer APIs
// -----------------------------

export const createOffer = (data) =>
  API.post("/offers/", data);

export const getOffers = () =>
  API.get("/offers/");


// -----------------------------
// Transaction APIs
// -----------------------------

export const createTransaction = (data) =>
  API.post("/transactions/", data);

export const getTransactions = () =>
  API.get("/transactions/");


// Export API instance if needed
export default API;