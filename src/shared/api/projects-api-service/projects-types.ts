export type Project = {
  id: number;
  name: string;
  description?: string;
  status?: "active" | "completed" | "paused" | "cancelled";
  startDate?: string;
  endDate?: string;
};

export type CreateUpdateProjectDto = Omit<Project, "id">;
