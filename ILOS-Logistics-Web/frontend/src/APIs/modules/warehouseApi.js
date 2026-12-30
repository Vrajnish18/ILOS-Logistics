import { apiRequest } from "../client";
const resource = "/warehouse";
export const getWarehouseListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getWarehouseByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createWarehouseApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateWarehouseApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteWarehouseApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
