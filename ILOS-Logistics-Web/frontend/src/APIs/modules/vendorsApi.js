import { apiRequest } from "../client";
const resource = "/vendors";
export const getVendorsListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getVendorsByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createVendorsApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateVendorsApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteVendorsApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
