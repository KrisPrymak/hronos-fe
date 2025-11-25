import { Navigate } from "react-router-dom";

import { getAuthTokens } from "@/shared/helpers/utils/get-auth-token";
import { getUserRole, hasRole } from "@/shared/helpers/utils/get-user-role";
import { Role } from "@/shared/types/role.enum";
import { AccessDenied } from "@/shared/components/access-denied";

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

  const userRole = getUserRole();
  const hasAccess = hasRole(requiredRole);

  if (!hasAccess) {
    return <AccessDenied />;
  }

  return children;
};

