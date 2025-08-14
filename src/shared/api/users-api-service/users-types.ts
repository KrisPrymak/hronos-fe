import type { PageList } from "../types";

export type User = {
  id: string;
  name: string;
  email: string;
  departmentId: string;
  positionId: string;
  photo?: string;
};

export type CreateUserDto = {
  name: string;
  email: string;
  departmentId: string;
  positionId: string;
  file?: File;
};

export type UpdateUserDto = Partial<Omit<CreateUserDto, "file">>;

export type UserPage = PageList & {
  users: User[];
};
