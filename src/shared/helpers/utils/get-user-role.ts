import { jwtDecode } from "jwt-decode";

import { getAuthTokens } from "./get-auth-token";

import { Role } from "@/shared/types/role.enum";

export const getUserRole = (): Role | null => {
  const tokens = getAuthTokens();
  if (!tokens?.accessToken) {
    return null;
  }

  try {
    const decoded = jwtDecode<Record<string, unknown>>(tokens.accessToken);
    // Проверяем оба варианта: Role (с заглавной) и role (с маленькой)
    const role =
      (decoded.Role as string | undefined) ||
      (decoded.role as string | undefined);

    if (!role) {
      return null;
    }

    // Нормализуем роль: убираем пробелы, приводим к нижнему регистру
    const normalizedRole = role.trim().toLowerCase().replace(/\s+/g, "_");

    // Проверяем соответствие с enum значениями
    if (normalizedRole === Role.USER) {
      return Role.USER;
    }
    if (normalizedRole === Role.ADMIN) {
      return Role.ADMIN;
    }
    if (normalizedRole === Role.SUPER_ADMIN) {
      return Role.SUPER_ADMIN;
    }

    return null;
  } catch {
    return null;
  }
};

export const hasRole = (requiredRole: Role): boolean => {
  const userRole = getUserRole();
  if (!userRole) {
    return false;
  }

  // Иерархия ролей: SUPER_ADMIN > ADMIN > USER
  const roleHierarchy: Record<Role, number> = {
    [Role.USER]: 1,
    [Role.ADMIN]: 2,
    [Role.SUPER_ADMIN]: 3,
  };

  const userRoleLevel = roleHierarchy[userRole];
  const requiredRoleLevel = roleHierarchy[requiredRole];

  if (userRoleLevel === undefined) {
    return false;
  }

  if (requiredRoleLevel === undefined) {
    return false;
  }

  const hasAccess = userRoleLevel >= requiredRoleLevel;

  return hasAccess;
};

export const hasAnyRole = (roles: Role[]): boolean => {
  return roles.some((role) => hasRole(role));
};
