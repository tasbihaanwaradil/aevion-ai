import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAdminAuth } from "../context/AdminAuthContext";

const ProtectedAdminRoute = ({ children }: { children: ReactNode }) => {
  const { isAdminLoggedIn, isAdminLoading } = useAdminAuth();

  if (isAdminLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#080D19]">
        <div className="h-9 w-9 border-4 border-white/20 border-t-blue-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAdminLoggedIn) {
    return <Navigate to="/AdminLogin" replace />;
  }

  return <>{children}</>;
};

export default ProtectedAdminRoute;
