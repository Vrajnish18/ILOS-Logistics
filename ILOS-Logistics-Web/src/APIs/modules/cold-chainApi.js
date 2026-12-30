import { apiRequest } from "../client";
const resource = "/cold-chain";
export const getColdChainListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getColdChainByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createColdChainApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateColdChainApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteColdChainApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
