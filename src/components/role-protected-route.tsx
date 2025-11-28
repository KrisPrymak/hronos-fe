import { Navigate } from "react-router-dom";

import { AccessDenied } from "@/shared/components/access-denied";
import { getAuthTokens } from "@/shared/helpers/utils/get-auth-token";
import { hasRole } from "@/shared/helpers/utils/get-user-role";
import { Role } from "@/shared/types/role.enum";

type RoleProtectedRouteProps = {
  children: React.ReactElement;
  requiredRole: Role;
};

export const RoleProtectedRoute = ({
  children,
  requiredRole,
}: RoleProtectedRouteProps) => {
  const tokens = getAuthTokens();

  if (!tokens) {
    return <Navigate to="/login" replace />;
  }

  const hasAccess = hasRole(requiredRole);

  if (!hasAccess) {
    return <AccessDenied />;
  }

  return children;
};
