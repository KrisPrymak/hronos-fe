import type { Role } from "../../types/role.enum";
import type { PageList } from "../types";

export type User = {
  id: string;
  name: string;
  email: string;
  departmentId: string;
  positionId: string;
  photo?: string;
  role?: Role;
};

export type CreateUserDto = {
  name: string;
  email: string;
  password: string;
  departmentId: string;
  positionId: string;
  role?: Role;
  file?: File;
};

export type UpdateUserDto = Partial<Omit<CreateUserDto, "file">> & {
  file?: File;
  role?: Role;
};

export type UserPage = PageList & {
  users: User[];
};
