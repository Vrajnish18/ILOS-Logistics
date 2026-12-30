import { apiRequest } from "../client";
const resource = "/tenants";
export const getSaasAdminListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getSaasAdminByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createSaasAdminApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateSaasAdminApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteSaasAdminApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
