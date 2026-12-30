import { apiRequest } from "../client";
const resource = "/branding";
export const getWhiteLabelListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getWhiteLabelByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createWhiteLabelApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateWhiteLabelApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteWhiteLabelApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
