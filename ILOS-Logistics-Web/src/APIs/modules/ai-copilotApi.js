import { apiRequest } from "../client";
const resource = "/ai";
export const getAiCopilotListApi = (params = {}) =>
  apiRequest(`${resource}?${new URLSearchParams(params)}`);
export const getAiCopilotByIdApi = (id) => apiRequest(`${resource}/${id}`);
export const createAiCopilotApi = (payload) =>
  apiRequest(resource, { method: "POST", body: JSON.stringify(payload) });
export const updateAiCopilotApi = (id, payload) =>
  apiRequest(`${resource}/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
export const deleteAiCopilotApi = (id) =>
  apiRequest(`${resource}/${id}`, { method: "DELETE" });
