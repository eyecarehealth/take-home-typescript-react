import { useAuthContext } from "@/contexts";
import { Navigate, Outlet } from "react-router";

export const PublicRoute: React.FC<{ roles?: string[] }> = () => {
  const { isAuthenticated } = useAuthContext();
  
  if (isAuthenticated) return <Navigate to="/" replace />;
  return <Outlet />;
};
