import { HeaderComponent } from "@/components/header";
import { useAuthContext } from "@/contexts";
import { Navigate, Outlet } from "react-router";

export const ProtectedRoute: React.FC<{ roles?: string[] }> = ({ roles }) => {
  const { isAuthenticated, authenticatedUser } = useAuthContext();
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  if (roles && !roles.includes(authenticatedUser!.user.role))
    return <Navigate to="/" replace />;

  return (
    <div>
      <HeaderComponent />
      <div style={{ margin: "40px" }}>
        <Outlet />
      </div>
    </div>
  );
};
