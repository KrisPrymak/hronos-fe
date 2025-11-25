import type { Role } from "@/shared/types/role.enum";

export type MenuItem = {
  id: number;
  label: string;
  key: string;
  icon: React.ReactNode;
  requiredRole?: Role;
  children?: MenuItem[];
};
