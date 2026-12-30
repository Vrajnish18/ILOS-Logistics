import { apiRequest } from "../client";
const resource = "/freight-jobs";
export const getFreightListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getFreightByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createFreightApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateFreightApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteFreightApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
