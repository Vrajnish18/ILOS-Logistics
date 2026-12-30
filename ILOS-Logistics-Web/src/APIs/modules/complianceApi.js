import { apiRequest } from "../client";
const resource = "/compliance";
export const getComplianceListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getComplianceByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createComplianceApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateComplianceApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteComplianceApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
