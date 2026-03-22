/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, type ReactNode } from "react";
import type { LoginAuthType } from "../shared/types/auth.types";
import toast from "react-hot-toast";
import { AuthLoginResponse } from "@/services/auth/auth.types";
import { useNavigate } from "react-router";
import { AuthAPI } from "@/services";
import { UserRole } from "@/shared";

type AuthContextType = {
  login: (data: LoginAuthType) => void;
  logout: () => void;
  authenticatedUser: AuthLoginResponse | undefined;
  isAuthenticated: boolean;
  hasPermission: (rolesRequired: UserRole[]) => boolean;
  isAdmin: boolean;
};

const Context = createContext<AuthContextType>({
  login: () => {},
  authenticatedUser: undefined,
  isAuthenticated: false,
  hasPermission: () => false,
  logout: () => false,
  isAdmin: false
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const service = new AuthAPI();
  const authenticatedUser = service.getAuth();

  const login = async (data: LoginAuthType) => {
    try {
      const authenticatedUser = await service.login(data);
      localStorage.setItem("auth", JSON.stringify(authenticatedUser));
      toast.success("Suceso ao entrar no sistema!");
      navigate("/");
    } catch (error) {
      toast.error((error as { message: string })?.message);
    }
  };

  const logout = () => {
    localStorage.removeItem("auth");
    toast.success("Saiu!")
    navigate("/"); 
  }

  const hasPermission = (rolesRequired: UserRole[]) => {
    if (!authenticatedUser) return false;
    return rolesRequired
      .map((item) => item.toLowerCase())
      .includes(authenticatedUser?.user?.role);
  };

  const contextValue: AuthContextType = {
    login,
    authenticatedUser,
    isAuthenticated: Object.values(authenticatedUser)?.length > 0,
    hasPermission,
    logout, 
    isAdmin: hasPermission([UserRole.ADMIN])
  };

  return <Context.Provider value={contextValue}>{children}</Context.Provider>;
}

export function useAuthContext() {
  return useContext(Context);
}
