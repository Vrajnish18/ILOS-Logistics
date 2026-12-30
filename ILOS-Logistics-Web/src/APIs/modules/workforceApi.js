import { apiRequest } from "../client";
const resource = "/drivers";
export const getWorkforceListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getWorkforceByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createWorkforceApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateWorkforceApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteWorkforceApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
