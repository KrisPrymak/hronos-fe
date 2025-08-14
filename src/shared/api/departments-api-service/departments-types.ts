export type Department = {
  id: number;
  name: string;
  description: string;
};

export type CreateUpdateDepartmentDto = Omit<Department, "id">;
