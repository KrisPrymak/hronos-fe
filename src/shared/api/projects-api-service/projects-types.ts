export type Project = {
  id: number;
  name: string;
  description: string;
};

export type CreateUpdateProjectDto = Omit<Project, "id">;
