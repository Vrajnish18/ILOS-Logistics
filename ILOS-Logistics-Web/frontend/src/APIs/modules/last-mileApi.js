import { apiRequest } from "../client";
const resource = "/pod";
export const getLastMileListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getLastMileByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createLastMileApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateLastMileApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteLastMileApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
