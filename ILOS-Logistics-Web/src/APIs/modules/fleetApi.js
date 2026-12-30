import { apiRequest } from "../client";
const resource = "/vehicles";
export const getFleetListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getFleetByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createFleetApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateFleetApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteFleetApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
