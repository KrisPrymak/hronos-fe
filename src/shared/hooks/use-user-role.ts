import { useMemo } from "react";

import { getUserRole, hasRole, hasAnyRole } from "../helpers/utils/get-user-role";
import { Role } from "../types/role.enum";

export const useUserRole = () => {
  const role = useMemo(() => getUserRole(), []);

  return {
    role,
    isUser: role === Role.USER,
    isAdmin: role === Role.ADMIN,
    isSuperAdmin: role === Role.SUPER_ADMIN,
    hasRole: (requiredRole: Role) => hasRole(requiredRole),
    hasAnyRole: (roles: Role[]) => hasAnyRole(roles),
  };
};

