import { Navigate } from "react-router-dom";

import { getAuthTokens } from "@/shared/helpers/utils/get-auth-token";

type ProtectedRouteProps = {
  children: React.ReactElement;
};

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const tokens = getAuthTokens();

  if (!tokens) {
    return <Navigate to="/login" replace />;
  }

  return children;
};
