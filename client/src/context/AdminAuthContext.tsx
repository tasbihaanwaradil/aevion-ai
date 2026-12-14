import { createContext, useContext, useEffect, useState } from "react";
import api from "../configs/api";
import toast from "react-hot-toast";

interface Admin {
  id: string;
  name: string;
  email: string;
}

interface AdminAuthContextProps {
  admin: Admin | null;
  isAdminLoggedIn: boolean;
  isAdminLoading: boolean;
  loginAdmin: (credentials: {
    email: string;
    password: string;
  }) => Promise<boolean>;
  logoutAdmin: () => Promise<void>;
  verifyAdminSession: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextProps>({
  admin: null,
  isAdminLoggedIn: false,
  isAdminLoading: true,
  loginAdmin: async () => false,
  logoutAdmin: async () => {},
  verifyAdminSession: async () => {},
});

export const AdminAuthProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isAdminLoading, setIsAdminLoading] = useState(true);

  const loginAdmin = async ({
    email,
    password,
  }: {
    email: string;
    password: string;
  }): Promise<boolean> => {
    try {
      const { data } = await api.post("/api/admin-auth/login", {
        email,
        password,
      });

      if (data.success && data.admin) {
        setAdmin(data.admin);
        setIsAdminLoggedIn(true);
        toast.success(data.message || "Admin login successful.");
        return true;
      }

      return false;
    } catch (error: any) {
      const message =
        error?.response?.data?.message || "Invalid email or password.";

      toast.error(message);
      return false;
    }
  };

  const verifyAdminSession = async () => {
    try {
      const { data } = await api.get("/api/admin-auth/verify");

      if (data.success && data.admin) {
        setAdmin(data.admin);
        setIsAdminLoggedIn(true);
      } else {
        setAdmin(null);
        setIsAdminLoggedIn(false);
      }
    } catch {
      setAdmin(null);
      setIsAdminLoggedIn(false);
    } finally {
      setIsAdminLoading(false);
    }
  };

  const logoutAdmin = async () => {
    try {
      const { data } = await api.post("/api/admin-auth/logout");

      setAdmin(null);
      setIsAdminLoggedIn(false);

      toast.success(data.message || "Logged out successfully.");
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Unable to log out.");
    }
  };

  useEffect(() => {
    verifyAdminSession();
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        isAdminLoggedIn,
        isAdminLoading,
        loginAdmin,
        logoutAdmin,
        verifyAdminSession,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => useContext(AdminAuthContext);
