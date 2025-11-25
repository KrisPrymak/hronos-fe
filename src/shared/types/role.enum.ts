export const Role = {
  USER: "user",
  ADMIN: "admin",
  SUPER_ADMIN: "super_admin",
} as const;

export type Role = (typeof Role)[keyof typeof Role];

export type UserRole = Role;
