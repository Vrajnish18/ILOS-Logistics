import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import AppRoutes from "./Routes/AppRoutes";
import { AuthProvider } from "./Features/Auth/AuthContext";

export default function App() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
