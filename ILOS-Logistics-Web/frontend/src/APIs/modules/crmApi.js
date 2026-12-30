import { apiRequest } from "../client";
const resource = "/customers";
export const getCrmListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getCrmByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createCrmApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateCrmApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteCrmApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
