import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import LandingPage from "../Features/Landing/LandingPage";
import {
  LoginPage,
  RegisterPage,
  OnboardingPage,
} from "../Features/Auth/AuthPages";
import DashboardPage from "../Features/Dashboard/DashboardPage";
import ModulePage from "../Features/Modules/ModulePage";
import CustomTestModulePage from "../Features/Modules/CustomTestModulePage";
import PlatformAdmin from "../Features/PlatformAdmin/PlatformAdmin";
import { buttonClasses } from "../Component/UI/Button";
import PublicLayout from "../Component/Layout/PublicLayout/PublicLayout";
import AppLayout from "../Component/Layout/AppLayout/AppLayout";

function NotFound() {
  return (
    <div className="min-h-[65vh] grid place-content-center text-center text-[#8a98a6] gap-[12px]">
      <span className="font-display font-extrabold text-[70px] text-[#2c78b5]">
        404
      </span>
      <h1 className="text-[#1a3855] m-0">Page not found</h1>
      <p className="text-[14px]">
        The page you're looking for doesn't exist.
      </p>
      <a className={buttonClasses({ variant: "primary" })} href="/">
        Return home
      </a>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
      </Route>

      {/* public routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/onboarding" element={<OnboardingPage />} />

      {/* protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="custom-test" element={<CustomTestModulePage />} />
          <Route path=":slug" element={<ModulePage />} />
        </Route>
        <Route path="/platform" element={<AppLayout />}>
          <Route index element={<PlatformAdmin />} />
          <Route path=":section" element={<PlatformAdmin />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
