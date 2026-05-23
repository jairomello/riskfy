import { Navigate } from "react-router-dom";
import { type ReactNode } from "react";
import { useAuth } from "../../shared/contexts/AuthContext";

export function AuthGuard({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}
