import { apiRequest } from "../client";
const resource = "/courier";
export const getCourierListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getCourierByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createCourierApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateCourierApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteCourierApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
