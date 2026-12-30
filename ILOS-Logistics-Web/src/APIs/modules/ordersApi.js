import { apiRequest } from "../client";
const resource = "/orders";
export const getOrdersListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getOrdersByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createOrdersApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateOrdersApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteOrdersApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
