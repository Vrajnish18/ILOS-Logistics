import { apiRequest } from "../client";
export const loginApi = (payload) =>
  apiRequest("/auth/login", { method: "POST", body: JSON.stringify(payload) });
export const registerApi = (payload) =>
  apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
export const forgotPasswordApi = (email) =>
  apiRequest("/auth/forgot-password", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
export const verifyOtpApi = (payload) =>
  apiRequest("/auth/verify-otp", {
    method: "POST",
    body: JSON.stringify(payload),
  });
export const getProfileApi = () => apiRequest("/auth/me");
