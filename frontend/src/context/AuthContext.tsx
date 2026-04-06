import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { authApi, type StaffUser, type Customer } from "@/lib/api";

export type UserRole = "customer" | "staff" | "owner";

interface User {
  id: string;
  phone?: string;
  email?: string;
  name: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (user: User) => void;
  logout: () => void;
  sendOtp: (name: string, phone: string) => Promise<boolean>;
  verifyOtp: (phone: string, otp: string) => Promise<boolean>;
  staffLogin: (email: string, password: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function mapStaffRole(role: string): UserRole {
  return role === "OWNER" ? "owner" : "staff";
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // On mount, check if we have an active session via GET /auth/me
  useEffect(() => {
    authApi
      .me()
      .then((data) => {
        if (data.type === "staff") {
          const staff = data.user as StaffUser;
          setUser({
            id: staff.id,
            name: staff.name,
            email: staff.email,
            role: mapStaffRole(staff.role),
          });
        } else {
          const cust = data.user as Customer;
          setUser({
            id: cust.id,
            name: cust.name,
            phone: cust.phone,
            role: "customer",
          });
        }
      })
      .catch(() => {
        // Not authenticated — that's fine
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = useCallback((u: User) => {
    setUser(u);
  }, []);

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch {
      // ignore
    }
    setUser(null);
  }, []);

  const sendOtp = useCallback(async (name: string, phone: string): Promise<boolean> => {
    try {
      await authApi.sendOtp(name, phone);
      return true;
    } catch {
      return false;
    }
  }, []);

  const verifyOtp = useCallback(
    async (phone: string, otp: string): Promise<boolean> => {
      try {
        const data = await authApi.verifyOtp(phone, otp);
        const u: User = {
          id: data.customer.id,
          phone: data.customer.phone,
          name: data.customer.name,
          role: "customer",
        };
        login(u);
        return true;
      } catch {
        return false;
      }
    },
    [login]
  );

  const staffLogin = useCallback(
    async (email: string, password: string): Promise<boolean> => {
      try {
        const data = await authApi.staffLogin(email, password);
        const u: User = {
          id: data.staff.id,
          name: data.staff.name,
          email: data.staff.email,
          role: mapStaffRole(data.staff.role),
        };
        login(u);
        return true;
      } catch {
        return false;
      }
    },
    [login]
  );

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, loading, login, logout, sendOtp, verifyOtp, staffLogin }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
