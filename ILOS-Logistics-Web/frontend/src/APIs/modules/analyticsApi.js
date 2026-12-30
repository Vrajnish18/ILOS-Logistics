import { apiRequest } from "../client";
const resource = "/reports";
export const getAnalyticsListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getAnalyticsByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createAnalyticsApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateAnalyticsApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteAnalyticsApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
