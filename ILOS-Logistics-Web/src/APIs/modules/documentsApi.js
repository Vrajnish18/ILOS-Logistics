import { apiRequest } from "../client";
const resource = "/documents";
export const getDocumentsListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getDocumentsByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createDocumentsApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateDocumentsApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteDocumentsApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
