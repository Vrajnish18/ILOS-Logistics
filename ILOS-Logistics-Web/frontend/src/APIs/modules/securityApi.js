import { apiRequest } from "../client";
const resource = "/audit-logs";
export const getSecurityListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getSecurityByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createSecurityApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateSecurityApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteSecurityApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
