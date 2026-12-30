import { apiRequest } from "../client";
const resource = "/finance";
export const getFinanceListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getFinanceByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createFinanceApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateFinanceApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteFinanceApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
