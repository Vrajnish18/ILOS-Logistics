import { apiRequest } from "../client";
const resource = "/devices";
export const getIotListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getIotByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createIotApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateIotApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteIotApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
