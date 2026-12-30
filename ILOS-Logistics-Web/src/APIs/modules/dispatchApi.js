import { apiRequest } from "../client";
const resource = "/trips";
export const getDispatchListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getDispatchByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createDispatchApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateDispatchApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteDispatchApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
