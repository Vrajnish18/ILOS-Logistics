import { apiRequest } from "../client";
const resource = "/companies";
export const getCompanyListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getCompanyByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createCompanyApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateCompanyApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteCompanyApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
