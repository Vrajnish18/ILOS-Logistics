import { apiRequest } from "../client";
const resource = "/shipments";
export const getShipmentsListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getShipmentsByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createShipmentsApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateShipmentsApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteShipmentsApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
