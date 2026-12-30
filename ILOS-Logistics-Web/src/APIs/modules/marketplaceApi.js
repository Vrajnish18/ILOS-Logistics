import { apiRequest } from "../client";
const resource = "/marketplace";
export const getMarketplaceListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getMarketplaceByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createMarketplaceApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateMarketplaceApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteMarketplaceApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
